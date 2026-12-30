'use client'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const loadCanvas = () => import('./glasses-canvas').then(module => module.GlassesCanvas)

// three.js is heavy and needs the browser, so it is loaded apart from the page
const GlassesCanvas = dynamic(loadCanvas, { ssr: false })

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)')

// Request it as soon as this code runs in the browser, without waiting for the component to mount
if (typeof window !== 'undefined' && !prefersReducedMotion().matches) loadCanvas()

const supportsWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'))

export const HeroGlasses = () => {
  const blurLayers = useRef<(HTMLDivElement | null)[]>([])
  const [hasWebGL, setHasWebGL] = useState<boolean>()
  /** Unknown until mounted, so the 3D scene is not requested before reading the preference */
  const [isStill, setIsStill] = useState<boolean>()

  useEffect(() => setHasWebGL(supportsWebGL()), [])

  useEffect(() => {
    const query = prefersReducedMotion()
    const update = () => setIsStill(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  if (hasWebGL === false && isStill === false) {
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
      {/* With reduced motion a still image replaces the 3D scene. CSS shows it before the code runs */}
      <div className='@container-size absolute inset-0 hidden motion-reduce:block'>
        <div className='glasses-placeholder'>
          <div className='glasses-lens-left absolute inset-0 bg-white/10 backdrop-blur-[5px]' />
          <div className='glasses-lens-right absolute inset-0 bg-white/10 backdrop-blur-[5px]' />
          {/* Painted over the blur, so the frame itself stays sharp */}
          <div className='glasses-still absolute inset-0' />
        </div>
      </div>
      {hasWebGL && isStill === false && (
        <>
          {[0, 1].map(index => (
            <div
              key={index}
              ref={element => {
                blurLayers.current[index] = element
              }}
              className='invisible absolute inset-0 bg-white/10 backdrop-blur-[5px]'
            />
          ))}
          <GlassesCanvas blurLayers={blurLayers} />
        </>
      )}
    </div>
  )
}
