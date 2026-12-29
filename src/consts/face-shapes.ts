import type { FaceShape } from '@types'

export const FACE_SHAPES: FaceShape[] = [
  {
    id: 'ovalado',
    name: 'Ovalado',
    description: 'Proporciones equilibradas y rasgos suaves.',
    recommendation: 'Casi todos los estilos: rectangulares, cuadrados, redondos, aviador y cat-eye.',
    image: { src: '/imgs/guia-rostro/ovalado.webp', width: 461, height: 499 },
    references: ['M11', 'M07', 'M09', 'M21']
  },
  {
    id: 'redondo',
    name: 'Redondo',
    description: 'Largo y ancho similares, con curvas suaves.',
    recommendation: 'Monturas rectangulares, cuadradas y geométricas que dan definición.',
    image: { src: '/imgs/guia-rostro/redondo.webp', width: 444, height: 524 },
    references: ['M25', 'M04', 'M24', 'M16']
  },
  {
    id: 'cuadrado',
    name: 'Cuadrado',
    description: 'Mandíbula y frente marcadas, de proporciones similares.',
    recommendation: 'Monturas redondas, ovaladas y aviador que suavizan los ángulos.',
    image: { src: '/imgs/guia-rostro/cuadrado.webp', width: 450, height: 524 },
    references: ['M08', 'M21', 'M07', 'M25']
  },
  {
    id: 'alargado',
    name: 'Alargado',
    description: 'Rostro más largo que ancho.',
    recommendation: 'Monturas grandes, de mayor altura y formas redondas o aviador que aportan equilibrio.',
    image: { src: '/imgs/guia-rostro/alargado.webp', width: 441, height: 524 },
    references: ['M09', 'M07', 'M04', 'M11']
  },
  {
    id: 'corazon',
    name: 'Corazón',
    description: 'Frente más amplia y mandíbula más estrecha.',
    recommendation:
      'Monturas aviador, ovaladas y cat-eye suaves que equilibran la parte superior del rostro.',
    image: { src: '/imgs/guia-rostro/corazon.webp', width: 478, height: 524 },
    references: ['M24', 'M07', 'M08', 'M16']
  },
  {
    id: 'diamante',
    name: 'Diamante',
    description: 'Pómulos predominantes, con frente y mandíbula más estrechas.',
    recommendation: 'Monturas ovaladas, cat-eye y formas suaves que equilibran y suavizan los pómulos.',
    image: { src: '/imgs/guia-rostro/diamante.webp', width: 479, height: 498 },
    references: ['M21', 'M08', 'M25', 'M09']
  },
  {
    id: 'triangular',
    name: 'Triangular',
    description: 'Mandíbula más ancha que la frente.',
    recommendation: 'Monturas cat-eye, browline y con mayor protagonismo en la parte superior.',
    image: { src: '/imgs/guia-rostro/triangular.webp', width: 441, height: 524 },
    references: ['M16', 'M04', 'M11', 'M07']
  }
]
