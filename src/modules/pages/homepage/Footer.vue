<script setup>
import { computed } from 'vue'

const props = defineProps({
  brandDescription: {
    type: String,
    default: 'Specialized in Dynamic Positioning (DP), DP Governance, and professional development for the offshore industry.'
  },
  navLinks: {
    type: Array,
    default: () => [
      { text: 'Home', href: '#home' },
      { text: 'About Us', href: '#about' },
      { text: 'Academy', href: '#academy' },
      { text: 'Consulting', href: '#consulting' },
      { text: 'Contact Us', href: 'https://wa.me/5521983188909?text=Hello,%20I%20would%20like%20to%20get%20in%20touch' }
    ]
  },
  supportLinks: {
    type: Array,
    default: () => [
      { text: 'Get in Touch', href: 'https://wa.me/5521983188909?text=Hello,%20I%20need%20support' },
      { text: 'Certificates', href: '#certificates' },
      { text: 'Contact Us', href: 'https://wa.me/5521983188909?text=Hello,%20I%20have%20a%20question' }
    ]
  },
  contactEmail: {
    type: String,
    default: 'contact@nauticalscience.com.br'
  },
  contactPhone: {
    type: String,
    default: '+55 (21) 98318-8909'
  }
})

const currentYear = computed(() => new Date().getFullYear())
const isExternal = (url) => /^https?:\/\//i.test(url)
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-grid">
        
        <div class="footer-brand">
          <img src="/logo-nsa-completa-branca.png" alt="Logo" class="logo-img" />
          <p class="brand-description">{{ brandDescription }}</p>
        </div>

        <div class="footer-column">
          <h3 class="column-title">Navigation</h3>
          <ul class="link-list">
            <li v-for="link in navLinks" :key="link.text">
              <a 
                :href="link.href" 
                class="footer-link"
                :target="isExternal(link.href) ? '_blank' : '_self'"
                :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
              >
                {{ link.text }}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-column">
          <h3 class="column-title">Support</h3>
          <ul class="link-list">
            <li v-for="link in supportLinks" :key="link.text">
              <a 
                :href="link.href" 
                class="footer-link"
                :target="isExternal(link.href) ? '_blank' : '_self'"
                :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
              >
                {{ link.text }}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-column footer-contact">
          <h3 class="column-title">Contact</h3>
          <ul class="contact-list">
            <li class="contact-item">
              <svg class="contact-icon" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <a :href="`mailto:${contactEmail}`" class="footer-link">{{ contactEmail }}</a>
            </li>
            <li class="contact-item">
              <svg class="contact-icon" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.826-1.47-5.112-3.756-6.582-6.582l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <span>{{ contactPhone }}</span>
            </li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        <p class="copyright">&copy; {{ currentYear }} All rights reserved.</p>
        <div class="legal-links">

          <a href="#home">To Top.</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.footer { --bg-color: #001836; --accent-color: #D09C0B; --text-main: #cbd5e1; --text-muted: #94a3b8; --text-subtle: #64748b; --border-color: #1e293b; background-color: var(--bg-color); color: var(--text-main); font-family: 'Inter', system-ui, -apple-system, sans-serif; border-top: 1px solid var(--border-color); box-sizing: border-box; }
.footer *, .footer *::before, .footer *::after { box-sizing: border-box; margin: 0; padding: 0; }
.footer-container { max-width: 1280px; margin: 0 auto; padding: 3.5rem 1.5rem; }
.footer-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.5rem 1.5rem; margin-bottom: 3.5rem; }
.footer-brand, .footer-contact { grid-column: 1 / -1; }
.logo { display: flex; align-items: center; justify-content: center; text-decoration: none; }
.logo-img { display: block; width: 220px; height: auto; max-height: 48px; object-fit: contain; }
@media (min-width: 900px) { .footer-grid { grid-template-columns: 2.2fr 1fr 1fr 1fr; gap: 2rem; } .footer-brand, .footer-contact { grid-column: auto; } }
.footer-brand { display: flex; flex-direction: column; gap: 1.25rem; }
@media (min-width: 900px) { .footer-brand { padding-right: 4.5rem; } }
.brand-description { font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 400; line-height: 1.5; color: var(--text-muted); }
.column-title { color: var(--accent-color); font-size: 14px; font-weight: 400; letter-spacing: 0.05em; margin-top: 8px; margin-bottom: 16px; }
.link-list, .contact-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.contact-list { gap: 0.85rem; }
.footer-link { color: var(--text-main); font-size: 12px; font-weight: 300; text-decoration: none; transition: color 0.2s ease; }
.footer-link:hover { color: #ffffff; }
.contact-item { display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; }
.contact-icon { width: 1.25rem; height: 1.25rem; color: var(--accent-color); flex-shrink: 0; }
.footer-bottom { border-top: 1px solid var(--border-color); padding-top: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 1rem; font-size: 0.75rem; color: var(--text-subtle); }
@media (min-width: 768px) { .footer-bottom { flex-direction: row; } }
.legal-links { display: flex; gap: 1.5rem; }
.legal-links a { color: white; }

</style>