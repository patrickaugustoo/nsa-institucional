<script setup>
defineProps({
  videoSrc: {
    type: String,
    default: 'https://player.vimeo.com/video/1254027121'
  },
  posterSrc: {
    type: String,
    default: ''
  },
  isEmbed: {
    type: Boolean,
    default: true
  }
})
</script>

<template>
  <section class="ceo-section" id="ceo-vision">
    <div class="ceo-container">
      <div class="ceo-grid">

        <!-- COLUNA ESQUERDA: CONTEXTO + CITAÇÃO -->
        <div class="ceo-content">
          <div class="section-label">
            <span class="label-line"></span>
            <span class="label-text">Leadership &amp; Purpose</span>
          </div>

          <h2 class="ceo-title">
            Elevating DP culture through <br />
            <span class="text-accent">people and compliance.</span>
          </h2>

          <p class="ceo-context">
            In this excerpt from her presentation, the CEO of Nautical Science Academy shares how the company positions itself in the offshore market—placing human factors and strict regulatory governance at the core of safer maritime operations.
          </p>

          <blockquote class="ceo-quote-box">
            <svg class="quote-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p class="ceo-quote-text">
              “Our essence lies in the human element and in compliance (people and processes), as we believe this is the way to elevate the Dynamic Positioning (DP) culture and build a solid framework, with the goal of achieving zero DP-related incidents.”
            </p>
          </blockquote>

          <div class="ceo-author">
            <span class="author-bar"></span>
            <div class="author-info">
              <span class="author-role">Chief Executive Officer (CEO)</span>
              <span class="author-company">Nautical Science Academy</span>
            </div>
          </div>
        </div>

        <!-- COLUNA DIREITA: VÍDEO VERTICAL (9:16) -->
        <div class="ceo-video-column">
          <div class="video-frame-wrapper">
            <div class="video-container">
              <iframe
                v-if="isEmbed"
                :src="videoSrc"
                title="CEO Presentation Excerpt"
                frameborder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowfullscreen
              ></iframe>

              <video
                v-else
                :src="videoSrc"
                :poster="posterSrc || undefined"
                controls
                playsinline
                preload="metadata"
              ></video>
            </div>
            <div class="video-decorative-box"></div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

.ceo-section {
  --bg-navy: #001836;
  --card-navy: #00224C;
  --accent-gold: #D09C0B;
  --text-light: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.8);

  width: 100%;
  background-color: var(--bg-navy);
  color: var(--text-light);
  font-family: 'Geist', sans-serif;
  padding: 5.5rem 0;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
}

.ceo-section *,
.ceo-section *::before,
.ceo-section *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.ceo-container {
  max-width: 1216px;
  margin: 0 auto;
  padding: 0 72px;
}

.ceo-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: center;
}

@media (min-width: 900px) {
  .ceo-grid {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4.5rem;
  }
}

/* Coluna de Texto */
.ceo-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.section-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.label-line {
  width: 40px;
  height: 2px;
  background-color: var(--accent-gold);
}

.label-text {
  color: var(--accent-gold);
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.ceo-title {
  font-family: 'Geist', sans-serif;
  font-size: 36px;
  font-weight: 700;
  line-height: 1.2;
  color: #ffffff;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.text-accent {
  color: var(--accent-gold);
}

.ceo-context {
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 300;
  line-height: 1.65;
  color: var(--text-muted);
  margin-bottom: 2rem;
  max-width: 540px;
}

/* Bloco de Citação */
.ceo-quote-box {
  background-color: var(--card-navy);
  border-left: 4px solid var(--accent-gold);
  border-radius: 0 8px 8px 0;
  padding: 1.75rem 2rem;
  margin-bottom: 2rem;
  position: relative;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.25);
}

.quote-icon {
  color: var(--accent-gold);
  opacity: 0.35;
  width: 32px;
  height: 32px;
  margin-bottom: 0.75rem;
  display: block;
}

.ceo-quote-text {
  font-family: 'Geist', sans-serif;
  font-size: 19px;
  font-weight: 500;
  line-height: 1.55;
  color: #ffffff;
  font-style: italic;
}

/* Assinatura */
.ceo-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-bar {
  width: 28px;
  height: 3px;
  background-color: var(--accent-gold);
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-role {
  font-family: 'Geist', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.author-company {
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #a7b0bb;
}

/* Coluna do Vídeo Vertical */
.ceo-video-column {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.video-frame-wrapper {
  position: relative;
  width: 100%;
  max-width: 310px;
}

.video-decorative-box {
  position: absolute;
  bottom: -14px;
  right: -14px;
  width: 75%;
  height: 75%;
  background-color: var(--accent-gold);
  border-radius: 14px;
  opacity: 0.22;
  z-index: 1;
}

.video-container {
  position: relative;
  z-index: 2;
  width: 100%;
  aspect-ratio: 9 / 16;
  background-color: #000d1f;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 24px 40px -10px rgba(0, 0, 0, 0.5);
}

.video-container video,
.video-container iframe {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Responsividade Mobile */
@media (max-width: 768px) {
  .ceo-section {
    padding: 3.5rem 0;
  }

  .ceo-container {
    padding: 0 24px;
  }

  .ceo-title {
    font-size: 28px;
  }

  .ceo-quote-box {
    padding: 1.25rem 1.5rem;
  }

  .ceo-quote-text {
    font-size: 16px;
  }

  .video-frame-wrapper {
    max-width: 280px;
  }
}
</style>