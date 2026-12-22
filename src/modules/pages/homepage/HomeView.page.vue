<script setup>
import { ref } from 'vue'
import { lang, setLang } from './translate.js'
import Header from './Header.vue'
import MobileDrawer from './MobileDrawer.vue'
import Hero from './Hero.vue'
import Features from './Features.vue'
import Clients from './Clients.vue'
import Footer from './Footer.vue'
import AboutUs from './AboutUs.vue'
import ImageBreather from './ImageBreather.vue'
import Consulting from './Consulting.vue'
import Academy from './Academy.vue'
import CEO from './CEO.vue'

const isMobileMenuOpen = ref(false)

const menuItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Academy', href: '#academy' },
  { label: 'Consulting', href: '#consulting' },
  { label: 'Contact Us', href: '#contact' },
]
</script>

<template>
  <div class="page-layout">
    <div id="google_translate_element" style="display: none"></div>

    <Header
      id="home"
      :menu-items="menuItems"
      :current-lang="lang"
      @toggle-menu="isMobileMenuOpen = !isMobileMenuOpen"
      @change-lang="setLang"
    />

    <Transition name="drawer">
      <MobileDrawer
        v-if="isMobileMenuOpen"
        :open="isMobileMenuOpen"
        :menu-items="menuItems"
        :current-lang="lang"
        @close="isMobileMenuOpen = false"
        @change-lang="setLang"
      />
    </Transition>

    <Hero />
    <Features class="hero-overlap" />
    <Clients id="clients" />
    <AboutUs id="about" />
    <ImageBreather />
    <Consulting id="consulting" />
    <CEO id="ceo"/>
    <Academy id="academy" />
    <Footer id="contact" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap');

.page-layout { min-height: 100vh; width: 100%; margin: 0 auto; box-sizing: border-box; font-family: 'Geist', sans-serif; }

.hero-overlap { margin-top: -130px; position: relative; z-index: 10; }
@media (max-width: 1023px) { .hero-overlap { margin-top: 0; } }
</style>

<style>
html { scroll-behavior: smooth; }
body { top: 0 !important; }
.skiptranslate, .goog-te-banner-frame { display: none !important; }
.goog-tooltip, .goog-text-highlight { background: none !important; box-shadow: none !important; }

.drawer-enter-from, .drawer-leave-to { opacity: 0; }
.drawer-enter-from .drawer, .drawer-leave-to .drawer { transform: translateX(-100%); }
</style>