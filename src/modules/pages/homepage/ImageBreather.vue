<template>
  <section class="image-breather">
    <!-- Substitua a URL pela imagem do navio desejada -->
    <div class="breather-bg"></div>
    <div class="breather-overlay"></div>
  </section>
</template>

<style scoped>
.image-breather { position: relative; width: 100%; min-height: 220px; overflow: hidden; display: flex; background-color: rgb(244, 244, 244); }
@media (max-width: 768px) { .image-breather { height: 250px; } }
.breather-bg { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: url('/public/img-2.webp'); background-size: cover; background-repeat: repeat-x; background-position: center; background-attachment: fixed; z-index: 1; }
/* Fallback para iOS que às vezes falha no background-attachment: fixed */
@supports (-webkit-touch-callout: none) { .breather-bg { background-attachment: scroll; } }
.breather-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0, 24, 54, 0.2), rgba(0, 24, 54, 0.6)); z-index: 2; }
</style>