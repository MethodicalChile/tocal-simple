import fotos from './data/fotos.json'

const env = import.meta.env ?? {}

/** Bucket público de Supabase con los videos de dron optimizados (el mismo de la propuesta tocal-simple). */
export const MEDIA_URL = (
  env.VITE_SUPABASE_MEDIA_URL || 'https://chqllbhsgfawmdogbjoy.supabase.co/storage/v1/object/public/tocal-media'
).replace(/\/+$/, '')

export const videoUrl = (archivo) => `${MEDIA_URL}/videos/${archivo}`

/** Resuelve rutas de public/ respetando el `base` de Vite (GitHub Pages sirve bajo /<repo>/). */
export function conBase(ruta) {
  if (!ruta || /^(https?:|data:|mailto:|tel:)/i.test(ruta)) return ruta
  const base = env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : base + '/'}${ruta.replace(/^\//, '')}`
}

/**
 * Datos de una foto procesada por tools/fotos/procesar.py: src, srcset (800 y 1600 px) y tamaño.
 * `grande` dice si la foto aguanta un espacio grande (1000 px o más de ancho).
 */
export function foto(ruta) {
  const d = fotos[ruta]
  if (!d) return { src: conBase(ruta), srcset: undefined, ancho: undefined, alto: undefined, grande: false }
  const v = Object.entries(d.versiones)
  const base = ruta.replace(/\.webp$/, '')
  return {
    src: conBase(`${base}@${v[0][0]}.webp`),
    srcset: v.map(([k, [w]]) => `${conBase(`${base}@${k}.webp`)} ${w}w`).join(', '),
    ancho: d.ancho,
    alto: d.alto,
    grande: d.ancho >= 1000,
  }
}

export const empresa = {
  nombre: 'Constructora Tocal',
  razonSocial: 'Constructora Tocal Ltda.',
  fundacion: 2008,
  superficie: '125.000 m²',
  correo: (env.VITE_CONTACT_EMAIL || 'constructora@tocal.cl').trim(),
  formularioEndpoint: (env.VITE_CONTACT_ENDPOINT || '').trim(),
  // Linares va siempre primero: es la casa matriz
  oficinas: [
    { ciudad: 'Linares', titulo: 'Casa matriz', direccion: 'Fundo La Granja, lote 10, oficina B, Linares' },
    { ciudad: 'Santiago', titulo: 'Oficina Santiago', direccion: 'Av. Del Parque 4680-A, of. 206, Huechuraba' },
  ],
  // logos: SVG de Wikimedia Commons (Copec, Bosch Rexroth, Unimarc) y recortes de la lámina de clientes de Tocal,
  // normalizados por tools/fotos/logos.py (se usa la versión <logo>-n.png)
  mandantes: [
    { nombre: 'Copec', logo: 'copec.png' },
    { nombre: 'Empresas Tucapel', logo: 'tucapel.png' },
    { nombre: 'Enex, licenciatario de Shell', logo: 'enex-shell.png' },
    { nombre: 'Ranco Cherries', logo: 'ranco-cherries.png' },
    { nombre: 'Casa de Moneda de Chile', logo: 'casa-de-moneda.png' },
    { nombre: 'Sopraval', logo: 'sopraval.png' },
    { nombre: 'Bosch Rexroth', logo: 'bosch-rexroth.png' },
    { nombre: 'Unimarc', logo: 'unimarc.png' },
    { nombre: 'La Araucana', logo: 'la-araucana.png' },
    { nombre: 'Guallarauco', logo: 'guallarauco.png' },
    { nombre: 'Coagra', logo: 'coagra.png' },
    { nombre: 'POCH by WSP', logo: 'poch.png' },
    { nombre: 'DRS Ingeniería y Gestión', logo: 'drs.png' },
  ],
}

// especialidades: cada una es un rubro del mapa (`sector` en data/obras.js); cuenta sus obras y filtra el mapa
export const especialidades = [
  {
    sector: 'agroindustria',
    titulo: 'Agroindustria',
    texto: 'Packing frutícola, plantas de proceso, liofilizado, frigoríficos y recepción de granos, casi siempre con la planta del mandante operando al lado.',
    imagen: '/images/projects/packing-ranco-cherries-rancagua/cover.webp',
  },
  {
    sector: 'energia',
    titulo: 'Energía',
    texto: 'Estaciones de servicio urbanas y ruteras para Copec, Shell y Aramco, y obras civiles de plantas solares.',
    imagen: '/images/projects/copec-chillan/cover.webp',
  },
  {
    sector: 'comercial',
    titulo: 'Comercial',
    texto: 'Strip centers, supermercados y centros comerciales.',
    imagen: '/images/projects/strip-center-puerto-tepual-talca/cover.webp',
  },
  {
    sector: 'industria',
    titulo: 'Industria y bodegaje',
    texto: 'Naves industriales y centros de bodegaje de grandes luces, con radieres para grúa horquilla y patios de maniobra.',
    imagen: '/images/projects/bodega-condores-cabrero/cover.webp',
  },
  {
    sector: 'institucional',
    titulo: 'Educacional e institucional',
    texto: 'Pabellones escolares con salas acústicas y obras de alta seguridad, como la bóveda de billetes de la Casa de Moneda.',
    imagen: '/images/projects/colegio-ingles-talca/cover.webp',
    recortarPie: true, // la foto trae el nombre de la obra escrito abajo: se recorta con un leve acercamiento
  },
  {
    sector: 'urbanizacion',
    titulo: 'Urbanización',
    texto: 'Movimiento de tierras para condominios y obras urbanas.',
    imagen: null,
  },
]
