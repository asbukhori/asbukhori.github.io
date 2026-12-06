<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import IconSvg from './IconSvg.vue'
import { portfolios } from '../data/portfolios'
import { useLocale } from '../composables/useLocale'

const { lang, t } = useLocale()
const activeCategory = ref('ALL')
const selected = ref(null)

const sortedPortfolios = computed(() => {
  return [...portfolios].sort(
    (a, b) => Number(b.yearEnd || b.yearStart) - Number(a.yearEnd || a.yearStart)
  )
})

const categories = computed(() => {
  const groups = Array.from(new Set(portfolios.map((p) => p.group).filter(Boolean)))
  return ['ALL', ...groups]
})

const filteredPortfolios = computed(() => {
  if (activeCategory.value === 'ALL') return sortedPortfolios.value
  return sortedPortfolios.value.filter(
    (p) => (p.group || '').toLowerCase() === activeCategory.value.toLowerCase()
  )
})

function countByCategory(cat) {
  if (cat === 'ALL') return sortedPortfolios.value.length
  return sortedPortfolios.value.filter(
    (p) => (p.group || '').toLowerCase() === cat.toLowerCase()
  ).length
}

function splitStacks(teknologi) {
  if (!teknologi) return []
  return teknologi
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function formatYear(item) {
  return item.yearEnd && item.yearEnd !== item.yearStart
    ? `${item.yearStart} – ${item.yearEnd}`
    : `${item.yearStart}`
}

function formatContext(item) {
  if (item.contextType === 'personal' || item.powered === 'Personal Project') {
    return t({ en: 'Personal Project', id: 'Proyek Pribadi' })
  }
  if (item.contextType === 'developed') {
    return `${t({ en: 'Developed at', id: 'Dikembangkan di' })} ${item.powered}`
  }
  return `${t({ en: 'Built at', id: 'Dibangun di' })} ${item.powered}`
}

function openModal(item) {
  selected.value = item
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  selected.value = null
  document.body.style.overflow = ''
}

function onKeydown(e) {
  if (e.key === 'Escape' && selected.value) {
    closeModal()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section class="space-y-8 py-2 sm:py-4">
    <!-- Section Title -->
    <div class="text-center md:text-left">
      <p class="text-xs font-bold uppercase tracking-[0.2em] text-chelsea-sky">
        {{ t({ en: 'Works', id: 'Karya' }) }}
      </p>
      <h1 class="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
        {{ t({ en: 'My', id: 'Portofolio' }) }} <span class="text-chelsea-sky">{{ t({ en: 'Portfolio', id: 'Saya' }) }}</span>
      </h1>
      <div class="mx-auto mt-3 h-1 w-16 rounded-full bg-chelsea-blue md:mx-0"></div>
    </div>

    <!-- Category Filters (Mobile-first wrapping pills) -->
    <div class="flex flex-wrap items-center justify-center gap-2 md:justify-start">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        @click="activeCategory = cat"
        class="inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition sm:text-sm"
        :class="
          activeCategory === cat
            ? 'border-chelsea-bright bg-chelsea-blue text-white shadow-md shadow-chelsea-blue/35'
            : 'border-chelsea-blue/30 bg-chelsea-900/80 text-slate-300 hover:border-chelsea-bright/60 hover:text-white'
        "
      >
        <span>{{ cat === 'ALL' && lang === 'id' ? 'SEMUA' : cat }}</span>
        <span
          class="rounded-full px-1.5 py-0.5 text-[11px]"
          :class="activeCategory === cat ? 'bg-white/20 text-white' : 'bg-chelsea-950 text-slate-400'"
        >
          {{ countByCategory(cat) }}
        </span>
      </button>
    </div>

    <!-- Portfolio Grid: 1 col mobile -> 2 col tablet -> 3 col desktop -->
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <button
        v-for="item in filteredPortfolios"
        :key="item.id"
        type="button"
        @click="openModal(item)"
        class="group flex flex-col overflow-hidden rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/80 text-left transition hover:-translate-y-0.5 hover:border-chelsea-bright hover:shadow-xl hover:shadow-chelsea-blue/20"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-chelsea-950">
          <img
            :src="item.gambar"
            :alt="item.nama"
            loading="lazy"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-chelsea-950/90 to-transparent"></div>
          <span
            class="absolute left-3 top-3 rounded-full border border-chelsea-blue/50 bg-chelsea-950/85 px-2.5 py-1 text-[11px] font-semibold text-chelsea-sky backdrop-blur-sm"
          >
            {{ item.jenis }}
          </span>
          <span
            class="absolute right-3 top-3 rounded-full bg-chelsea-blue/90 px-2.5 py-1 text-[11px] font-bold text-white"
          >
            {{ formatYear(item) }}
          </span>
        </div>

        <div class="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <h2 class="font-display text-base font-bold text-white group-hover:text-chelsea-sky sm:text-lg">
              {{ item.nama }}
            </h2>
            <p class="mt-1 text-xs font-medium text-slate-400">{{ item.lingkup }}</p>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tech in splitStacks(item.teknologi)"
              :key="tech"
              class="rounded-md border border-chelsea-blue/30 bg-chelsea-950/80 px-2 py-0.5 text-[11px] font-medium text-slate-300"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </button>
    </div>

    <!-- Accessible Detail Modal -->
    <Teleport to="body">
      <div
        v-if="selected"
        role="dialog"
        aria-modal="true"
        :aria-label="selected.nama"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        @click.self="closeModal"
      >
        <div
          class="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-chelsea-blue/40 bg-chelsea-900 shadow-2xl sm:max-w-3xl sm:rounded-2xl"
        >
          <!-- Modal Header -->
          <div
            class="flex items-start justify-between gap-4 border-b border-chelsea-blue/30 bg-chelsea-950/80 px-5 py-4"
          >
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-chelsea-sky">
                {{ selected.lingkup }}
              </p>
              <h3 class="mt-0.5 font-display text-lg font-extrabold text-white sm:text-xl">
                {{ selected.nama }}
              </h3>
              <p class="mt-0.5 text-xs text-slate-400">{{ formatContext(selected) }}</p>
            </div>
            <button
              type="button"
              @click="closeModal"
              :aria-label="t({ en: 'Close modal', id: 'Tutup modal' })"
              class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-chelsea-blue/40 bg-chelsea-900 text-slate-300 transition hover:bg-chelsea-blue hover:text-white"
            >
              <IconSvg name="close" size-class="w-5 h-5" />
            </button>
          </div>

          <!-- Modal Body -->
          <div class="overflow-y-auto p-5 space-y-5">
            <div
              v-if="selected.copyright?.url || (typeof selected.copyright === 'string' && selected.copyright)"
              class="flex justify-start"
            >
              <a
                :href="selected.copyright?.url || selected.copyright"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[40px] flex-wrap items-center gap-2 rounded-xl border border-chelsea-gold/40 bg-chelsea-gold/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-chelsea-gold hover:bg-chelsea-gold/20"
              >
                <IconSvg name="external" size-class="w-4 h-4" />
                <span>
                  {{ t({ en: 'Copyright Detail', id: 'Detail Hak Cipta' }) }}{{
                    selected.copyright?.number ? ` — ${selected.copyright.number}` : ''
                  }}
                </span>
              </a>
            </div>

            <dl class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                v-if="t(selected.description)"
                class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3 sm:col-span-2"
              >
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Description', id: 'Deskripsi' }) }}
                </dt>
                <dd class="mt-0.5 text-sm leading-relaxed text-white">{{ t(selected.description) }}</dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Project Type', id: 'Tipe Proyek' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">{{ selected.jenis }}</dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Client', id: 'Klien' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">{{ t(selected.klien) }}</dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Tech Stacks', id: 'Teknologi' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">{{ selected.teknologi }}</dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Year', id: 'Tahun' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">{{ formatYear(selected) }}</dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Team Size', id: 'Ukuran Tim' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">
                  {{ selected.tim }} {{ t({ en: 'Person', id: 'Orang' }) }}
                </dd>
              </div>
              <div class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3">
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Position', id: 'Posisi' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-white">{{ selected.posisi }}</dd>
              </div>
              <div
                v-if="selected.domain && selected.domain !== '-'"
                class="rounded-xl border border-chelsea-blue/25 bg-chelsea-950/70 px-4 py-3 sm:col-span-2"
              >
                <dt class="text-xs uppercase tracking-wider text-slate-400">
                  {{ t({ en: 'Domain / Reference', id: 'Domain / Referensi' }) }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-chelsea-sky break-all">
                  {{ selected.domain }}
                </dd>
              </div>
            </dl>

            <div class="overflow-hidden rounded-xl border border-chelsea-blue/30 bg-chelsea-950">
              <img :src="selected.gambar" :alt="selected.nama" class="w-full object-contain" />
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>
