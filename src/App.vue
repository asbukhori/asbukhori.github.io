<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import ContactSection from './components/ContactSection.vue'
import { profileData } from './data/profile'
import { useLocale } from './composables/useLocale'

const { t } = useLocale()

const tabs = computed(() => [
  { id: 'home', label: t({ en: 'Home', id: 'Beranda' }), icon: 'home' },
  { id: 'about', label: t({ en: 'About', id: 'Tentang' }), icon: 'user' },
  { id: 'portfolio', label: t({ en: 'Portfolio', id: 'Portofolio' }), icon: 'briefcase' },
  { id: 'contact', label: t({ en: 'Contact', id: 'Kontak' }), icon: 'mail' }
])

const validIds = new Set(['home', 'about', 'portfolio', 'contact'])

function readHashTab() {
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return validIds.has(hash) ? hash : 'home'
}

const activeTab = ref(readHashTab())

function selectTab(tabId) {
  if (!validIds.has(tabId)) return
  activeTab.value = tabId
  if (window.location.hash !== `#${tabId}`) {
    window.history.pushState(null, '', `#${tabId}`)
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleHashChange() {
  activeTab.value = readHashTab()
}

onMounted(() => window.addEventListener('hashchange', handleHashChange))
onBeforeUnmount(() => window.removeEventListener('hashchange', handleHashChange))
</script>

<template>
  <div class="min-h-dvh flex flex-col">
    <Navbar :active-tab="activeTab" :tabs="tabs" @select="selectTab" />

    <main class="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-24 sm:px-6 md:pt-8 md:pb-12 lg:px-8">
      <HeroSection v-if="activeTab === 'home'" @navigate="selectTab" />
      <AboutSection v-else-if="activeTab === 'about'" />
      <PortfolioSection v-else-if="activeTab === 'portfolio'" />
      <ContactSection v-else-if="activeTab === 'contact'" />
    </main>

    <footer
      class="hidden md:block border-t border-chelsea-blue/20 py-5 text-center text-xs text-slate-400"
    >
      &copy; {{ new Date().getFullYear() }} {{ profileData.name }}
    </footer>
  </div>
</template>
