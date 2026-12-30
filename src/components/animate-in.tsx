import { ANIMATE_IN_STAGGER, ANIMATE_IN_VARIANT_CLASSES } from '@consts'
import type { AnimationVariant } from '@types'
import { cn } from '@utils'

interface Props {
  children?: React.ReactNode
  /** Element to render; use `li` inside lists */
  as?: 'div' | 'li' | 'article' | 'header' | 'span' | 'p' | 'details'
  /** Direction it enters from. Defaults to `up` */
  variant?: AnimationVariant
  /** Position in a list: adds `index × ANIMATE_IN_STAGGER` ms to the delay */
  index?: number
  /** Extra delay, in ms */
  delay?: number
  /** In ms. Defaults to 800 */
  duration?: number
  /** Initial offset, any CSS length. Defaults to `2rem` */
  distance?: string
  className?: string
}

/**
 * Fades its content in the first time it's in view (on load if it's already on screen, otherwise on scroll),
 * only on the first visit to the route.
 * Rendering-only (works in Server Components): AnimationsObserver, in the root layout, plays it.
 * Where a wrapper would break the layout (e.g. grid items), add `animation-in` (+ `animation-enter-*`, and
 * `ANIMATE_IN_DELAY_CLASSES[i]` to stagger) to the element itself.
 *
 * Don't animate an ancestor of a `position: fixed` element: while it plays, its `filter`/`translate` make it
 * the containing block of the fixed element, which then scrolls with it. Animate the content inside instead.
 */
export const AnimateIn = ({
  children,
  as: Tag = 'div',
  variant = 'up',
  index = 0,
  delay = 0,
  duration,
  distance,
  className
}: Props) => {
  const totalDelay = index * ANIMATE_IN_STAGGER + delay

  // Only set the variables that differ from the CSS defaults
  const style = {
    ...(totalDelay > 0 && { '--animation-in-delay': `${totalDelay}ms` }),
    ...(duration !== undefined && { '--animation-in-duration': `${duration}ms` }),
    ...(distance !== undefined && { '--animation-in-distance': distance })
  } as React.CSSProperties

  return (
    <Tag className={cn('animation-in', ANIMATE_IN_VARIANT_CLASSES[variant], className)} style={style}>
      {children}
    </Tag>
  )
}
