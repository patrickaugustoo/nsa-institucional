<script setup>
import { watch, onUnmounted } from 'vue'

const props = defineProps({
  menuItems: { type: Array, required: true },
  currentLang: { type: String, default: 'pt' },
  open: Boolean
})

const emit = defineEmits(['close', 'change-lang'])

// Bloqueia e desbloqueia o scroll de forma segura
watch(() => props.open, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.width = '100%'
  } else {
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.width = ''
  }
}, { immediate: true })

// Garante que o body volte ao normal se o componente for desmontado abruptamente
onUnmounted(() => {
  document.body.style.overflow = ''
  document.body.style.position = ''
  document.body.style.width = ''
})
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
      <div class="drawer">

        <!-- Header -->
        <div class="drawer-header">
          <img src="/logo-nsa-completa-branca.png" alt="Nautical Science Academy" class="logo" />

          <button class="icon-btn" aria-label="Fechar menu" @click="emit('close')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Links Principais Dinâmicos -->
        <nav class="drawer-nav">
          <template v-for="item in menuItems" :key="item.label">
            <a
              v-if="item.isExternal || item.href"
              :href="item.href"
              :target="item.target || '_self'"
              rel="noopener noreferrer"
              class="drawer-link"
              @click="emit('close')"
            >
              {{ item.label }}
            </a>

            <component
              :is="item.to ? 'RouterLink' : 'a'"
              v-else
              :to="item.to"
              :href="item.to ? undefined : item.url"
              class="drawer-link"
              @click="emit('close')"
            >
              {{ item.label }}
            </component>
          </template>
        </nav>

        <!-- Footer com Seletor de Idioma -->
        <div class="drawer-footer">
          <div class="container-right">
            <button 
              @click="$emit('change-lang', 'pt')" 
              class="flag-btn" 
              :class="{ active: currentLang === 'pt' }"
              title="Português"
            >
              <img src="/flag-br.png" alt="Brasil" class="flag-img" />
            </button>

            <button 
              @click="$emit('change-lang', 'en')" 
              class="flag-btn" 
              :class="{ active: currentLang === 'en' }"
              title="English"
            >
              <img src="/flag-eua.png" alt="USA" class="flag-img" />
            </button>
          </div>
        </div>

      </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 1300;
  display: flex;
}

.drawer {
  width: 300px;
  max-width: 85vw;
  height: 100vh;
  background: #001836;
  display: flex;
  flex-direction: column;
  padding: 24px 20px;
  box-shadow: 8px 0 32px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  margin-bottom: 32px;
}

.logo { max-height: 42px; width: auto; object-fit: contain; }

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.7);
  padding: 6px;
  display: flex;
  align-items: center;
  border-radius: 8px;
  transition: background 0.15s, color 0.15s;
}
.icon-btn:hover { background: rgba(255, 255, 255, 0.1); color: #ffffff; }

.drawer-nav { display: flex; flex-direction: column; gap: 6px; flex: 1; }

.drawer-link {
  font-size: 16px;
  font-weight: 400 !important;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  padding: 12px;
  border-radius: 8px;
  transition: color 0.15s, background 0.15s;
  letter-spacing: -0.01em;
}
.drawer-link:hover, .drawer-link.is-active { background: rgba(255, 255, 255, 0.08); color: #ffffff; }

.drawer-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: env(safe-area-inset-bottom);
}

.container-right { display: flex; width: 100%; gap: 12px; flex-shrink: 0; justify-content: flex-end; align-items: center; }
.flag-btn { display: flex; align-items: center; justify-content: center; background: transparent; border: none; padding: 0; cursor: pointer; opacity: 0.6; transition: opacity 0.2s ease, transform 0.2s ease; }
.flag-btn:hover, .flag-btn.active { opacity: 1; transform: scale(1.08); }
.flag-img { width: 28px; height: auto; display: block; border-radius: 2px; }

/* Animação simétrica de entrada e saída */
.overlay, .drawer { transition: opacity 0.3s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
</style>