'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const LenisRoot = dynamic(() => import('./lenis-root').then(module => module.LenisRoot), { ssr: false })

/** A mouse or touchpad, and no preference for less motion */
const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/**
 * Gives the mouse wheel a light inertia. Only with a mouse or touchpad: touch screens keep their own scrolling
 * and don't even download the library. It moves the native scroll, so scroll listeners and the scrollbar work as
 * usual. `#id` links are left to the browser (`scroll-behavior` in globals.css): handling them here too makes the
 * page jump. Off with reduced motion. Mounted once, in the root layout.
 */
export const SmoothScroll = () => {
  const [isEnabled, setIsEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setIsEnabled(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return isEnabled ? <LenisRoot /> : null
}
