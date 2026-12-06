<script setup>
import IconSvg from './IconSvg.vue'
import { profileData } from '../data/profile'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <section class="space-y-8 py-2 sm:py-4">
    <!-- Section Title -->
    <div class="text-center md:text-left">
      <p class="text-xs font-bold uppercase tracking-[0.2em] text-chelsea-sky">
        {{ t({ en: 'Connect', id: 'Kontak' }) }}
      </p>
      <h1 class="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
        {{ t({ en: 'Get In', id: 'Hubungi' }) }} <span class="text-chelsea-sky">{{ t({ en: 'Touch', id: 'Saya' }) }}</span>
      </h1>
      <div class="mx-auto mt-3 h-1 w-16 rounded-full bg-chelsea-blue md:mx-0"></div>
      <p class="mx-auto mt-4 max-w-xl text-sm text-slate-300 md:mx-0 sm:text-base">
        {{
          t({
            en: 'Reach out directly through any of the channels below.',
            id: 'Silakan hubungi saya langsung melalui salah satu kanal di bawah ini.'
          })
        }}
      </p>
    </div>

    <!-- Direct Contact Cards (1 col mobile -> 2 col tablet/desktop, no email form, no location) -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <a
        v-for="ch in profileData.contactChannels"
        :key="ch.title"
        :href="ch.href"
        :target="ch.external ? '_blank' : undefined"
        :rel="ch.external ? 'noopener noreferrer' : undefined"
        class="group flex min-h-[84px] items-center justify-between gap-4 rounded-2xl border border-chelsea-blue/30 bg-chelsea-900/80 p-5 transition hover:border-chelsea-bright hover:bg-chelsea-800/75"
      >
        <div class="flex items-center gap-4 min-w-0">
          <span
            class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-chelsea-blue text-white shadow-md shadow-chelsea-blue/35 transition group-hover:bg-chelsea-bright"
          >
            <IconSvg :name="ch.icon" size-class="w-5 h-5" />
          </span>
          <div class="min-w-0">
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {{ ch.title }}
            </p>
            <p class="mt-0.5 truncate text-sm font-bold text-white sm:text-base">
              {{ ch.value }}
            </p>
          </div>
        </div>
        <IconSvg
          name="external"
          size-class="w-4 h-4 shrink-0 text-slate-400 transition group-hover:text-chelsea-sky"
        />
      </a>
    </div>
  </section>
</template>
