<script setup>
  defineProps({
    menuItems: { type: Array, required: true },
    currentLang: { type: String, default: 'en' }
  })

  defineEmits(['toggle-menu', 'change-lang'])
</script>

<template>
  <!-- CONTAINER GERAL (100% de largura + Fundo + Fonte Geist) -->
  <header class="header-wrapper">
    
    <!-- CONTAINER INTERNO (Limitado a 1216px + 72px de Padding lateral) -->
    <div class="header-inner">
      
      <!-- Botão Hambúrguer (Gatilho para emitir evento no Mobile) -->
      <button 
        @click="$emit('toggle-menu')" 
        class="hamburger-btn" 
        aria-label="Abrir Menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <!-- CONTAINER 1: Logo -->
      <div class="container-left">
        <a href="#home" class="logo">
          <img src="/logo-nsa-completa-branca.png" alt="Logo" class="logo-img" />
        </a>
      </div>

      <!-- CONTAINER 2: Menu Central -->
      <nav class="container-center">
        <ul class="nav-list">
          <li v-for="item in menuItems" :key="item.label">
            <a :href="item.href" class="nav-link">{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <!-- CONTAINER 3: Bandeiras de Tradução -->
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
  </header>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap');

.header-wrapper { width: 100%; height: 70px; background-color: #001836; color: #ffffff; font-family: 'Geist', sans-serif; box-sizing: border-box;  }
.header-wrapper { border-bottom: 1px solid rgba(255,255,255,.1); }
.header-inner { max-width: 1216px; height: 100%; margin: 0 auto; padding: 0 72px; display: flex; align-items: center; justify-content: space-between; position: relative; box-sizing: border-box; }

.hamburger-btn { display: flex; align-items: center; justify-content: center; background: transparent; border: none; color: #ffffff; cursor: pointer; padding: 4px; z-index: 2; }

.container-left { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; height: 100%; }
.logo { display: flex; align-items: center; justify-content: center; text-decoration: none; }
.logo-img { display: block; width: 180px; height: auto; max-height: 48px; object-fit: contain; }

.container-center { display: none; flex: 1; justify-content: center; align-items: center; }
.nav-list { display: flex; align-items: center; gap: 32px; list-style: none; margin: 0; padding: 0; }
.nav-link { color: #a7b0bb; text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.2s ease; font-family: 'Geist', sans-serif; }
.nav-link:hover { color: #ffffff; }

.nav-link { padding: 6px 0; border-bottom: 2px solid transparent; }
.nav-link:hover { border-color: #D09C0B; }


.container-right { display: flex; width: 208px; gap: 12px; flex-shrink: 0; justify-content: flex-end; align-items: center; height: 100%; }
.flag-btn { display: flex; align-items: center; justify-content: center; background: transparent; border: none; padding: 0; cursor: pointer; opacity: 0.6; transition: opacity 0.2s ease, transform 0.2s ease; }
.flag-btn:hover, .flag-btn.active { opacity: 1; transform: scale(1.08); }
.flag-img { width: 28px; height: auto; display: block; border-radius: 2px; }

@media (max-width: 767px) { .header-inner { padding: 0 20px; } .container-right { display: none; } }

@media (min-width: 768px) {
  .hamburger-btn { display: none; }
  .container-left { position: static; transform: none; width: 208px; flex-shrink: 0; justify-content: flex-start; }
  .container-center { display: flex; }
  .container-right { display: flex; }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .header-inner { padding: 0 24px; }
  .container-left, .container-right { width: auto; }
  .nav-list { gap: 20px; }
}
</style>