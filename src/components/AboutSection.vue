<script setup>
import { computed } from 'vue'
import IconSvg from './IconSvg.vue'
import { profileData } from '../data/profile'
import { skillsList } from '../data/skills'
import { experienceList, educationList } from '../data/experience'
import { portfolios } from '../data/portfolios'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

const lastProjectYear = computed(() => {
  if (!portfolios.length) return '-'
  return Math.max(...portfolios.map((p) => Number(p.yearEnd || p.yearStart || 0)))
})

const stats = computed(() => [
  { label: t({ en: 'Years of Experience', id: 'Tahun Pengalaman' }), value: '9+', accent: 'text-chelsea-gold' },
  { label: t({ en: 'Completed Projects', id: 'Proyek Selesai' }), value: '30+', accent: 'text-white' },
  { label: t({ en: 'Portfolio Items', id: 'Item Portofolio' }), value: `${portfolios.length}`, accent: 'text-chelsea-sky' },
  { label: t({ en: 'Last Portfolio Year', id: 'Tahun Portofolio Terbaru' }), value: `${lastProjectYear.value}`, accent: 'text-white' }
])
</script>

<template>
  <section class="space-y-12 py-2 sm:py-4">
    <!-- Section Title -->
    <div class="text-center md:text-left">
      <p class="text-xs font-bold uppercase tracking-[0.2em] text-chelsea-sky">
        {{ t({ en: 'Resume', id: 'Profil & Resume' }) }}
      </p>
      <h1 class="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
        {{ t({ en: 'About', id: 'Tentang' }) }} <span class="text-chelsea-sky">{{ t({ en: 'Me', id: 'Saya' }) }}</span>
      </h1>
      <div class="mx-auto mt-3 h-1 w-16 rounded-full bg-chelsea-blue md:mx-0"></div>
    </div>

    <!-- Personal Info & Stats -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-12">
      <!-- Personal Info Card -->
      <div
        class="rounded-2xl border border-chelsea-blue/30 bg-chelsea-900/80 p-5 sm:p-6 md:col-span-7"
      >
        <h2 class="font-display text-lg font-bold text-white">
          {{ t({ en: 'Personal Information', id: 'Informasi Pribadi' }) }}
        </h2>
        <dl class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div
            v-for="(item, idx) in profileData.personalInfo"
            :key="idx"
            class="rounded-xl border border-chelsea-blue/20 bg-chelsea-950/60 px-4 py-3"
          >
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-400">
              {{ t(item.label) }}
            </dt>
            <dd class="mt-1 text-sm font-semibold text-white break-words">
              <a
                v-if="item.href"
                :href="item.href"
                :target="item.href.startsWith('http') ? '_blank' : undefined"
                :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
                class="text-chelsea-sky hover:underline"
              >
                {{ t(item.value) }}
              </a>
              <span v-else>{{ t(item.value) }}</span>
            </dd>
          </div>
        </dl>

        <div class="mt-5">
          <a
            :href="profileData.cvUrl"
            download
            class="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-chelsea-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-chelsea-blue/30 transition hover:bg-chelsea-bright sm:w-auto"
          >
            <IconSvg name="download" size-class="w-4 h-4" />
            <span>{{ t({ en: 'Download CV', id: 'Unduh CV' }) }}</span>
          </a>
        </div>
      </div>

      <!-- Highlights / Stats -->
      <div class="grid grid-cols-2 gap-4 md:col-span-5">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="flex flex-col justify-between rounded-2xl border border-chelsea-blue/30 bg-chelsea-900/80 p-5"
        >
          <p class="font-display text-3xl font-extrabold sm:text-4xl" :class="stat.accent">
            {{ stat.value }}
          </p>
          <p class="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>

    <!-- Skills (Unified single section) -->
    <div>
      <div class="mb-5 flex items-center justify-between">
        <h2 class="font-display text-xl font-bold text-white sm:text-2xl">
          {{ t({ en: 'My Stacks', id: 'Teknologi & Stack' }) }}
        </h2>
        <span class="text-xs font-medium text-slate-400">
          {{ skillsList.length }} {{ t({ en: 'Technologies', id: 'Teknologi' }) }}
        </span>
      </div>

      <div class="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 sm:gap-4">
        <div
          v-for="skill in skillsList"
          :key="skill.name"
          class="flex flex-col items-center justify-center rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/70 p-3.5 text-center transition hover:border-chelsea-bright hover:bg-chelsea-800/70"
        >
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
            <img
              :src="skill.img"
              :alt="skill.name"
              loading="lazy"
              class="h-full w-full object-contain"
            />
          </div>
          <span class="mt-2.5 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm">
            {{ skill.name }}
          </span>
        </div>
      </div>
    </div>

    <!-- Experience & Education -->
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <!-- Experience Timeline -->
      <div class="lg:col-span-7">
        <div class="mb-5 flex items-center gap-2.5">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-chelsea-blue/25 text-chelsea-sky"
          >
            <IconSvg name="briefcase" size-class="w-4 h-4" />
          </span>
          <h2 class="font-display text-xl font-bold text-white sm:text-2xl">
            {{ t({ en: 'Experience', id: 'Pengalaman Kerja' }) }}
          </h2>
        </div>

        <ol class="relative space-y-6 border-l-2 border-chelsea-blue/40 pl-5 sm:pl-6">
          <li
            v-for="(exp, expIdx) in experienceList"
            :key="expIdx"
            class="relative rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/75 p-4 sm:p-5"
          >
            <span
              class="absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full border-2 border-chelsea-950 sm:-left-[31px]"
              :class="exp.isCurrent ? 'bg-chelsea-gold' : 'bg-chelsea-blue'"
            ></span>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <span
                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                :class="
                  exp.isCurrent
                    ? 'border border-chelsea-gold/40 bg-chelsea-gold/10 text-chelsea-gold'
                    : 'border border-chelsea-blue/40 bg-chelsea-blue/15 text-chelsea-sky'
                "
              >
                {{ t(exp.period) }}
              </span>
            </div>

            <h3 class="mt-2.5 font-display text-base font-bold text-white sm:text-lg">
              {{ exp.role }}
            </h3>
            <p class="text-sm font-medium text-chelsea-sky">{{ exp.company }}</p>

            <ul class="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li
                v-for="(b, idx) in exp.bullets"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-chelsea-sky"></span>
                <span>
                  <strong v-if="b.prefix" class="font-semibold text-white">{{ t(b.prefix) }} </strong>
                  {{ t(b.text) }}
                </span>
              </li>
            </ul>
          </li>
        </ol>
      </div>

      <!-- Education Timeline -->
      <div class="lg:col-span-5">
        <div class="mb-5 flex items-center gap-2.5">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-chelsea-blue/25 text-chelsea-sky"
          >
            <IconSvg name="graduation" size-class="w-4 h-4" />
          </span>
          <h2 class="font-display text-xl font-bold text-white sm:text-2xl">
            {{ t({ en: 'Education', id: 'Pendidikan' }) }}
          </h2>
        </div>

        <ol class="relative space-y-6 border-l-2 border-chelsea-blue/40 pl-5 sm:pl-6">
          <li
            v-for="edu in educationList"
            :key="edu.institution"
            class="relative rounded-2xl border border-chelsea-blue/25 bg-chelsea-900/75 p-4 sm:p-5"
          >
            <span
              class="absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full border-2 border-chelsea-950 bg-chelsea-blue sm:-left-[31px]"
            ></span>

            <span
              class="inline-flex items-center rounded-full border border-chelsea-blue/40 bg-chelsea-blue/15 px-2.5 py-0.5 text-xs font-semibold text-chelsea-sky"
            >
              {{ t(edu.period) }}
            </span>

            <h3 class="mt-2.5 font-display text-base font-bold text-white sm:text-lg">
              {{ t(edu.degree) }}
            </h3>
            <p class="text-sm font-medium text-chelsea-sky">{{ edu.institution }}</p>
            <p class="mt-1 text-xs font-semibold text-chelsea-gold">{{ t(edu.subtitle) }}</p>

            <ul class="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li
                v-for="(item, idx) in edu.bullets"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-chelsea-sky"></span>
                <span>{{ t(item) }}</span>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
