'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

// three.js is heavy and needs the browser, so it is loaded apart from the page
const GlassesCanvas = dynamic(() => import('./glasses-canvas').then(module => module.GlassesCanvas), {
  ssr: false
})

const supportsWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'))

export const HeroGlasses = () => {
  const blurLayers = useRef<(HTMLDivElement | null)[]>([])
  const [hasWebGL, setHasWebGL] = useState<boolean>()

  useEffect(() => setHasWebGL(supportsWebGL()), [])

  if (hasWebGL === false) {
    return (
      <div className='absolute inset-x-0 bottom-0 h-3/5'>
        <Image
          src='/imgs/redondas/m17-negro-angle.webp'
          alt='Montura redonda negra M17'
          fill
          sizes='100vw'
          className='object-contain mix-blend-multiply'
          draggable={false}
          priority
        />
      </div>
    )
  }

  return (
    <div className='pointer-events-none absolute inset-0' aria-hidden>
      {[0, 1].map(index => (
        <div
          key={index}
          ref={element => {
            blurLayers.current[index] = element
          }}
          className='invisible absolute inset-0 bg-white/10 backdrop-blur-[5px]'
        />
      ))}
      {hasWebGL && <GlassesCanvas blurLayers={blurLayers} />}
    </div>
  )
}
