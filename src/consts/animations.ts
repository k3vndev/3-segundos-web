import type { AnimationVariant } from '@types'

/** Delay between consecutive items of a staggered list, in ms */
export const ANIMATE_IN_STAGGER = 100

/**
 * The same stagger as classes, for `animation-in` elements that can't be wrapped (grid items, buttons):
 * `cn('animation-in', ANIMATE_IN_DELAY_CLASSES[i])`. Written out so Tailwind can detect them; keep in sync with
 * ANIMATE_IN_STAGGER.
 */
export const ANIMATE_IN_DELAY_CLASSES = [
  '',
  '[--animation-in-delay:100ms]',
  '[--animation-in-delay:200ms]',
  '[--animation-in-delay:300ms]',
  '[--animation-in-delay:400ms]',
  '[--animation-in-delay:500ms]',
  '[--animation-in-delay:600ms]'
]

/** Direction classes of `animation-in` (`up` needs none: it's the default) */
export const ANIMATE_IN_VARIANT_CLASSES: Record<AnimationVariant, string> = {
  up: '',
  down: 'animation-enter-down',
  left: 'animation-enter-left',
  right: 'animation-enter-right',
  fade: 'animation-enter-fade',
  zoom: 'animation-enter-zoom'
}

/** Share of an element that must be visible before it plays (or of the viewport, for elements taller than it allows) */
export const ANIMATE_IN_THRESHOLD = 0.15
