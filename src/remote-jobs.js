import './style.css'
import directoryData from './data/remote-jobs.json'
import {
  applyDocumentLang,
  detectVisitorProfile,
  getFlagSvg,
  getQuickCountryFallback,
  getQuickFallbackLocale,
  pickText,
  setStoredLocale
} from './utils/locale'

const BOOKMARK_STORAGE_KEY = 'remote_directory_saved_v2'

const MACRO_REGIONS = [
  { value: 'Worldwide', en: 'Worldwide (Global)', id: 'Worldwide (Seluruh Dunia)' },
  { value: 'APAC', en: 'APAC (Asia-Pacific)', id: 'APAC (Asia-Pasifik)' },
  { value: 'Asia', en: 'Asia', id: 'Asia' },
  { value: 'Southeast Asia', en: 'Southeast Asia', id: 'Asia Tenggara' },
  { value: 'EMEA', en: 'EMEA (Europe, Middle East & Africa)', id: 'EMEA (Eropa, Timur Tengah & Afrika)' },
  { value: 'Europe', en: 'Europe', id: 'Eropa' },
  { value: 'North America', en: 'North America', id: 'Amerika Utara' },
  { value: 'LATAM', en: 'LATAM (Latin America)', id: 'LATAM (Amerika Latin)' }
]

const MACRO_REGION_SET = new Set(MACRO_REGIONS.map((r) => r.value))

const UI_COPY = {
  en: {
    pageTitle: 'Remote Companies Directory',
    navBrand: 'Remote Jobs Directory',
    navCadence: 'Updated at least once a week',
    heroEyebrow: 'Public Directory',
    heroTitle: 'Remote <span class="text-chelsea-sky">Companies</span> List',
    subtitle:
      'Curated directory of active remote companies, career portals, actual hiring regions, and open role groups. Updated at least once a week.',
    weeklyBadge: 'Updated min. 1x / week',
    updatedLabel: 'Last updated:',
    statTotal: 'Companies Listed',
    statOpen: 'Hiring Now',
    statDev: 'IT / Eng Open',
    statSaved: 'Saved (Local)',
    searchLabel: 'Search',
    searchPlaceholder: 'Company, role group, stack, hiring region, salary...',
    regionLabel: 'Hiring Region',
    allRegions: 'All Regions',
    regionGroupMacro: 'Global & Regional',
    regionGroupCountries: 'Countries',
    indonesiaOnlyLabel: 'Open to Indonesia applicants',
    indonesiaBadge: 'Open to Indonesia',
    roleGroupLabel: 'Role Group',
    roleGroupAll: 'All Role Groups',
    roleGroups: {
      'it-eng': 'IT — Engineering & Dev',
      'it-data-qa': 'IT — Data, AI & QA',
      'it-pm': 'IT — Product & Project Mgmt',
      design: 'Design & UX',
      marketing: 'Marketing & Growth'
    },
    statusLabel: 'Status',
    statusAll: 'All Statuses',
    statusOpen: 'Open Roles Only',
    statusNone: 'No Open Roles',
    statusSaved: 'Saved Only',
    resetFilters: 'Reset Filters',
    thNo: 'No',
    thCompany: 'Company',
    thRegion: 'Hiring Region',
    thRoles: 'Open Roles & Groups',
    thPolicy: 'Work Policy & Stack',
    thSalary: 'Salary',
    thLinks: 'Links',
    badgeOpen: 'Open Roles',
    badgeNone: 'No Open Roles',
    totalLabel: 'Total:',
    rolesUnit: 'role(s)',
    noneYet: 'None currently',
    domainStack: 'Domain & Stack',
    salaryPrefix: 'Salary:',
    websiteBtn: 'Website',
    careersBtn: 'Careers',
    saveBtn: 'Save',
    savedBtn: 'Saved',
    saveTitle: 'Save locally in browser',
    emptyState: 'No companies match the current filters.',
    perPageLabel: 'Per page:',
    prevBtn: 'Prev',
    nextBtn: 'Next',
    pageOf: (page, totalPages) => `Page ${page} of ${totalPages}`,
    showingCount: (start, end, filtered, total) =>
      filtered === 0
        ? `Showing 0 of ${total} companies`
        : filtered === total
          ? `Showing ${start}–${end} of ${total} companies`
          : `Showing ${start}–${end} of ${filtered} matched (${total} total)`
  },
  id: {
    pageTitle: 'Direktori Perusahaan Remote',
    navBrand: 'Direktori Kerja Remote',
    navCadence: 'Diperbarui minimal 1 minggu sekali',
    heroEyebrow: 'Direktori Publik',
    heroTitle: 'Daftar <span class="text-chelsea-sky">Perusahaan</span> Remote',
    subtitle:
      'Direktori perusahaan remote aktif beserta tautan karier, wilayah penerimaan aktual rekruter, dan kelompok peran yang dibuka. Diperbarui minimal 1 minggu sekali.',
    weeklyBadge: 'Update min. 1x / minggu',
    updatedLabel: 'Diperbarui:',
    statTotal: 'Perusahaan Terdaftar',
    statOpen: 'Sedang Buka',
    statDev: 'Lowongan IT / Eng',
    statSaved: 'Tersimpan (Lokal)',
    searchLabel: 'Pencarian',
    searchPlaceholder: 'Nama perusahaan, peran, teknologi, negara/wilayah, gaji...',
    regionLabel: 'Wilayah Penerimaan',
    allRegions: 'Semua Wilayah',
    regionGroupMacro: 'Global & Kawasan',
    regionGroupCountries: 'Negara',
    indonesiaOnlyLabel: 'Bisa dilamar dari Indonesia',
    indonesiaBadge: 'Terbuka untuk Indonesia',
    roleGroupLabel: 'Kelompok Peran',
    roleGroupAll: 'Semua Divisi',
    roleGroups: {
      'it-eng': 'IT — Engineering & Dev',
      'it-data-qa': 'IT — Data, AI & QA',
      'it-pm': 'IT — Produk & Manajemen Proyek',
      design: 'Desain & UX',
      marketing: 'Pemasaran & Growth'
    },
    statusLabel: 'Status',
    statusAll: 'Semua Status',
    statusOpen: 'Hanya yang Membuka Lowongan',
    statusNone: 'Belum Ada Lowongan',
    statusSaved: 'Hanya Tersimpan',
    resetFilters: 'Reset Filter',
    thNo: 'No',
    thCompany: 'Perusahaan',
    thRegion: 'Wilayah Penerimaan',
    thRoles: 'Lowongan & Divisi',
    thPolicy: 'Kebijakan Kerja & Stack',
    thSalary: 'Gaji',
    thLinks: 'Tautan',
    badgeOpen: 'Buka Lowongan',
    badgeNone: 'Belum Buka',
    totalLabel: 'Total:',
    rolesUnit: 'lowongan',
    noneYet: 'Belum ada saat ini',
    domainStack: 'Bidang & Teknologi',
    salaryPrefix: 'Gaji:',
    websiteBtn: 'Situs Web',
    careersBtn: 'Karier',
    saveBtn: 'Simpan',
    savedBtn: 'Tersimpan',
    saveTitle: 'Simpan di browser ini',
    emptyState: 'Tidak ada perusahaan yang sesuai dengan filter saat ini.',
    perPageLabel: 'Per halaman:',
    prevBtn: 'Sebelumnya',
    nextBtn: 'Berikutnya',
    pageOf: (page, totalPages) => `Halaman ${page} dari ${totalPages}`,
    showingCount: (start, end, filtered, total) =>
      filtered === 0
        ? `Menampilkan 0 dari ${total} perusahaan`
        : filtered === total
          ? `Menampilkan ${start}–${end} dari ${total} perusahaan`
          : `Menampilkan ${start}–${end} dari ${filtered} hasil (${total} total)`
  }
}

const companies = Array.isArray(directoryData?.companies) ? directoryData.companies : []
const meta = directoryData?.meta || {}

const VALID_ROLE_GROUPS = new Set(['it-eng', 'it-data-qa', 'it-pm', 'design', 'marketing'])
const VALID_STATUSES = new Set(['OPEN', 'NONE', 'SAVED'])
const VALID_PER_PAGE = new Set([15, 25, 50, 100])

const state = {
  lang: getQuickFallbackLocale(),
  visitorCountry: getQuickCountryFallback(),
  search: '',
  region: 'ALL',
  indonesiaOnly: false,
  roleGroup: 'ALL',
  status: 'ALL',
  page: 1,
  perPage: 25,
  saved: loadSavedIds()
}

function hydrateStateFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q')
    if (q) state.search = q.trim()

    const region = params.get('region')
    if (region && region !== 'ALL') state.region = region.trim()

    const role = params.get('role')
    if (role && VALID_ROLE_GROUPS.has(role)) state.roleGroup = role

    const status = params.get('status')
    if (status && VALID_STATUSES.has(status.toUpperCase())) {
      state.status = status.toUpperCase()
    }

    const idFlag = params.get('id')
    if (idFlag === '1' || idFlag === 'true') state.indonesiaOnly = true

    const perPage = Number(params.get('perPage'))
    if (VALID_PER_PAGE.has(perPage)) state.perPage = perPage

    const page = Number(params.get('page'))
    if (Number.isInteger(page) && page >= 1) state.page = page

    const lang = params.get('lang')
    if (lang === 'en' || lang === 'id') {
      state.lang = setStoredLocale(lang)
    }
  } catch {
    // Ignore malformed query strings
  }
}

function syncUrlFromState() {
  try {
    const params = new URLSearchParams()
    const q = state.search.trim()
    if (q) params.set('q', q)
    if (state.region && state.region !== 'ALL') params.set('region', state.region)
    if (state.roleGroup && state.roleGroup !== 'ALL') params.set('role', state.roleGroup)
    if (state.status && state.status !== 'ALL') params.set('status', state.status)
    if (state.indonesiaOnly) params.set('id', '1')
    if (state.perPage !== 25) params.set('perPage', String(state.perPage))
    if (state.page > 1) params.set('page', String(state.page))

    const qs = params.toString()
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash || ''}`
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash || ''}`
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl)
    }
  } catch {
    // Ignore history API restrictions
  }
}

function trackEvent(eventName, payload = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.umami?.track === 'function') {
      window.umami.track(eventName, payload)
    }
  } catch {
    // Ignore analytics errors if blocked
  }
}

applyDocumentLang(state.lang)

const el = {
  navBrand: document.getElementById('nav-brand'),
  navCadence: document.getElementById('nav-cadence'),
  langSwitcher: document.getElementById('lang-switcher'),
  heroEyebrow: document.getElementById('hero-eyebrow'),
  heroTitle: document.getElementById('hero-title'),
  metaSubtitle: document.getElementById('meta-subtitle'),
  weeklyBadgeText: document.getElementById('weekly-badge-text'),
  updatedBadge: document.getElementById('updated-badge'),
  labelStatTotal: document.getElementById('label-stat-total'),
  labelStatOpen: document.getElementById('label-stat-open'),
  labelStatDev: document.getElementById('label-stat-dev'),
  labelStatSaved: document.getElementById('label-stat-saved'),
  statTotal: document.getElementById('stat-total'),
  statOpen: document.getElementById('stat-open'),
  statDev: document.getElementById('stat-dev'),
  statSaved: document.getElementById('stat-saved'),
  labelSearch: document.getElementById('label-search'),
  searchInput: document.getElementById('search-input'),
  labelRegion: document.getElementById('label-region'),
  regionFilter: document.getElementById('region-filter'),
  indonesiaFilterWrap: document.getElementById('indonesia-filter-wrap'),
  indonesiaOnlyCheckbox: document.getElementById('indonesia-only-checkbox'),
  labelIndonesiaOnly: document.getElementById('label-indonesia-only'),
  labelRoleGroup: document.getElementById('label-role-group'),
  roleGroupFilter: document.getElementById('role-group-filter'),
  labelStatus: document.getElementById('label-status'),
  statusFilter: document.getElementById('status-filter'),
  resultCount: document.getElementById('result-count'),
  resultsAnchor: document.getElementById('results-anchor'),
  labelPerPage: document.getElementById('label-per-page'),
  perPageSelect: document.getElementById('per-page-select'),
  resetBtn: document.getElementById('reset-filters-btn'),
  thNo: document.getElementById('th-no'),
  thCompany: document.getElementById('th-company'),
  thRegion: document.getElementById('th-region'),
  thRoles: document.getElementById('th-roles'),
  thPolicy: document.getElementById('th-policy'),
  thSalary: document.getElementById('th-salary'),
  thLinks: document.getElementById('th-links'),
  tableBody: document.getElementById('desktop-table-body'),
  mobileContainer: document.getElementById('mobile-cards-container'),
  emptyState: document.getElementById('empty-state'),
  paginationBar: document.getElementById('pagination-bar'),
  paginationInfo: document.getElementById('pagination-info'),
  paginationControls: document.getElementById('pagination-controls')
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

function getCompanyKey(company) {
  return String(company?.website || company?.name || '').trim().toLowerCase()
}

function getRoleGroups(company, lang) {
  const rg = company.roleGroups
  if (Array.isArray(rg)) return rg
  if (rg && typeof rg === 'object') {
    return Array.isArray(rg[lang]) ? rg[lang] : rg.en || rg.id || []
  }
  return []
}

function getAllRoleGroupText(company) {
  const rg = company.roleGroups
  if (Array.isArray(rg)) return rg
  if (rg && typeof rg === 'object') {
    return [...(rg.en || []), ...(rg.id || [])]
  }
  return []
}

const flagIdSvg = getFlagSvg('id', 'w-5 h-3.5')
const flagEnSvg = getFlagSvg('en', 'w-5 h-3.5')

function renderLangSwitcher() {
  const mkBtn = (code, label, aria, svg) => {
    const active = state.lang === code
    const cls = active
      ? 'bg-chelsea-blue text-white shadow-sm shadow-chelsea-blue/40'
      : 'text-slate-300 hover:bg-chelsea-800/70 hover:text-white'
    return `<button type="button" data-lang="${code}" aria-pressed="${active}" aria-label="${escapeHtml(aria)}" class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${cls}">${svg}<span>${label}</span></button>`
  }

  el.langSwitcher.innerHTML =
    mkBtn('id', 'ID', 'Bahasa Indonesia', flagIdSvg) + mkBtn('en', 'EN', 'English', flagEnSvg)
}

function syncIndonesiaControlVisibility() {
  const showControl = state.visitorCountry === 'ID' || state.indonesiaOnly
  if (showControl) {
    el.indonesiaFilterWrap.classList.remove('hidden')
    el.indonesiaFilterWrap.classList.add('inline-flex')
  } else {
    el.indonesiaFilterWrap.classList.add('hidden')
    el.indonesiaFilterWrap.classList.remove('inline-flex')
    state.indonesiaOnly = false
    el.indonesiaOnlyCheckbox.checked = false
  }
}

function syncControlsFromState() {
  el.searchInput.value = state.search
  el.regionFilter.value = state.region
  el.roleGroupFilter.value = state.roleGroup
  el.statusFilter.value = state.status
  el.indonesiaOnlyCheckbox.checked = Boolean(state.indonesiaOnly)
  if (el.perPageSelect) el.perPageSelect.value = String(state.perPage)
}

function getHiringRegions(company) {
  const hr = company?.hiringRegions
  if (Array.isArray(hr)) return hr.filter((t) => typeof t === 'string' && t.trim())
  if (typeof hr === 'string' && hr.trim()) {
    return hr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  return []
}

function populateRegionDropdown() {
  const copy = UI_COPY[state.lang] || UI_COPY.en
  const prevValue = state.region
  const presentTags = new Set()
  companies.forEach((c) => {
    getHiringRegions(c).forEach((tag) => presentTags.add(tag))
  })

  el.regionFilter.innerHTML = ''
  const allOpt = document.createElement('option')
  allOpt.value = 'ALL'
  allOpt.textContent = copy.allRegions
  el.regionFilter.appendChild(allOpt)

  const activeMacro = MACRO_REGIONS.filter((r) => presentTags.has(r.value))
  if (activeMacro.length) {
    const macroGroup = document.createElement('optgroup')
    macroGroup.label = copy.regionGroupMacro
    activeMacro.forEach((r) => {
      const opt = document.createElement('option')
      opt.value = r.value
      opt.textContent = r[state.lang] || r.en
      macroGroup.appendChild(opt)
    })
    el.regionFilter.appendChild(macroGroup)
  }

  const countries = Array.from(presentTags)
    .filter((tag) => !MACRO_REGION_SET.has(tag))
    .sort((a, b) => a.localeCompare(b))
  if (countries.length) {
    const countryGroup = document.createElement('optgroup')
    countryGroup.label = copy.regionGroupCountries
    countries.forEach((country) => {
      const opt = document.createElement('option')
      opt.value = country
      opt.textContent = country
      countryGroup.appendChild(opt)
    })
    el.regionFilter.appendChild(countryGroup)
  }

  el.regionFilter.value =
    prevValue === 'ALL' || presentTags.has(prevValue) ? prevValue : 'ALL'
  state.region = el.regionFilter.value
}

function applyStaticCopy() {
  const c = UI_COPY[state.lang] || UI_COPY.en
  document.title = c.pageTitle
  el.navBrand.textContent = c.navBrand
  el.navCadence.textContent = c.navCadence
  el.heroEyebrow.textContent = c.heroEyebrow
  el.heroTitle.innerHTML = c.heroTitle
  el.metaSubtitle.textContent = c.subtitle
  el.weeklyBadgeText.textContent = c.weeklyBadge
  el.updatedBadge.textContent = `${c.updatedLabel} ${meta.lastUpdated || '-'}`

  el.labelStatTotal.textContent = c.statTotal
  el.labelStatOpen.textContent = c.statOpen
  el.labelStatDev.textContent = c.statDev
  el.labelStatSaved.textContent = c.statSaved

  el.labelSearch.textContent = c.searchLabel
  el.searchInput.placeholder = c.searchPlaceholder
  el.labelRegion.textContent = c.regionLabel
  el.labelIndonesiaOnly.textContent = c.indonesiaOnlyLabel
  el.labelRoleGroup.textContent = c.roleGroupLabel
  el.labelStatus.textContent = c.statusLabel
  if (el.labelPerPage) el.labelPerPage.textContent = c.perPageLabel
  el.resetBtn.textContent = c.resetFilters
  el.emptyState.textContent = c.emptyState

  populateRegionDropdown()

  const allRoleOpt = el.roleGroupFilter.querySelector('option[value="ALL"]')
  if (allRoleOpt) allRoleOpt.textContent = c.roleGroupAll
  Object.entries(c.roleGroups).forEach(([val, text]) => {
    const opt = el.roleGroupFilter.querySelector(`option[value="${val}"]`)
    if (opt) opt.textContent = text
  })

  const statusLabels = {
    ALL: c.statusAll,
    OPEN: c.statusOpen,
    NONE: c.statusNone,
    SAVED: c.statusSaved
  }
  Object.entries(statusLabels).forEach(([val, text]) => {
    const opt = el.statusFilter.querySelector(`option[value="${val}"]`)
    if (opt) opt.textContent = text
  })

  el.thNo.textContent = c.thNo
  el.thCompany.textContent = c.thCompany
  el.thRegion.textContent = c.thRegion
  el.thRoles.textContent = c.thRoles
  el.thPolicy.textContent = c.thPolicy
  el.thSalary.textContent = c.thSalary
  el.thLinks.textContent = c.thLinks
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
    if (state.indonesiaOnly && !c.openToIndonesia) {
      return false
    }
    if (state.region !== 'ALL') {
      const regions = getHiringRegions(c)
      if (!regions.includes(state.region)) return false
    }
    if (state.roleGroup !== 'ALL') {
      const cats = Array.isArray(c.roleCategories) ? c.roleCategories : []
      if (!cats.includes(state.roleGroup)) return false
    }
    if (state.status === 'OPEN' && !(c.openRolesCount > 0)) return false
    if (state.status === 'NONE' && c.openRolesCount > 0) return false
    if (state.status === 'SAVED' && !state.saved.has(getCompanyKey(c))) return false

    if (!q) return true
    const haystack = [
      c.name,
      c.region,
      ...getHiringRegions(c),
      pickText(c.workPolicy, 'en'),
      pickText(c.workPolicy, 'id'),
      pickText(c.salaryInfo, 'en'),
      pickText(c.salaryInfo, 'id'),
      pickText(c.notes, 'en'),
      pickText(c.notes, 'id'),
      ...getAllRoleGroupText(c),
      ...(c.techAndDomain || [])
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

function getStatusBadge(company, copy) {
  if (company.openRolesCount > 0) {
    return `<span class="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">${escapeHtml(copy.badgeOpen)}</span>`
  }
  return `<span class="inline-flex items-center rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">${escapeHtml(copy.badgeNone)}</span>`
}

function renderIndonesiaBadge(company, copy) {
  if (state.visitorCountry !== 'ID' || !company.openToIndonesia) return ''
  return `<span class="mt-1.5 inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">${escapeHtml(copy.indonesiaBadge)}</span>`
}

function renderLinksHtml(company, copy) {
  const site = safeUrl(company.website)
  const careers = safeUrl(company.careersUrl)
  const nameAttr = escapeHtml(company.name || '')
  const regionAttr = escapeHtml(company.region || '')
  const idAttr = company.openToIndonesia ? 'true' : 'false'
  const parts = []
  if (site) {
    parts.push(
      `<a href="${escapeHtml(site)}" target="_blank" rel="noopener noreferrer" data-track-link="website" data-company="${nameAttr}" data-region="${regionAttr}" class="inline-flex items-center rounded-lg border border-chelsea-blue/40 bg-chelsea-950/90 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-chelsea-bright hover:text-white">${escapeHtml(copy.websiteBtn)}</a>`
    )
  }
  if (careers && careers !== site) {
    parts.push(
      `<a href="${escapeHtml(careers)}" target="_blank" rel="noopener noreferrer" data-track-link="careers" data-company="${nameAttr}" data-region="${regionAttr}" data-open-id="${idAttr}" class="inline-flex items-center rounded-lg border border-chelsea-bright/60 bg-chelsea-blue/90 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-chelsea-bright">${escapeHtml(copy.careersBtn)}</a>`
    )
  }
  return parts.join('')
}

function renderBookmarkBtn(company, copy) {
  const key = getCompanyKey(company)
  const saved = state.saved.has(key)
  const activeClass = saved
    ? 'border-chelsea-gold/60 bg-chelsea-gold/20 text-chelsea-gold'
    : 'border-slate-700 bg-chelsea-950/80 text-slate-400 hover:border-chelsea-gold/50 hover:text-chelsea-gold'
  return `<button type="button" data-bookmark="${escapeHtml(key)}" data-company="${escapeHtml(company.name || '')}" aria-pressed="${saved}" title="${escapeHtml(copy.saveTitle)}" class="inline-flex items-center rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${activeClass}">${escapeHtml(saved ? copy.savedBtn : copy.saveBtn)}</button>`
}

function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) pages.push('...')
  for (let p = start; p <= end; p++) pages.push(p)
  if (end < total - 1) pages.push('...')
  pages.push(total)
  return pages
}

function renderPagination(totalItems, totalPages, startIdx, endIdx, copy) {
  if (!el.paginationBar || !el.paginationControls || !el.paginationInfo) return
  if (totalItems === 0 || totalPages <= 1) {
    el.paginationBar.classList.add('hidden')
    el.paginationBar.classList.remove('flex')
    return
  }
  el.paginationBar.classList.remove('hidden')
  el.paginationBar.classList.add('flex')
  el.paginationInfo.textContent = `${copy.pageOf(state.page, totalPages)} · ${copy.showingCount(startIdx + 1, endIdx, totalItems, companies.length)}`

  const mkNavBtn = (targetPage, label, disabled) => {
    const cls = disabled
      ? 'cursor-not-allowed border-slate-800 bg-chelsea-950/40 text-slate-600'
      : 'border-chelsea-blue/35 bg-chelsea-950/90 text-slate-200 hover:border-chelsea-bright hover:text-white'
    return `<button type="button" data-page="${targetPage}" ${disabled ? 'disabled' : ''} class="min-h-[34px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${cls}">${escapeHtml(label)}</button>`
  }

  const pageBtns = getPageNumbers(state.page, totalPages)
    .map((item) => {
      if (item === '...') {
        return '<span class="px-1.5 text-xs text-slate-500">…</span>'
      }
      const active = item === state.page
      const cls = active
        ? 'border-chelsea-bright bg-chelsea-blue text-white shadow-sm shadow-chelsea-blue/40'
        : 'border-chelsea-blue/30 bg-chelsea-950/80 text-slate-300 hover:border-chelsea-bright hover:text-white'
      return `<button type="button" data-page="${item}" aria-current="${active ? 'page' : 'false'}" class="min-h-[34px] min-w-[34px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${cls}">${item}</button>`
    })
    .join('')

  el.paginationControls.innerHTML =
    mkNavBtn(state.page - 1, copy.prevBtn, state.page <= 1) +
    pageBtns +
    mkNavBtn(state.page + 1, copy.nextBtn, state.page >= totalPages)
}

function render() {
  const copy = UI_COPY[state.lang] || UI_COPY.en
  const list = getFilteredCompanies()
  const totalPages = Math.max(1, Math.ceil(list.length / state.perPage))
  if (state.page > totalPages) state.page = totalPages
  if (state.page < 1) state.page = 1

  const startIdx = (state.page - 1) * state.perPage
  const endIdx = Math.min(startIdx + state.perPage, list.length)
  const pageItems = list.slice(startIdx, endIdx)

  syncUrlFromState()

  el.resultCount.textContent = copy.showingCount(
    list.length ? startIdx + 1 : 0,
    endIdx,
    list.length,
    companies.length
  )
  updateStats()
  renderPagination(list.length, totalPages, startIdx, endIdx, copy)

  if (!list.length) {
    el.tableBody.innerHTML = ''
    el.mobileContainer.innerHTML = ''
    el.emptyState.classList.remove('hidden')
    return
  }

  el.emptyState.classList.add('hidden')

  el.tableBody.innerHTML = pageItems
    .map((c, idx) => {
      const rowNum = startIdx + idx + 1
      const workPolicy = pickText(c.workPolicy, state.lang)
      const salaryInfo = pickText(c.salaryInfo, state.lang)
      const notes = pickText(c.notes, state.lang)
      const roleBadges = getRoleGroups(c, state.lang)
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
          <td class="px-4 py-4 font-mono text-xs text-slate-400">#${rowNum}</td>
          <td class="px-4 py-4 min-w-[180px]">
            <div class="font-display font-bold text-white">${escapeHtml(c.name)}</div>
            <div class="mt-1">${getStatusBadge(c, copy)}</div>
            ${notes ? `<p class="mt-2 text-xs leading-relaxed text-slate-400">${escapeHtml(notes)}</p>` : ''}
          </td>
          <td class="px-4 py-4 text-xs font-medium text-chelsea-sky min-w-[140px]">
            <div>${escapeHtml(c.region)}</div>
            ${renderIndonesiaBadge(c, copy)}
          </td>
          <td class="px-4 py-4 min-w-[210px]">
            <div class="text-xs font-semibold text-white">${escapeHtml(copy.totalLabel)} ${escapeHtml(c.openRolesCount)} ${escapeHtml(copy.rolesUnit)}</div>
            <div class="mt-1.5 flex flex-wrap gap-1">${roleBadges || '<span class="text-xs text-slate-500">-</span>'}</div>
          </td>
          <td class="px-4 py-4 min-w-[230px]">
            <p class="text-xs text-slate-200">${escapeHtml(workPolicy)}</p>
            <div class="mt-2 flex flex-wrap gap-1">${techBadges}</div>
          </td>
          <td class="px-4 py-4 text-xs text-slate-300 min-w-[140px]">${escapeHtml(salaryInfo)}</td>
          <td class="px-4 py-4 text-right min-w-[190px]">
            <div class="flex flex-wrap justify-end gap-1.5">
              ${renderLinksHtml(c, copy)}
              ${renderBookmarkBtn(c, copy)}
            </div>
          </td>
        </tr>
      `
    })
    .join('')

  el.mobileContainer.innerHTML = pageItems
    .map((c, idx) => {
      const rowNum = startIdx + idx + 1
      const workPolicy = pickText(c.workPolicy, state.lang)
      const salaryInfo = pickText(c.salaryInfo, state.lang)
      const notes = pickText(c.notes, state.lang)
      const roleBadges = getRoleGroups(c, state.lang)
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
                <p class="font-mono text-[11px] text-slate-400">#${rowNum} · ${escapeHtml(c.region)}</p>
                <h2 class="mt-0.5 font-display text-base font-bold text-white">${escapeHtml(c.name)}</h2>
                ${renderIndonesiaBadge(c, copy)}
              </div>
              ${getStatusBadge(c, copy)}
            </div>
            <p class="text-xs text-slate-200">${escapeHtml(workPolicy)}</p>
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${escapeHtml(copy.thRoles)} (${escapeHtml(c.openRolesCount)})</p>
              <div class="mt-1 flex flex-wrap gap-1">${roleBadges || `<span class="text-xs text-slate-500">${escapeHtml(copy.noneYet)}</span>`}</div>
            </div>
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${escapeHtml(copy.domainStack)}</p>
              <div class="mt-1 flex flex-wrap gap-1">${techBadges}</div>
            </div>
            <p class="text-xs text-slate-300"><span class="text-slate-400">${escapeHtml(copy.salaryPrefix)}</span> ${escapeHtml(salaryInfo)}</p>
            ${notes ? `<p class="text-xs leading-relaxed text-slate-400">${escapeHtml(notes)}</p>` : ''}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-chelsea-blue/20 pt-3">
            <div class="flex flex-wrap gap-1.5">${renderLinksHtml(c, copy)}</div>
            ${renderBookmarkBtn(c, copy)}
          </div>
        </article>
      `
    })
    .join('')
}

function setLang(nextLang) {
  state.lang = setStoredLocale(nextLang)
  trackEvent('filter-change', { filter: 'lang', value: state.lang })
  renderLangSwitcher()
  applyStaticCopy()
  render()
}

function handleListInteraction(event) {
  const link = event.target.closest('[data-track-link]')
  if (link) {
    const kind = link.getAttribute('data-track-link')
    const company = link.getAttribute('data-company') || ''
    const region = link.getAttribute('data-region') || ''
    if (kind === 'careers') {
      trackEvent('click-careers', {
        company,
        region,
        openToIndonesia: link.getAttribute('data-open-id') === 'true'
      })
    } else if (kind === 'website') {
      trackEvent('click-website', { company, region })
    }
    return
  }

  const btn = event.target.closest('[data-bookmark]')
  if (!btn) return
  const key = btn.getAttribute('data-bookmark')
  if (!key) return
  const company = btn.getAttribute('data-company') || key
  let action = 'save'
  if (state.saved.has(key)) {
    state.saved.delete(key)
    action = 'remove'
  } else {
    state.saved.add(key)
  }
  trackEvent('toggle-bookmark', { company, action })
  persistSavedIds()
  render()
}

let searchTrackTimer = null

el.langSwitcher.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lang]')
  if (!btn) return
  setLang(btn.getAttribute('data-lang'))
})

el.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value
  state.page = 1
  render()
  clearTimeout(searchTrackTimer)
  const trimmed = state.search.trim()
  if (trimmed.length >= 2) {
    searchTrackTimer = setTimeout(() => {
      trackEvent('search-query', {
        query: trimmed.slice(0, 60).toLowerCase(),
        results: getFilteredCompanies().length
      })
    }, 1200)
  }
})

el.regionFilter.addEventListener('change', (e) => {
  state.region = e.target.value
  state.page = 1
  trackEvent('filter-change', { filter: 'region', value: state.region })
  render()
})

el.indonesiaOnlyCheckbox.addEventListener('change', (e) => {
  state.indonesiaOnly = Boolean(e.target.checked)
  state.page = 1
  trackEvent('filter-change', { filter: 'indonesiaOnly', value: String(state.indonesiaOnly) })
  render()
})

el.roleGroupFilter.addEventListener('change', (e) => {
  state.roleGroup = e.target.value
  state.page = 1
  trackEvent('filter-change', { filter: 'roleGroup', value: state.roleGroup })
  render()
})

el.statusFilter.addEventListener('change', (e) => {
  state.status = e.target.value
  state.page = 1
  trackEvent('filter-change', { filter: 'status', value: state.status })
  render()
})

if (el.perPageSelect) {
  el.perPageSelect.addEventListener('change', (e) => {
    const val = Number(e.target.value)
    state.perPage = Number.isFinite(val) && val > 0 ? val : 25
    state.page = 1
    trackEvent('filter-change', { filter: 'perPage', value: String(state.perPage) })
    render()
  })
}

if (el.paginationControls) {
  el.paginationControls.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]')
    if (!btn || btn.disabled) return
    const nextPage = Number(btn.getAttribute('data-page'))
    if (!Number.isFinite(nextPage) || nextPage === state.page) return
    state.page = nextPage
    trackEvent('pagination-click', { page: state.page, perPage: state.perPage })
    render()
    el.resultsAnchor?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

el.resetBtn.addEventListener('click', () => {
  state.search = ''
  state.region = 'ALL'
  state.indonesiaOnly = false
  state.roleGroup = 'ALL'
  state.status = 'ALL'
  state.page = 1
  el.searchInput.value = ''
  el.regionFilter.value = 'ALL'
  el.indonesiaOnlyCheckbox.checked = false
  el.roleGroupFilter.value = 'ALL'
  el.statusFilter.value = 'ALL'
  trackEvent('reset-filters')
  render()
})

el.tableBody.addEventListener('click', handleListInteraction)
el.mobileContainer.addEventListener('click', handleListInteraction)

hydrateStateFromUrl()
applyDocumentLang(state.lang)
syncIndonesiaControlVisibility()
renderLangSwitcher()
applyStaticCopy()
syncControlsFromState()
render()

detectVisitorProfile().then(({ country, lang }) => {
  const hasUrlLang = new URLSearchParams(window.location.search).has('lang')
  const nextLang = hasUrlLang ? state.lang : lang
  const countryChanged = country !== state.visitorCountry
  const langChanged = nextLang !== state.lang
  state.visitorCountry = country
  state.lang = nextLang
  syncIndonesiaControlVisibility()
  if (langChanged || countryChanged) {
    renderLangSwitcher()
    applyStaticCopy()
    syncControlsFromState()
    render()
  }
})
