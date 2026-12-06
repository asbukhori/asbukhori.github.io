import './style.css'
import directoryData from './data/remote-jobs.json'

const BOOKMARK_STORAGE_KEY = 'remote_directory_saved_v1'

const companies = Array.isArray(directoryData?.companies) ? directoryData.companies : []
const meta = directoryData?.meta || {}

const state = {
  search: '',
  region: 'ALL',
  status: 'ALL',
  saved: loadSavedIds()
}

const el = {
  metaSubtitle: document.getElementById('meta-subtitle'),
  progressBadge: document.getElementById('progress-badge'),
  updatedBadge: document.getElementById('updated-badge'),
  statTotal: document.getElementById('stat-total'),
  statOpen: document.getElementById('stat-open'),
  statDev: document.getElementById('stat-dev'),
  statSaved: document.getElementById('stat-saved'),
  searchInput: document.getElementById('search-input'),
  regionFilter: document.getElementById('region-filter'),
  statusFilter: document.getElementById('status-filter'),
  resultCount: document.getElementById('result-count'),
  resetBtn: document.getElementById('reset-filters-btn'),
  tableBody: document.getElementById('desktop-table-body'),
  mobileContainer: document.getElementById('mobile-cards-container'),
  emptyState: document.getElementById('empty-state')
}

function loadSavedIds() {
  try {
    const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed : [])
  } catch {
    return new Set()
  }
}

function persistSavedIds() {
  try {
    window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([...state.saved]))
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function safeUrl(url) {
  if (typeof url !== 'string') return ''
  const trimmed = url.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : ''
}

function getStatusBadge(company) {
  if (company.openRolesCount > 0) {
    return '<span class="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">Open Roles</span>'
  }
  return '<span class="inline-flex items-center rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">No Open Roles</span>'
}

function populateMetaAndRegions() {
  const scanned = meta.scannedTotal ?? companies.length
  const totalSource = meta.sourceTotal ?? scanned
  const skipped = meta.skippedTotal ?? 0
  el.metaSubtitle.textContent = `Verified directory of active remote companies (${scanned} of ${totalSource} checked; ${skipped} closed/inactive skipped).`
  el.progressBadge.textContent = `Checked: ${scanned} / ${totalSource}`
  el.updatedBadge.textContent = `Updated: ${meta.lastUpdated || '-'}`

  const regions = Array.from(new Set(companies.map((c) => c.region).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b)
  )
  regions.forEach((region) => {
    const opt = document.createElement('option')
    opt.value = region
    opt.textContent = region
    el.regionFilter.appendChild(opt)
  })
}

function updateStats() {
  el.statTotal.textContent = String(companies.length)
  el.statOpen.textContent = String(companies.filter((c) => c.openRolesCount > 0).length)
  el.statDev.textContent = String(companies.filter((c) => c.hasDevRoles).length)
  el.statSaved.textContent = String(state.saved.size)
}

function getFilteredCompanies() {
  const q = state.search.trim().toLowerCase()
  return companies.filter((c) => {
    if (state.region !== 'ALL' && c.region !== state.region) return false
    if (state.status === 'OPEN' && !(c.openRolesCount > 0)) return false
    if (state.status === 'DEV' && !c.hasDevRoles) return false
    if (state.status === 'NONE' && c.openRolesCount > 0) return false
    if (state.status === 'SAVED' && !state.saved.has(c.no)) return false

    if (!q) return true
    const haystack = [
      c.name,
      c.region,
      c.workPolicy,
      c.salaryInfo,
      c.notes,
      ...(c.roleGroups || []),
      ...(c.techAndDomain || [])
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

function renderLinksHtml(company) {
  const site = safeUrl(company.website)
  const careers = safeUrl(company.careersUrl)
  const parts = []
  if (site) {
    parts.push(
      `<a href="${escapeHtml(site)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-lg border border-chelsea-blue/40 bg-chelsea-950/90 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-chelsea-bright hover:text-white">Website</a>`
    )
  }
  if (careers && careers !== site) {
    parts.push(
      `<a href="${escapeHtml(careers)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-lg border border-chelsea-bright/60 bg-chelsea-blue/90 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-chelsea-bright">Careers</a>`
    )
  }
  return parts.join('')
}

function renderBookmarkBtn(company) {
  const saved = state.saved.has(company.no)
  const activeClass = saved
    ? 'border-chelsea-gold/60 bg-chelsea-gold/20 text-chelsea-gold'
    : 'border-slate-700 bg-chelsea-950/80 text-slate-400 hover:border-chelsea-gold/50 hover:text-chelsea-gold'
  return `<button type="button" data-bookmark="${company.no}" aria-pressed="${saved}" title="Save locally" class="inline-flex items-center rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${activeClass}">${saved ? 'Saved' : 'Save'}</button>`
}

function render() {
  const list = getFilteredCompanies()
  el.resultCount.textContent = `Showing ${list.length} of ${companies.length} companies`
  updateStats()

  if (!list.length) {
    el.tableBody.innerHTML = ''
    el.mobileContainer.innerHTML = ''
    el.emptyState.classList.remove('hidden')
    return
  }

  el.emptyState.classList.add('hidden')

  el.tableBody.innerHTML = list
    .map((c) => {
      const roleBadges = (c.roleGroups || [])
        .map(
          (g) =>
            `<span class="rounded-md border border-chelsea-blue/30 bg-chelsea-950/80 px-2 py-0.5 text-[11px] text-slate-200">${escapeHtml(g)}</span>`
        )
        .join('')
      const techBadges = (c.techAndDomain || [])
        .map(
          (t) =>
            `<span class="rounded-md border border-slate-700 bg-chelsea-950/70 px-2 py-0.5 text-[11px] text-slate-300">${escapeHtml(t)}</span>`
        )
        .join('')

      return `
        <tr class="align-top transition hover:bg-chelsea-800/35">
          <td class="px-4 py-4 font-mono text-xs text-slate-400">#${escapeHtml(c.no)}</td>
          <td class="px-4 py-4 min-w-[180px]">
            <div class="font-display font-bold text-white">${escapeHtml(c.name)}</div>
            <div class="mt-1">${getStatusBadge(c)}</div>
            ${c.notes ? `<p class="mt-2 text-xs leading-relaxed text-slate-400">${escapeHtml(c.notes)}</p>` : ''}
          </td>
          <td class="px-4 py-4 text-xs font-medium text-chelsea-sky min-w-[130px]">${escapeHtml(c.region)}</td>
          <td class="px-4 py-4 min-w-[210px]">
            <div class="text-xs font-semibold text-white">Total: ${escapeHtml(c.openRolesCount)} role(s)</div>
            <div class="mt-1.5 flex flex-wrap gap-1">${roleBadges || '<span class="text-xs text-slate-500">-</span>'}</div>
          </td>
          <td class="px-4 py-4 min-w-[230px]">
            <p class="text-xs text-slate-200">${escapeHtml(c.workPolicy)}</p>
            <div class="mt-2 flex flex-wrap gap-1">${techBadges}</div>
          </td>
          <td class="px-4 py-4 text-xs text-slate-300 min-w-[140px]">${escapeHtml(c.salaryInfo || 'Not listed')}</td>
          <td class="px-4 py-4 text-right min-w-[190px]">
            <div class="flex flex-wrap justify-end gap-1.5">
              ${renderLinksHtml(c)}
              ${renderBookmarkBtn(c)}
            </div>
          </td>
        </tr>
      `
    })
    .join('')

  el.mobileContainer.innerHTML = list
    .map((c) => {
      const roleBadges = (c.roleGroups || [])
        .map(
          (g) =>
            `<span class="rounded-md border border-chelsea-blue/30 bg-chelsea-950/80 px-2 py-0.5 text-[11px] text-slate-200">${escapeHtml(g)}</span>`
        )
        .join('')
      const techBadges = (c.techAndDomain || [])
        .map(
          (t) =>
            `<span class="rounded-md border border-slate-700 bg-chelsea-950/70 px-2 py-0.5 text-[11px] text-slate-300">${escapeHtml(t)}</span>`
        )
        .join('')

      return `
        <article class="flex flex-col justify-between gap-4 rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/75 p-4">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="font-mono text-[11px] text-slate-400">#${escapeHtml(c.no)} · ${escapeHtml(c.region)}</p>
                <h2 class="mt-0.5 font-display text-base font-bold text-white">${escapeHtml(c.name)}</h2>
              </div>
              ${getStatusBadge(c)}
            </div>
            <p class="text-xs text-slate-200">${escapeHtml(c.workPolicy)}</p>
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Open Roles (${escapeHtml(c.openRolesCount)})</p>
              <div class="mt-1 flex flex-wrap gap-1">${roleBadges || '<span class="text-xs text-slate-500">None currently</span>'}</div>
            </div>
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Domain &amp; Stack</p>
              <div class="mt-1 flex flex-wrap gap-1">${techBadges}</div>
            </div>
            <p class="text-xs text-slate-300"><span class="text-slate-400">Salary:</span> ${escapeHtml(c.salaryInfo || 'Not listed')}</p>
            ${c.notes ? `<p class="text-xs leading-relaxed text-slate-400">${escapeHtml(c.notes)}</p>` : ''}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-chelsea-blue/20 pt-3">
            <div class="flex flex-wrap gap-1.5">${renderLinksHtml(c)}</div>
            ${renderBookmarkBtn(c)}
          </div>
        </article>
      `
    })
    .join('')
}

function handleBookmarkClick(event) {
  const btn = event.target.closest('[data-bookmark]')
  if (!btn) return
  const id = Number(btn.getAttribute('data-bookmark'))
  if (state.saved.has(id)) {
    state.saved.delete(id)
  } else {
    state.saved.add(id)
  }
  persistSavedIds()
  render()
}

el.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value
  render()
})

el.regionFilter.addEventListener('change', (e) => {
  state.region = e.target.value
  render()
})

el.statusFilter.addEventListener('change', (e) => {
  state.status = e.target.value
  render()
})

el.resetBtn.addEventListener('click', () => {
  state.search = ''
  state.region = 'ALL'
  state.status = 'ALL'
  el.searchInput.value = ''
  el.regionFilter.value = 'ALL'
  el.statusFilter.value = 'ALL'
  render()
})

el.tableBody.addEventListener('click', handleBookmarkClick)
el.mobileContainer.addEventListener('click', handleBookmarkClick)

populateMetaAndRegions()
render()
