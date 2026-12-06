<script setup>
import IconSvg from './IconSvg.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { profileData } from '../data/profile'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

defineProps({
  activeTab: {
    type: String,
    required: true
  },
  tabs: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['select'])
</script>

<template>
  <!-- Mobile Top Header (< 768px) with Flag Switcher & CV -->
  <header
    class="sticky top-0 z-40 border-b border-chelsea-blue/30 bg-chelsea-950/90 backdrop-blur-md md:hidden"
  >
    <div class="mx-auto flex items-center justify-between gap-2 px-4 py-2.5">
      <a
        href="#home"
        @click.prevent="emit('select', 'home')"
        class="flex min-w-0 items-center gap-2.5"
      >
        <img
          :src="profileData.heroMobileImage"
          :alt="profileData.name"
          class="h-8 w-8 shrink-0 rounded-full border border-chelsea-blue bg-chelsea-900 object-cover object-top"
        />
        <span class="truncate font-display text-sm font-bold text-white">
          {{ profileData.shortName }}
        </span>
      </a>

      <div class="flex items-center gap-2">
        <LanguageSwitcher />
        <a
          :href="profileData.cvUrl"
          download
          :aria-label="t({ en: 'Download CV', id: 'Unduh CV' })"
          class="inline-flex h-[38px] items-center gap-1.5 rounded-xl border border-chelsea-blue/50 bg-chelsea-900 px-3 text-xs font-semibold text-white transition hover:border-chelsea-bright hover:bg-chelsea-blue"
        >
          <IconSvg name="download" size-class="w-3.5 h-3.5" />
          <span>CV</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Tablet & Desktop Sticky Top Header -->
  <header
    class="hidden md:block sticky top-0 z-40 border-b border-chelsea-blue/30 bg-chelsea-950/85 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 lg:px-8">
      <a
        href="#home"
        @click.prevent="emit('select', 'home')"
        class="flex items-center gap-3 group"
      >
        <img
          :src="profileData.heroMobileImage"
          :alt="profileData.name"
          class="h-10 w-10 rounded-full border-2 border-chelsea-blue bg-chelsea-900 object-cover object-top shadow-md shadow-chelsea-blue/40 transition group-hover:border-chelsea-bright"
        />
        <div class="hidden lg:block leading-tight">
          <p class="font-display text-sm font-bold text-white">{{ profileData.name }}</p>
          <p class="text-xs text-chelsea-sky">{{ profileData.role }}</p>
        </div>
      </a>

      <nav
        aria-label="Main navigation"
        class="flex items-center gap-1.5 rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/90 p-1"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          @click="emit('select', tab.id)"
          :aria-current="activeTab === tab.id ? 'page' : undefined"
          class="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition"
          :class="
            activeTab === tab.id
              ? 'bg-chelsea-blue text-white shadow-md shadow-chelsea-blue/40'
              : 'text-slate-300 hover:bg-chelsea-800/70 hover:text-white'
          "
        >
          <IconSvg :name="tab.icon" size-class="w-4 h-4" />
          <span>{{ tab.label }}</span>
        </button>
      </nav>

      <div class="flex items-center gap-2.5">
        <LanguageSwitcher />
        <a
          :href="profileData.cvUrl"
          download
          class="hidden lg:inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-chelsea-blue/50 bg-chelsea-900 px-4 py-2 text-sm font-semibold text-white transition hover:border-chelsea-bright hover:bg-chelsea-blue"
        >
          <IconSvg name="download" size-class="w-4 h-4" />
          <span>CV</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Mobile Bottom Navigation Dock (< 768px) -->
  <nav
    aria-label="Mobile navigation"
    class="fixed inset-x-0 bottom-0 z-40 border-t border-chelsea-blue/35 bg-chelsea-950/95 backdrop-blur-md md:hidden"
  >
    <div class="grid grid-cols-4 gap-1 px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="emit('select', tab.id)"
        :aria-current="activeTab === tab.id ? 'page' : undefined"
        class="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-semibold transition"
        :class="
          activeTab === tab.id
            ? 'bg-chelsea-blue text-white shadow-md shadow-chelsea-blue/40'
            : 'text-slate-400 hover:bg-chelsea-900 hover:text-white'
        "
      >
        <IconSvg :name="tab.icon" size-class="w-5 h-5" />
        <span>{{ tab.label }}</span>
      </button>
    </div>
  </nav>
</template>
