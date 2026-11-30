<script setup>
import { empresa, foto } from '../config.js'
import { obras, regionesConObras } from '../data/obras.js'

const copec = obras.filter((o) => /copec/i.test(o.mandante)).length
const img = foto('/images/projects/planta-tucapel-retiro/image-02.webp')
</script>

<template>
  <section id="empresa" class="emp">
    <div class="contenedor">
      <div class="cabeza">
        <h2>La empresa</h2>
      </div>

      <div class="grilla emp__cuerpo">
        <div class="emp__texto">
          <p class="emp__frase">
            Desde <strong>{{ empresa.fundacion }}</strong> construimos para empresas que no pueden detener su operación:
            <strong>más de {{ empresa.superficie.replace(' ', '\u00a0') }}</strong> en <strong>{{ obras.length }} obras</strong>,
            en {{ regionesConObras.length }} regiones de Coquimbo a La Araucanía.
          </p>
          <p class="emp__bajada">
            Copec nos ha encargado {{ copec }} estaciones de servicio; Tucapel, Copefrut y Exportadora Rancagua,
            varias etapas de sus plantas.
          </p>

          <div class="emp__datos">
            <dl v-for="o in empresa.oficinas" :key="o.ciudad">
              <dt>{{ o.titulo }}</dt><dd>{{ o.direccion }}</dd>
            </dl>
            <dl>
              <dt>Correo</dt><dd><a class="enlace" :href="`mailto:${empresa.correo}`">{{ empresa.correo }}</a></dd>
            </dl>
          </div>
        </div>

        <div class="emp__foto">
          <img :src="img.src" :srcset="img.srcset" sizes="(max-width: 900px) 100vw, 640px" loading="lazy"
            alt="Galpón de acopio de arroz a granel de la planta Tucapel en Retiro, terminado" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.emp { background: var(--papel); padding-bottom: var(--e9); }
.emp__cuerpo { row-gap: var(--e7); align-items: stretch; }
.emp__texto { grid-column: 1 / span 6; display: flex; flex-direction: column; }
.emp__frase {
  font-family: var(--f-titulo); font-size: clamp(1.625rem, 1.1rem + 1.5vw, 2.5rem); line-height: 1.18;
  letter-spacing: -0.025em; color: var(--gris); text-wrap: balance;
}
.emp__frase strong { font-weight: 400; color: var(--tinta); }
.emp__bajada { margin-top: var(--e5); max-width: 44ch; font-size: var(--t-lead); line-height: 1.55; color: var(--gris); }

/* oficinas y correo al pie del texto, alineados con el borde inferior de la foto */
.emp__datos {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--e5) var(--e6);
  margin-top: auto; padding-top: var(--e8); font-size: var(--t-dato); line-height: 1.5;
}
.emp__datos dl { padding-top: var(--e3); border-top: 1px solid var(--linea-fuerte); }
.emp__datos dt { color: var(--gris); }
.emp__datos dd { margin-top: 2px; font-weight: 500; }
.emp__datos .enlace { display: inline-flex; align-items: center; min-height: 44px; margin-top: -10px; }

.emp__foto { grid-column: 7 / span 6; overflow: hidden; background: var(--claro); }
.emp__foto img { width: 100%; height: 100%; min-height: 520px; object-fit: cover; object-position: 50% 70%; }

@media (max-width: 900px) {
  .emp__texto, .emp__foto { grid-column: 1 / -1; }
  .emp__foto img { min-height: 0; aspect-ratio: 3 / 2; }
  .emp__datos { padding-top: var(--e7); }
}
@media (max-width: 520px) {
  .emp__datos { grid-template-columns: 1fr; }
}
</style>
