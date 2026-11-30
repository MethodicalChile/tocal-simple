<script setup>
import { conBase, empresa } from '../config.js'
const anio = new Date().getFullYear()
</script>

<template>
  <footer class="pie">
    <div class="contenedor pie__fila">
      <img class="pie__logo" :src="conBase('/images/logo-tocal-blanco-recorte.png')" alt="Constructora Tocal" width="130" height="197" loading="lazy" />
      <dl v-for="o in empresa.oficinas" :key="o.ciudad" class="pie__dato">
        <dt>{{ o.titulo }}</dt><dd>{{ o.direccion }}</dd>
      </dl>
      <dl class="pie__dato">
        <dt>Correo</dt><dd><a :href="`mailto:${empresa.correo}`">{{ empresa.correo }}</a></dd>
      </dl>
    </div>
    <p class="contenedor pie__legal">© {{ anio }} {{ empresa.razonSocial }}</p>
  </footer>
</template>

<style scoped>
.pie { background: #1a1b1d; color: rgba(255, 255, 255, .75); font-size: var(--t-dato); padding-block: var(--e8) var(--e6); }
.pie__fila { display: grid; grid-template-columns: 120px repeat(3, minmax(0, 1fr)); gap: var(--e6); align-items: start; }
.pie__logo { width: auto; height: 64px; }
.pie__dato { line-height: 1.5; }
.pie__dato dt { color: rgba(255, 255, 255, .55); }
.pie__dato dd { margin-top: 2px; color: #fff; }
.pie__dato a { display: inline-flex; align-items: center; min-height: 44px; margin-top: -10px; text-decoration: none; }
.pie__dato a:hover { color: var(--naranja); }
.pie__legal { margin-top: var(--e7); padding-top: var(--e4); border-top: 1px solid rgba(255, 255, 255, .15); font-size: var(--t-chico); color: rgba(255, 255, 255, .5); }

@media (max-width: 900px) {
  .pie__fila { grid-template-columns: 1fr 1fr; }
  .pie__logo { grid-column: 1 / -1; }
}
@media (max-width: 520px) {
  .pie__fila { grid-template-columns: 1fr; }
}
</style>
