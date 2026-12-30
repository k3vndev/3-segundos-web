'use client'

import { ANIMATE_IN_THRESHOLD } from '@consts'
import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'

/** Set on <html> while on a route already visited: `animations.css` then turns the animations off */
const VISITED_ATTRIBUTE = 'data-route-visited'

/** Routes already visited in this tab; reset on a full reload */
const visitedRoutes = new Set<string>()

/** Elements already played, so later scans don't observe them again */
const played = new WeakSet<Element>()

/** Ratios from 0 to `ANIMATE_IN_THRESHOLD` in 1% steps, so the observer keeps reporting while an element enters */
const VISIBILITY_STEPS = Array.from({ length: Math.round(ANIMATE_IN_THRESHOLD * 100) + 1 }, (_, i) => i / 100)

/**
 * An element plays once `ANIMATE_IN_THRESHOLD` of it is in view, or, if it's too tall for that share to ever fit
 * on screen (a long document), once its visible part fills that share of the viewport. A plain `threshold`
 * would leave such an element hidden forever.
 */
const isEnoughInView = (ratio: number, visible: DOMRectReadOnly, viewport: DOMRectReadOnly | null) =>
  ratio >= ANIMATE_IN_THRESHOLD ||
  visible.height >= (viewport?.height ?? window.innerHeight) * ANIMATE_IN_THRESHOLD

const play = (el: Element) => {
  // `subtree` also returns the `animation-in` of nested elements: only the element's own one plays here (the
  // nested ones play when they come into view themselves)
  for (const animation of el.getAnimations({ subtree: true })) {
    if (!(animation instanceof CSSAnimation) || animation.animationName !== 'animation-in') continue
    if ((animation.effect as KeyframeEffect | null)?.target !== el) continue

    animation.play()
  }
  played.add(el)
}

/**
 * Plays every `animation-in` element (see AnimateIn) once it's in view, on the first visit to each route:
 * what's on screen at load plays right away, the rest as it scrolls in.
 * On later visits a single attribute on <html> turns the animations off, so the content shows right away.
 * Mounted once, in the root layout.
 *
 * Nothing is written on the animated elements themselves: this effect can run before React has hydrated the
 * page (it lives in the layout, which hydrates first), and any attribute added to server-rendered markup
 * would be a hydration mismatch. Playing goes through the Web Animations API instead, and <html> is safe to
 * touch because the layout has already hydrated it.
 */
export const AnimationsObserver = () => {
  const pathname = usePathname()
  const previousPathname = useRef<string | null>(null)

  // Layout effect: on a visited route the attribute must be set before the browser paints the content hidden
  useLayoutEffect(() => {
    // Mark the route we just left (not on cleanup: Strict Mode would mark the current one on mount)
    if (previousPathname.current && previousPathname.current !== pathname) {
      visitedRoutes.add(previousPathname.current)
    }
    previousPathname.current = pathname

    // Also covers cached routes: <Activity> hides them with `display: none`, which restarts their CSS
    // animations, so on a revisit they'd replay from the start without this
    const isVisited = visitedRoutes.has(pathname)
    document.documentElement.toggleAttribute(VISITED_ATTRIBUTE, isVisited)
    if (isVisited) return

    const intersection = new IntersectionObserver(
      entries => {
        for (const { isIntersecting, target, intersectionRatio, intersectionRect, rootBounds } of entries) {
          if (!isIntersecting) continue
          // With the page at the top, anything on screen plays: an element that only peeks over the fold to
          // invite scrolling may never reach the threshold, and would sit there invisible
          if (window.scrollY > 0 && !isEnoughInView(intersectionRatio, intersectionRect, rootBounds)) continue
          play(target)
          intersection.unobserve(target)
        }
      },
      { threshold: VISIBILITY_STEPS }
    )

    // Elements of hidden (cached) routes are observed too, but never intersect while hidden
    const observe = (el: Element) => {
      if (!played.has(el)) intersection.observe(el)
    }

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches('.animation-in')) observe(root)
      root.querySelectorAll('.animation-in').forEach(observe)
    }

    scan(document)

    // Elements rendered later (streamed or client-only content)
    const mutations = new MutationObserver(records => {
      for (const { addedNodes } of records) {
        addedNodes.forEach(node => {
          if (node instanceof Element) scan(node)
        })
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      intersection.disconnect()
      mutations.disconnect()
    }
  }, [pathname])

  return null
}
