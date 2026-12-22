<script setup>
const consultingFeatures = [
  'DP Governance & Compliance',
  'Risk Management & Assessments',
  'Operational Performance Audits',
  'Customized Strategic Planning'
]
</script>

<template>
  <section class="consulting-section" id="consulting">
    <div class="consulting-container">
      
      <div class="consulting-grid">
        
        <!-- Coluna de Texto com espaçamentos otimizados e listagem em Grid -->
        <div class="consulting-content">
          
          <div class="section-header">
            <div class="section-label">
              <span class="label-line"></span>
              <span class="label-text">Consulting Services</span>
            </div>
            <h2 class="title">
              Strategic guidance for <br />
              <span class="text-accent">operational excellence.</span>
            </h2>
          </div>
          
          <div class="section-body">
            <p class="description">
              Our expert consulting services are designed to help you navigate complex maritime regulations, optimize Dynamic Positioning operations, and ensure maximum safety and efficiency across your offshore projects.
            </p>
            <p class="description-sub">
              We partner with your team to deliver tailored solutions that meet international standards and Petrobras requirements, driving your business forward.
            </p>
          </div>

          <!-- Lista agora em grid de 2 colunas para economizar altura -->
          <ul class="feature-grid">
            <li v-for="(feature, index) in consultingFeatures" :key="index" class="feature-item">
              <svg class="bullet-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
              </svg>
              <span>{{ feature }}</span>
            </li>
          </ul>

          <a href="#contact" class="cta-button">
            Talk to an Expert
          </a>
        </div>

        <!-- Coluna de Imagem (Padrão Original Retornado) -->
        <div class="consulting-image-wrapper">
          <img src="/public/img-5.jpg" alt="Consulting Experts" class="main-img" />
          <div class="decorative-box"></div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

.consulting-section { --bg-color: #ffffff; --brand-dark: #001836; --accent-color: #D09C0B; --text-main: #334155; --text-muted: #64748b; --border-color: #e2e8f0; background-color: var(--bg-color); color: var(--text-main); font-family: 'Inter', system-ui, sans-serif; position: relative; overflow: hidden; padding: 5rem 0; }
.consulting-section *, .consulting-section *::before, .consulting-section *::after { box-sizing: border-box; margin: 0; padding: 0; }
.consulting-container { max-width: 1216px; margin: 0 auto; padding: 56px 72px; }

/* Grid Principal */
.consulting-grid { display: grid; grid-template-columns: 1fr; gap: 4rem; align-items: center; }
@media (min-width: 900px) { .consulting-grid { grid-template-columns: 1fr 1fr; gap: 4.5rem; } }

/* Ajustes da Coluna de Texto para ficar mais compacta */
.consulting-content { display: flex; flex-direction: column; }
.section-header { margin-bottom: 1.25rem; }
.section-body { margin-bottom: 2rem; }

/* Label / Subtítulo com linha */
.section-label { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
.label-line { width: 40px; height: 2px; background-color: var(--accent-color); }
.label-text { color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; }

/* Título 36px */
.title { font-size: 36px; font-weight: 700; line-height: 1.2; color: var(--brand-dark); letter-spacing: -0.02em; }
@media (max-width: 768px) { .title { font-size: 28px; } }
.text-accent { color: var(--accent-color); }

/* Parágrafos agrupados */
.description { font-size: 15px; line-height: 1.6; color: var(--text-main); font-weight: 400; margin-bottom: 0.75rem; }
.description-sub { font-size: 14px; line-height: 1.6; color: var(--text-muted); font-weight: 300; }

/* Grid para as Features (2 colunas) - Encurta a altura do bloco */
.feature-grid { list-style: none; display: grid; grid-template-columns: 1fr; gap: 1rem; margin-bottom: 2.25rem; }
@media (min-width: 600px) { .feature-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem 1.5rem; } }
.feature-item { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 14px; font-weight: 500; color: var(--brand-dark); line-height: 1.4; }
.bullet-icon { width: 1.1rem; height: 1.1rem; color: var(--accent-color); flex-shrink: 0; margin-top: 0.15rem; }

/* Botão CTA */
.cta-button { align-self: flex-start; display: inline-flex; align-items: center; justify-content: center; background-color: var(--brand-dark); color: #ffffff; font-size: 14px; font-weight: 600; padding: 0.8rem 1.75rem; border-radius: 6px; text-decoration: none; transition: background-color 0.2s ease, transform 0.1s ease; }
.cta-button:hover { background-color: #062345; transform: translateY(-1px); }

/* Área da Imagem (Padrão Anterior) */
.consulting-image-wrapper { position: relative; width: 100%; height: 380px; border-radius: 12px; }
@media (min-width: 900px) { .consulting-image-wrapper { height: 460px; } }
.main-img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; position: relative; z-index: 2; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
.decorative-box { position: absolute; bottom: -1.5rem; right: -1.5rem; width: 60%; height: 60%; background-color: var(--accent-color); border-radius: 12px; z-index: 1; opacity: 0.15; }
@media (max-width: 768px) { .decorative-box { bottom: -1rem; right: -1rem; } }

/* Ajuste mobile de padding lateral */
@media (max-width: 768px) { .consulting-container { padding: 0 24px; } .consulting-section { padding: 3rem 0; } }
</style>