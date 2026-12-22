<script setup>
const academyHighlights = [
  { title: 'Virtual Training Solutions', desc: 'State-of-the-art simulation and remote modules.' },
  { title: 'DP Professional Development', desc: 'Aligned with global industry requirements.' },
  { title: 'Petrobras Standards Focus', desc: 'Tailored to local market demands and compliance.' }
]
</script>

<template>
  <section class="academy-section" id="academy">
    <div class="academy-container">
      
      <!-- Cabeçalho Centralizado da Seção -->
      <div class="academy-header">
        <div class="section-label">
          <span class="label-line"></span>
          <span class="label-text">Nautical Science Academy</span>
          <span class="label-line"></span>
        </div>
        <h2 class="title">
          Professional education built for <br />
          <span class="text-accent">the offshore maritime future.</span>
        </h2>
        <p class="subtitle">
          Empowering maritime professionals through specialized virtual training solutions, advanced Dynamic Positioning courses, and continuous career development.
        </p>
      </div>

      <!-- Grid Principal: Imagem Destacada + Cards de Informação -->
      <div class="academy-grid">
        
        <!-- Coluna da Esquerda: Composição Visual com Imagem -->
        <div class="academy-visual">
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Academy Students Learning" class="academy-img" />
          <div class="accent-badge-floating">
            <span class="badge-number">100%</span>
            <span class="badge-text">Online & Flexible</span>
          </div>
        </div>

        <!-- Coluna da Direita: Os Pilares da Academia em Cards Modernos -->
        <div class="academy-content">
          <div class="highlights-stack">
            <div v-for="(item, index) in academyHighlights" :key="index" class="highlight-card">
              <div class="card-icon-box">
                <svg class="card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div class="card-texts">
                <h3 class="card-title">{{ item.title }}</h3>
                <p class="card-desc">{{ item.desc }}</p>
              </div>
            </div>
          </div>

          <div class="cta-wrapper">
            <a href="https://v2.nauticalscience.com.br" target="_blank" rel="noopener noreferrer" class="cta-button">
              Explore Academy Courses
              <svg class="cta-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

.academy-section { --bg-color: #ffffff; --brand-dark: #001836; --accent-color: #D09C0B; --text-main: #334155; --text-muted: #64748b; --card-bg: #f8fafc; --border-color: #e2e8f0; background-color: var(--bg-color); color: var(--text-main); font-family: 'Inter', system-ui, sans-serif; padding: 6rem 0; overflow: hidden; }
.academy-section *, .academy-section *::before, .academy-section *::after { box-sizing: border-box; margin: 0; padding: 0; }
.academy-container { max-width: 1216px; margin: 0 auto; padding: 0 72px; }

/* Cabeçalho Centralizado */
.academy-header { text-align: center; max-width: 750px; margin: 0 auto 4rem auto; }
.section-label { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 1rem; }
.label-line { width: 30px; height: 2px; background-color: var(--accent-color); }
.label-text { color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; }

.title { font-size: 36px; font-weight: 700; line-height: 1.25; color: var(--brand-dark); letter-spacing: -0.02em; margin-bottom: 1rem; }
@media (max-width: 768px) { .title { font-size: 22px; } }
.text-accent { color: var(--accent-color); }

.subtitle { font-size: 15px; line-height: 1.6; color: var(--text-muted); font-weight: 300; }

/* Grid Principal (Imagem esquerda / Conteúdo direita) */
.academy-grid { display: grid; grid-template-columns: 1fr; gap: 3.5rem; align-items: center; }
@media (min-width: 992px) { .academy-grid { grid-template-columns: 1.1fr 1fr; gap: 4.5rem; } }

/* Área Visual */
.academy-visual { position: relative; width: 100%; height: 420px; }
@media (min-width: 992px) { .academy-visual { height: 480px; } }
.academy-img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08); }

.accent-badge-floating { position: absolute; bottom: 24px; left: 24px; background-color: var(--brand-dark); color: #ffffff; padding: 1rem 1.5rem; border-radius: 8px; display: flex; flex-direction: column; box-shadow: 0 10px 20px rgba(0, 24, 54, 0.2); border-left: 4px solid var(--accent-color); }
.badge-number { font-size: 20px; font-weight: 700; color: var(--accent-color); line-height: 1; margin-bottom: 4px; }
.badge-text { font-size: 12px; font-weight: 500; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.05em; }

/* Pilares / Cards */
.highlights-stack { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
.highlight-card { display: flex; align-items: flex-start; gap: 1.25rem; background-color: var(--card-bg); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: 10px; transition: transform 0.2s ease, border-color 0.2s ease; }
.highlight-card:hover { transform: translateY(-2px); border-color: var(--accent-color); }

.card-icon-box { width: 40px; height: 40px; background-color: rgba(255, 170, 0, 0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.card-icon { width: 20px; height: 20px; color: var(--accent-color); }

.card-texts { display: flex; flex-direction: column; gap: 4px; }
.card-title { font-size: 15px; font-weight: 600; color: var(--brand-dark); }
.card-desc { font-size: 13px; font-weight: 300; color: var(--text-muted); line-height: 1.5; }

/* Botão CTA com ícone de seta */
.cta-wrapper { display: flex; }
.cta-button { display: inline-flex; align-items: center; gap: 0.75rem; background-color: var(--brand-dark); color: #ffffff; font-size: 14px; font-weight: 600; padding: 0.85rem 1.75rem; border-radius: 6px; text-decoration: none; transition: background-color 0.2s ease, transform 0.1s ease; }
.cta-button:hover { background-color: #062345; transform: translateY(-1px); }
.cta-arrow { width: 16px; height: 16px; transition: transform 0.2s ease; }
.cta-button:hover .cta-arrow { transform: translateX(4px); }

/* Ajuste mobile de padding lateral */
@media (max-width: 768px) { .academy-container { padding: 0 24px; } .academy-section { padding: 4rem 0; } }
</style>