<script setup>
import IconSvg from './IconSvg.vue'
import { profileData } from '../data/profile'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
const emit = defineEmits(['navigate'])
</script>

<template>
  <section class="flex min-h-[calc(100dvh-9rem)] items-center py-4 sm:py-8">
    <div class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- Mobile & Tablet Profile Portrait -->
      <div class="flex justify-center lg:hidden">
        <div
          class="relative h-44 w-44 overflow-hidden rounded-full border-4 border-chelsea-blue bg-chelsea-900 shadow-2xl shadow-chelsea-blue/35 sm:h-52 sm:w-52"
        >
          <img
            :src="profileData.heroMobileImage"
            :alt="profileData.name"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <!-- Desktop Profile Portrait -->
      <div class="hidden lg:col-span-5 lg:block">
        <div
          class="relative overflow-hidden rounded-3xl border border-chelsea-blue/40 bg-chelsea-900 p-2 shadow-2xl shadow-chelsea-blue/25"
        >
          <div class="aspect-[4/5] overflow-hidden rounded-2xl bg-chelsea-950">
            <img
              :src="profileData.heroImage"
              :alt="profileData.name"
              class="h-full w-full object-cover object-top"
            />
          </div>
          <div
            class="mt-2 flex items-center justify-between rounded-xl bg-chelsea-950/90 px-4 py-3 border border-chelsea-blue/25"
          >
            <div>
              <p class="text-xs uppercase tracking-wider text-slate-400">
                {{ t({ en: 'Experience', id: 'Pengalaman' }) }}
              </p>
              <p class="font-display text-lg font-bold text-chelsea-gold">
                {{ t({ en: '9+ Years', id: '9+ Tahun' }) }}
              </p>
            </div>
            <div class="h-8 w-px bg-chelsea-blue/30"></div>
            <div class="text-right">
              <p class="text-xs uppercase tracking-wider text-slate-400">
                {{ t({ en: 'Delivered', id: 'Selesai' }) }}
              </p>
              <p class="font-display text-lg font-bold text-white">
                {{ t({ en: '30+ Projects', id: '30+ Proyek' }) }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Hero Content -->
      <div class="text-center lg:col-span-7 lg:text-left">
        <div
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-chelsea-blue/50 bg-chelsea-900/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-chelsea-sky"
        >
          <span class="h-2 w-2 rounded-full bg-chelsea-gold"></span>
          <span>{{ profileData.role }}</span>
        </div>

        <h1 class="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {{ t({ en: "I'm", id: 'Saya' }) }}
          <span class="block text-chelsea-sky sm:inline"> {{ profileData.name }}</span>
        </h1>

        <!-- Quick highlight pills on mobile/tablet -->
        <div class="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
          <span
            class="rounded-full border border-chelsea-gold/35 bg-chelsea-gold/10 px-3 py-1 text-xs font-semibold text-chelsea-gold"
          >
            {{ t({ en: '9+ Years Experience', id: '9+ Tahun Pengalaman' }) }}
          </span>
          <span
            class="rounded-full border border-chelsea-blue/40 bg-chelsea-900 px-3 py-1 text-xs font-semibold text-slate-200"
          >
            {{ t({ en: '30+ Completed Projects', id: '30+ Proyek Selesai' }) }}
          </span>
        </div>

        <p class="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0">
          {{ t(profileData.summary) }}
        </p>

        <!-- Primary Navigation Actions -->
        <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <button
            type="button"
            @click="emit('navigate', 'portfolio')"
            class="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-chelsea-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-chelsea-blue/35 transition hover:bg-chelsea-bright"
          >
            <IconSvg name="briefcase" size-class="w-4 h-4" />
            <span>{{ t({ en: 'Explore Portfolio', id: 'Lihat Portofolio' }) }}</span>
          </button>

          <button
            type="button"
            @click="emit('navigate', 'about')"
            class="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-chelsea-blue/50 bg-chelsea-900 px-6 py-3 text-sm font-semibold text-white transition hover:border-chelsea-bright hover:bg-chelsea-800"
          >
            <IconSvg name="user" size-class="w-4 h-4" />
            <span>{{ t({ en: 'About & Resume', id: 'Tentang & Resume' }) }}</span>
          </button>
        </div>

        <!-- Professional Social Links (GitHub & LinkedIn only) -->
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <a
            v-for="social in profileData.socials"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-chelsea-blue/30 bg-chelsea-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-chelsea-bright hover:bg-chelsea-800 hover:text-white"
          >
            <IconSvg :name="social.icon" size-class="w-4 h-4 text-chelsea-sky" />
            <span>{{ social.name }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
