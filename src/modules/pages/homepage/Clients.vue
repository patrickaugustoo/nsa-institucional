<script setup>
import { ref } from 'vue'

// Lista de clientes da Faixa 1
const clientRow1 = ref([
  { id: 1, name: '', logo: '/logo-1.jpg' },
  { id: 2, name: '', logo: '/logo-2.jpg' },
  { id: 3, name: '', logo: '/logo-3.jpg' },
  { id: 4, name: '', logo: '/logo-4.jpg' },
  { id: 5, name: '', logo: '/logo-5.jpg' },
  { id: 6, name: '', logo: '/logo-6.jpg' },
  { id: 7, name: '', logo: '/logo-7.jpg' },
])

const clientRow2 = ref([
  { id: 1, name: '', logo: '/logo-1.jpg' },
  { id: 2, name: '', logo: '/logo-2.jpg' },
  { id: 3, name: '', logo: '/logo-3.jpg' },
  { id: 4, name: '', logo: '/logo-4.jpg' },
  { id: 5, name: '', logo: '/logo-5.jpg' },
  { id: 6, name: '', logo: '/logo-6.jpg' },
  { id: 7, name: '', logo: '/logo-7.jpg' },
])

</script>

<template>
  <section class="clients-section">
    <!-- Cabeçalho -->
    <div class="clients-header">
      <h2 class="clients-title">SOME OF OUR CLIENTS</h2>
      <p class="clients-subtitle">
        Strategic partners and leading companies that define our solutions.
      </p>
    </div>

    <!-- Container dos Carrosséis -->
    <div class="marquee-container">
      
      <!-- FAIXA 1: Sentido para a Esquerda -->
      <div class="marquee-row">
        <div class="marquee-track track-left">
          <div 
            v-for="(client, index) in [...clientRow1, ...clientRow1, ...clientRow1, ...clientRow1]" 
            :key="`row1-${index}`" 
            class="logo-card"
          >
            <img v-if="client.logo" :src="client.logo" :alt="client.name" class="logo-image" />
            <span v-else class="logo-text">{{ client.name }}</span>
          </div>
        </div>
      </div>

      <!-- FAIXA 2: Sentido para a Direita -->
      <div class="marquee-row">
        <div class="marquee-track track-right">
          <div 
            v-for="(client, index) in [...clientRow2, ...clientRow2, ...clientRow2, ...clientRow2]" 
            :key="`row2-${index}`" 
            class="logo-card"
          >
            <img v-if="client.logo" :src="client.logo" :alt="client.name" class="logo-image" />
            <span v-else class="logo-text">{{ client.name }}</span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@700&family=Inter:wght@400;500&display=swap');
.clients-section{width:100%;max-width:1216px;margin:0 auto;min-height:580px;background-color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:100px 0;box-sizing:border-box;overflow:hidden}
.clients-header{ display: flex; flex-direction: column; align-items: center; text-align:center;margin-bottom:48px;padding:0 20px}
.clients-title{font-family:'Geist',sans-serif;font-size:24px;font-weight:700;color:rgba(17,54,105,.3);text-transform:uppercase;letter-spacing:.05em;margin:0 0 10px 0}
.clients-subtitle{font-family:'Inter',sans-serif;font-size:14px;font-weight:400;color:#64748b;margin:0;max-width:520px;line-height:1.5}
.marquee-container{position:relative;width:100%;display:flex;flex-direction:column;gap:24px;overflow:hidden}
.marquee-container::after,.marquee-container::before{content:'';position:absolute;top:0;bottom:0;width:180px;z-index:2;pointer-events:none}
.marquee-container::before{left:0;background:linear-gradient(to right,#fff 0%,rgba(255,255,255,0) 100%)}
.marquee-container::after{right:0;background:linear-gradient(to left,#fff 0%,rgba(255,255,255,0) 100%)}
.marquee-row{display:flex;width:100%;overflow:hidden;user-select:none}
.marquee-track{display:flex;align-items:center;gap:16px;width:max-content;will-change:transform}
.track-left{animation:scrollLeft 55s linear infinite}
.track-right{animation:scrollRight 55s linear infinite}
.marquee-row:hover .marquee-track{animation-play-state:paused}
@keyframes scrollLeft{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes scrollRight{0%{transform:translateX(-50%)}100%{transform:translateX(0)}}

/* Aumentado o tamanho do card para dar mais destaque às logos */
.logo-card{width:280px;height:160px;flex-shrink:0;display:flex;justify-content:center;align-items:center;padding:12px;box-sizing:border-box;transition:transform .3s ease}
.logo-card:hover{transform:translateY(-4px)}
.logo-text{font-family:'Inter',sans-serif;font-size:12px;font-weight:600;color:#334155;text-align:center;letter-spacing:.02em}
.logo-image{max-width:100%;max-height:100%;object-fit:contain}



@media (max-width:768px){
  .clients-section{min-height:480px;padding:60px 0}
  .marquee-container { gap: 0px; }
  .marquee-track{ gap: 0px; }
  .marquee-container::after,.marquee-container::before{width:80px}
  .logo-card{width:250px;height:185px; padding: 0px;}
  .track-left,.track-right{animation-duration:50s} 
  .clients-subtitle{ width: 80%; text-align: center; }
}

.clients-section { max-width: none; min-height: 0; padding: 88px 0; }
.clients-title { font-size: 28px; color: #001836; }
.logo-card { width: 220px; height: 120px; }

@media (max-width: 767px) { .clients-section { padding: 56px 0; } .clients-title { font-size: 22px; } }
</style>