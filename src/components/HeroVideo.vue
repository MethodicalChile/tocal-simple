<script setup>
import { computed, onMounted, ref } from 'vue'
import { conBase } from '../config.js'
import { obras } from '../data/obras.js'
import { tramos } from '../data/montaje.js'

const emit = defineEmits(['ver-obra'])

const video = ref(null)
const listo = ref(false)
const pausado = ref(false)
const tiempo = ref(0)

const porId = Object.fromEntries(obras.map((o) => [o.id, o]))
const tomas = tramos.map((t) => ({ ...t, datos: porId[t.obra] }))
const actual = computed(() => {
  let i = 0
  for (let k = 0; k < tomas.length; k++) if (tiempo.value >= tomas[k].desde) i = k
  return i
})
const obra = computed(() => tomas[actual.value].datos)

onMounted(() => {
  const v = video.value
  if (!v) return
  // con movimiento reducido el montaje no parte solo: queda el primer cuadro y la ficha de Tucapel
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pausado.value = true
    return
  }
  v.play().catch(() => { pausado.value = true })
})

function alternar() {
  const v = video.value
  if (v.paused) { v.play(); pausado.value = false } else { v.pause(); pausado.value = true }
}
</script>

<template>
  <section id="inicio" class="hero">
    <div class="hero__media" aria-hidden="true">
      <img class="hero__poster" :src="conBase('/video/montaje-poster.webp')" alt="" fetchpriority="high" width="1280" height="720" />
      <video
        ref="video" class="hero__video" :class="{ 'es-listo': listo }" :poster="conBase('/video/montaje-poster.webp')"
        muted loop playsinline preload="auto" @playing="listo = true" @timeupdate="tiempo = $event.target.currentTime"
      >
        <source :src="conBase('/video/montaje.webm')" type="video/webm" />
        <source :src="conBase('/video/montaje.mp4')" type="video/mp4" />
      </video>
    </div>

    <div class="contenedor hero__cuerpo">
      <h1>Plantas, bodegas y estaciones de servicio, construidas desde 2008.</h1>
      <p class="hero__bajada">
        Obras agroindustriales, de energía y comerciales entre Coquimbo y La Araucanía, con casa matriz en Linares.
      </p>
      <div class="hero__acciones">
        <a class="enlace" href="#obras">Ver las {{ obras.length }} obras en el mapa</a>
      </div>
    </div>

    <!-- la obra que está en pantalla: nombre y comuna, enlace a su ficha. Cambia con cada toma del montaje -->
    <div class="contenedor hero__pie">
      <p class="hero__obra" aria-live="polite">
        <Transition name="obra" mode="out-in">
          <button :key="obra.id" type="button" class="hero__ficha" @click="emit('ver-obra', obra.id)">
            <span class="hero__nombre">{{ obra.nombre }}</span>
            <span class="hero__lugar">{{ obra.comuna }}<template v-if="obra.anios">, {{ obra.anios }}</template></span>
          </button>
        </Transition>
      </p>
      <button
        type="button" class="hero__pausa" :aria-label="pausado ? 'Reproducir el video' : 'Pausar el video'"
        :aria-pressed="pausado" @click="alternar"
      >
        <svg v-if="pausado" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>
        <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor" /></svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative; min-height: 100svh; display: grid; grid-template-rows: 1fr auto auto;
  color: #fff; background: var(--tinta); overflow: hidden; isolation: isolate;
}
.hero__media, .hero__poster, .hero__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero__media { z-index: -1; }
.hero__video { opacity: 0; transition: opacity .8s ease; }
.hero__video.es-listo { opacity: 1; }
.hero__media::after {
  content: ''; position: absolute; inset: 0;
  background:
    linear-gradient(180deg, rgba(20, 21, 23, .5) 0, rgba(20, 21, 23, 0) 140px),
    linear-gradient(0deg, rgba(20, 21, 23, .88) 0%, rgba(20, 21, 23, .55) 22%, rgba(20, 21, 23, .15) 60%, rgba(20, 21, 23, 0) 100%);
}
.hero__cuerpo { align-self: end; padding-bottom: var(--e8); }
.hero h1 { max-width: 19ch; }
.hero__bajada { max-width: 44ch; margin-top: var(--e5); font-size: var(--t-lead); line-height: 1.55; color: rgba(255, 255, 255, .86); }
.hero__acciones { display: flex; flex-wrap: wrap; align-items: center; gap: var(--e4) var(--e6); margin-top: var(--e6); }
.hero__acciones .enlace { text-decoration-color: rgba(255, 255, 255, .55); }

/* pie del hero: la obra en pantalla a la izquierda, la pausa a la derecha, sobre el video */
.hero__pie {
  display: flex; align-items: center; justify-content: space-between; gap: var(--e5);
  padding-bottom: var(--e6);
}
.hero__obra { min-width: 0; min-height: 44px; display: flex; align-items: center; }
.hero__ficha {
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px var(--e3); min-height: 44px; padding: 0;
  border: 0; background: none; color: #fff; text-align: left; font-size: var(--t-dato);
}
.hero__nombre { font-weight: 500; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 4px; transition: text-decoration-color .2s; }
.hero__ficha:hover .hero__nombre { text-decoration-color: currentColor; }
.hero__lugar { color: rgba(255, 255, 255, .78); font-variant-numeric: tabular-nums; }
.hero__pausa {
  flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0;
  border: 1px solid rgba(255, 255, 255, .45); border-radius: 50%; background: rgba(20, 21, 23, .4); color: #fff;
  transition: background-color .15s, border-color .15s, color .15s;
}
.hero__pausa svg { width: 14px; height: 14px; }
.hero__pausa:hover { background: #fff; border-color: #fff; color: var(--tinta); }

.obra-enter-active, .obra-leave-active { transition: opacity .35s ease, transform .35s ease; }
.obra-enter-from { opacity: 0; transform: translateY(6px); }
.obra-leave-to { opacity: 0; transform: translateY(-6px); }

@media (max-width: 760px) {
  .hero__pie { padding-bottom: var(--e4); }
  .hero__cuerpo { padding-bottom: var(--e6); }
  .hero__lugar { display: none; }
}
</style>
