<script setup>
import { especialidades, foto } from '../config.js'
import { obras } from '../data/obras.js'

const emit = defineEmits(['filtrar'])

// cada rubro con sus obras reales; el enlace lleva al mapa filtrado por ese rubro
const rubros = especialidades.map((e) => ({
  ...e,
  cuenta: obras.filter((o) => o.sector === e.sector).length,
  img: e.imagen ? foto(e.imagen) : null,
}))
</script>

<template>
  <section id="especialidades" class="esp">
    <div class="contenedor">
      <div class="cabeza">
        <h2>Especialidades</h2>
        <p>Casi todas las obras se hacen junto a una operación que no puede parar: una planta recibiendo fruta, una estación vendiendo combustible.</p>
      </div>

      <ul class="rubros">
        <li v-for="r in rubros" :key="r.sector" class="rubro" :class="{ 'rubro--texto': !r.img }">
          <a href="#obras" class="rubro__enlace" @click="emit('filtrar', r.sector)">
            <div v-if="r.img" class="rubro__foto">
              <img :class="{ 'sin-pie': r.recortarPie }" :src="r.img.src" :srcset="r.img.srcset" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 420px" alt="" loading="lazy" />
            </div>
            <div class="rubro__texto">
              <h3>{{ r.titulo }}</h3>
              <p>{{ r.texto }}</p>
              <span class="rubro__cuenta"><span class="num">{{ r.cuenta }}</span> {{ r.cuenta === 1 ? 'obra' : 'obras' }} en el mapa</span>
            </div>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.esp { background: var(--fondo); padding-bottom: var(--e9); }
.rubros { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--e7) var(--e5); }
.rubro__enlace { display: flex; flex-direction: column; height: 100%; text-decoration: none; color: inherit; transition: transform .2s ease; }
.rubro__enlace:hover { transform: translateY(-2px); }
.rubro__foto { aspect-ratio: 4 / 3; overflow: hidden; background: var(--claro); }
.rubro__foto img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.rubro__enlace:hover .rubro__foto img { transform: scale(1.03); }
.rubro__foto img.sin-pie { transform-origin: 50% 0; transform: scale(1.3); }
.rubro__enlace:hover .rubro__foto img.sin-pie { transform: scale(1.33); }
.rubro__texto { display: flex; flex-direction: column; flex: 1; padding-top: var(--e4); }
.rubro h3 { font-size: 1.5rem; font-weight: 400; letter-spacing: -0.02em; }
.rubro p { margin-top: var(--e2); color: var(--gris); font-size: var(--t-dato); line-height: 1.55; max-width: 40ch; }
.rubro__cuenta {
  align-self: flex-start; margin-top: var(--e4); padding-top: var(--e2); font-size: var(--t-dato); font-weight: 500;
  color: var(--naranja-osc); border-bottom: 1px solid transparent; transition: border-color .2s;
}
.rubro__enlace:hover .rubro__cuenta { border-bottom-color: currentColor; }

/* rubro sin fotos: el nombre grande sobre la superficie, mismo alto que las demás */
.rubro--texto .rubro__enlace { background: var(--papel); padding: var(--e5); }
.rubro--texto .rubro__texto { padding-top: 0; justify-content: flex-end; }
.rubro--texto h3 { font-size: clamp(2rem, 1.4rem + 1.6vw, 2.75rem); letter-spacing: -0.03em; }

@media (max-width: 1100px) { .rubros { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .rubros { grid-template-columns: 1fr; gap: var(--e6); }
  .rubro--texto .rubro__enlace { min-height: 220px; }
}
@media (prefers-reduced-motion: reduce) {
  .rubro__enlace:hover, .rubro__enlace:hover .rubro__foto img { transform: none; }
}
</style>
