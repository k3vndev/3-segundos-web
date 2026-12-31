'use client'

import { ReactLenis } from 'lenis/react'

import 'lenis/dist/lenis.css'

/** How much of the remaining distance the page covers on each frame: higher stops sooner */
const LERP = 0.12

/**
 * Lenis on the whole page. Only <SmoothScroll /> imports it, lazily: keep it out of the barrel, so devices that
 * don't use it never download it
 */
export const LenisRoot = () => <ReactLenis root options={{ lerp: LERP }} />
