<template>
  <!-- CONTAINER GERAL (100% de largura + 600px de altura) -->
  <section class="hero-wrapper">

    <!-- VÍDEO DE FUNDO (decorativo) -->
    <video
      class="hero-video"
      src="/videos/hero.mp4"
      autoplay
      muted
      loop
      playsinline
      aria-hidden="true"
    ></video>

    <!-- CONTAINER INTERNO (Max 1216px + 72px de Padding lateral) -->
    <div class="hero-inner">
      <div class="hero-col-left">
        <p class="hero-tag">MARITIME &amp; OFFSHORE</p>
        <h1 class="hero-title">MARITIME TRAINING AND GOVERNANCE</h1>
        <div class="hero-bar"></div>
        <p class="hero-description">
          Specialized in Dynamic Positioning (DP), DP Governance, and professional development for the offshore industry.
        </p>
        <a href="#academy" class="hero-btn">&rarr; SEE COURSES</a>
      </div>
    </div>
  </section>
  <div class="range"></div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

.hero-wrapper { position: relative; overflow: hidden; width: 100%; height: 720px; background-color: #001836; display: flex; align-items: center; box-sizing: border-box; }

/* Vídeo em toda a largura, invertido na horizontal */
.hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; transform: scaleX(-1); }
/* Camada azul: 80% de opacidade atrás do texto, caindo até 30% na direita */
.hero-wrapper::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, rgba(0, 24, 54, 0.85) 40%, rgba(0, 24, 54, 0.45)); }

.hero-inner { position: relative; z-index: 1; max-width: 1216px; width: 100%; height: 100%; margin: 0 auto; padding: 0 72px; display: flex; align-items: center; box-sizing: border-box; }
.hero-col-left { width: 50%; padding-bottom: 30px; display: flex; flex-direction: column; align-items: flex-start; }
.hero-tag { margin: 0 0 22px 0; font-size: 12px; color: #a7b0bb; text-transform: uppercase; letter-spacing: 0.05em; font-family: 'Geist', sans-serif; }
.hero-title { max-width: 420px; font-size: 38px; font-weight: 700; color: #ffffff; line-height: 1.2; margin: 0 0 30px 0; font-family: 'Geist', sans-serif; }
.hero-bar { width: 448px; max-width: 100%; height: 5px; background-color: #D09C0B; margin-bottom: 32px; }
.hero-description { font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 300; line-height: 1.5; color: rgba(255, 255, 255, 0.8); margin: 0 0 32px 0; max-width: 448px; }
.hero-btn { width: 210px; height: 42px; background-color: #D09C0B; color: #000000; font-weight: 600; font-size: 14px; text-transform: uppercase; text-decoration: none; display: flex; align-items: center; justify-content: center; border-radius: 4px; font-family: 'Geist', sans-serif; }
.range { width: 100%; height: 38px; background-color: #D09C0B; }

@media (max-width: 1023px) {
  .hero-wrapper { height: auto; flex-direction: column; padding-bottom: 32px; }
  /* No mobile o vídeo vai para cima e a camada vira vertical */
  .hero-video { position: static; width: 100%; height: 280px; }
  .hero-wrapper::after { bottom: auto; height: 280px; background: linear-gradient(to bottom, rgba(0, 24, 54, 0.3) 40%, #001836); }
  .hero-col-left { width: 100%; padding: 0 20px 24px 20px; margin-top: -50px; }
  .hero-inner { padding: 0; }
  .hero-title { font-size: 26px; margin-bottom: 20px; font-weight: 600; }
  .hero-bar { width: 100%; margin-bottom: 24px; }
  .hero-tag { margin-bottom: 16px; }
  .hero-description { margin-bottom: 24px; }
}
</style>