<script setup>
import { useLocale } from '../composables/useLocale'
import { getFlagSvg } from '../utils/locale'

const { lang, setLang } = useLocale()
const flagId = getFlagSvg('id', 'w-5 h-3.5')
const flagEn = getFlagSvg('en', 'w-5 h-3.5')
</script>

<template>
  <div
    role="group"
    aria-label="Language switcher"
    class="inline-flex items-center rounded-xl border border-chelsea-blue/35 bg-chelsea-900/90 p-0.5"
  >
    <button
      type="button"
      @click="setLang('id')"
      :aria-pressed="lang === 'id'"
      aria-label="Bahasa Indonesia"
      class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition"
      :class="
        lang === 'id'
          ? 'bg-chelsea-blue text-white shadow-sm shadow-chelsea-blue/40'
          : 'text-slate-300 hover:bg-chelsea-800/70 hover:text-white'
      "
    >
      <span class="inline-flex" v-html="flagId"></span>
      <span>ID</span>
    </button>
    <button
      type="button"
      @click="setLang('en')"
      :aria-pressed="lang === 'en'"
      aria-label="English"
      class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition"
      :class="
        lang === 'en'
          ? 'bg-chelsea-blue text-white shadow-sm shadow-chelsea-blue/40'
          : 'text-slate-300 hover:bg-chelsea-800/70 hover:text-white'
      "
    >
      <span class="inline-flex" v-html="flagEn"></span>
      <span>EN</span>
    </button>
  </div>
</template>
