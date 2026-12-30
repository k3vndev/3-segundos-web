'use client'

import { cn } from '@utils'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const loadCanvas = () => import('./glasses-canvas').then(module => module.GlassesCanvas)

// three.js is heavy and needs the browser, so it is loaded apart from the page
const GlassesCanvas = dynamic(loadCanvas, { ssr: false })

// Request it as soon as this code runs in the browser, without waiting for the component to mount
if (typeof window !== 'undefined') loadCanvas()

const FADE = 'transition-opacity duration-700 ease-out'

const supportsWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'))

export const HeroGlasses = () => {
  const blurLayers = useRef<(HTMLDivElement | null)[]>([])
  const [hasWebGL, setHasWebGL] = useState<boolean>()
  const [isReady, setIsReady] = useState(false)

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

  // Each layer fades on its own: opacity on a shared parent would cut the backdrop blur off the headline
  return (
    <div className='pointer-events-none absolute inset-0' aria-hidden>
      <div className='@container-size absolute inset-0'>
        <div className={cn('glasses-placeholder', FADE, isReady && 'opacity-0')} />
      </div>
      {[0, 1].map(index => (
        <div
          key={index}
          ref={element => {
            blurLayers.current[index] = element
          }}
          className={cn(
            'invisible absolute inset-0 bg-white/10 backdrop-blur-[5px]',
            FADE,
            !isReady && 'opacity-0'
          )}
        />
      ))}
      {hasWebGL && (
        <div className={cn('absolute inset-0', FADE, !isReady && 'opacity-0')}>
          <GlassesCanvas blurLayers={blurLayers} onReady={() => setIsReady(true)} />
        </div>
      )}
    </div>
  )
}
