<script setup>
const timeline = [
  {
    year: '2016',
    title: 'Nautical Science',
    description: 'Training & Consulting was established, focused on developing and delivering training programs, training instructors, and supporting the accreditation of maritime training centers.'
  },
  {
    year: '2020',
    title: 'The company expanded into',
    description: 'Nautical Science Academy, launching a virtual training platform dedicated to Dynamic Positioning that has already trained more than 5.000 professionals.'
  },
  {
    year: '2026',
    title: 'DP GOVERNANCE, DP TRAINING & DP ASSURANCE',
    description: 'Today, we support shipowners in building their DP departments and establishing robust DP governance, integrating DP training, competence development, and DP Assurance under Company DP Authority expertise.'
  }
]
</script>

<template>
  <section class="about-section">
    <div class="about-container">
      
      <!-- Container da Imagem de Contexto (Navio) -->
      <div class="about-hero-image">
        <!-- Substitua o src abaixo pela imagem real do navio offshore -->
        <img src="/public/img-1.jpg" alt="Offshore Maritime Vessel" class="ship-img" />
        <div class="image-overlay"></div>
      </div>

      <!-- Topo da Seção: Tagline e Introdução -->
      <div class="about-grid-top">
        <div class="about-heading">
          <span class="section-badge">About Us</span>
          <h2 class="tagline">
            Knowledge.<br />
            Experience.<br />
            <span class="text-accent">Solutions that move the maritime industry forward.</span>
          </h2>
        </div>
        
        <div class="about-intro">
          <p class="intro-text">
            Founded in 2016 by Dynamic Positioning specialist and international speaker <strong>Louise Engel</strong>, 
            <span class="text-white">Nautical Science Academy</span> was created to deliver specialized knowledge, 
            high-level consulting, and practical solutions to the maritime and offshore industry.
          </p>
          <p class="intro-subtext">
            We are dedicated to elevating safety, efficiency, and operational excellence through world-class DP training and strategic governance.
          </p>
        </div>
      </div>

      <!-- Timeline da Empresa -->
      <div class="timeline-wrapper">
        <div class="timeline-grid">
          <div v-for="(item, index) in timeline" :key="item.year" class="timeline-item">
            <div class="timeline-marker"></div>
            <h3 class="timeline-year">{{ item.year }}</h3>
            <h4 class="timeline-title">{{ item.title }}</h4>
            <p class="timeline-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');

.about-section { --bg-color: #001836; --accent-color: #D09C0B; --text-main: #cbd5e1; --text-muted: #94a3b8; --border-color: #1e293b; background-color: var(--bg-color); color: var(--text-main); font-family: 'Inter', system-ui, sans-serif; position: relative; }
.about-section *, .about-section *::before, .about-section *::after { box-sizing: border-box; margin: 0; padding: 0; }
.about-container { max-width: 1216px; margin: 0 auto; padding: 4rem 72px; }

/* Imagem de Contexto */
.about-hero-image { width: 100%; height: 280px; position: relative; border-radius: 16px; overflow: hidden; margin-bottom: 4rem; border: 1px solid var(--border-color); }
@media (min-width: 768px) { .about-hero-image { height: 360px; } }
.ship-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.image-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 30%, var(--bg-color) 110%); opacity: 0.9; }

/* Grid do Topo (Tagline + Texto) */
.about-grid-top { display: grid; grid-template-columns: 1fr; gap: 2rem; margin-bottom: 3rem; }
@media (min-width: 900px) { .about-grid-top { grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: flex-start; } }

/* Títulos e Textos Reduzidos */
.section-badge { display: inline-block; color: var(--accent-color); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1rem; border: 1px solid var(--accent-color); padding: 4px 12px; border-radius: 999px; }
.tagline { font-size: 36px; font-weight: 700; line-height: 1.25; color: #ffffff; letter-spacing: -0.02em; }
@media (max-width: 768px) { .tagline { font-size: 28px; } }
.text-accent { color: var(--accent-color); }
.text-white { color: #ffffff; font-weight: 600; }
.about-intro { display: flex; flex-direction: column; gap: 1rem; border-left: 2px solid var(--border-color); padding-left: 1.25rem; margin-top: 0.5rem; }
.intro-text { font-size: 15px; line-height: 1.6; color: var(--text-main); font-weight: 300; }
.intro-subtext { font-size: 14px; line-height: 1.6; color: var(--text-muted); }

/* Timeline Section */
.timeline-wrapper { position: relative; padding-top: 1rem; }
.timeline-grid { display: grid; grid-template-columns: 1fr; gap: 2.5rem; position: relative; }
@media (min-width: 768px) { .timeline-grid { grid-template-columns: repeat(3, 1fr); gap: 2rem; } }

/* Timeline Item & Marker */
.timeline-item { position: relative; padding-top: 1.25rem; }
.timeline-item::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 1px; background: var(--border-color); z-index: 1; }
@media (max-width: 767px) { .timeline-item::before { width: 1px; height: 100%; top: 0; left: 0; } .timeline-item { padding-top: 0; padding-left: 1.5rem; } }

.timeline-marker { position: absolute; top: -4px; left: 0; width: 9px; height: 9px; background-color: var(--bg-color); border: 2px solid var(--accent-color); border-radius: 50%; z-index: 2; transition: all 0.3s ease; }
@media (max-width: 767px) { .timeline-marker { top: 0; left: -4px; } }
.timeline-item:hover .timeline-marker { background-color: var(--accent-color); box-shadow: 0 0 8px rgba(255, 170, 0, 0.6); }

/* Textos da Timeline Reduzidos */
.timeline-year { font-size: 22px; font-weight: 500; color: #ffffff; line-height: 1; margin-bottom: 0.5rem; }
.timeline-title { font-size: 15px; font-weight: 600; color: var(--accent-color); margin-bottom: 0.75rem; }
.timeline-desc { font-size: 12px; line-height: 1.5; color: var(--text-muted); font-weight: 300; }

/* Ajuste mobile de padding lateral */
@media (max-width: 768px) { .about-container { padding: 3rem 24px; } .about-hero-image, .about-grid-top {margin-bottom: 2rem;} .about-intro { padding: 0px; border: none; } }

.about-container { padding: 88px 72px; }
.about-hero-image { border: 0; border-radius: 8px; }
.section-badge { border: 0; padding: 0; color: #a7b0bb; font-weight: 400; letter-spacing: .05em; }
.tagline { font-size: clamp(26px, 3vw, 32px); }
.timeline-desc { font-size: 14px; line-height: 1.6; }
.timeline-item:hover .timeline-marker { box-shadow: 0 0 8px rgba(208,156,11,.6); }

@media (max-width: 767px) { .about-container { padding: 56px 20px; } }

</style>