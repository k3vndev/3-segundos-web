import { cn } from '@utils'

/**
 * Each shape is the union of a few soft ellipses, so it's roughly round but uneven. Every ellipse stays inside
 * the box: one reaching past it would end in a hard edge
 */
const SHAPE_MASKS = {
  a: [
    'radial-gradient(ellipse 38% 34% at 42% 40%, black 35%, transparent)',
    'radial-gradient(ellipse 30% 38% at 64% 60%, black 30%, transparent)',
    'radial-gradient(ellipse 32% 24% at 34% 70%, black 20%, transparent)'
  ],
  b: [
    'radial-gradient(ellipse 34% 40% at 58% 44%, black 35%, transparent)',
    'radial-gradient(ellipse 36% 26% at 38% 58%, black 30%, transparent)',
    'radial-gradient(ellipse 22% 28% at 66% 70%, black 20%, transparent)'
  ],
  c: [
    'radial-gradient(ellipse 42% 32% at 56% 56%, black 35%, transparent)',
    'radial-gradient(ellipse 30% 34% at 36% 42%, black 30%, transparent)',
    'radial-gradient(ellipse 26% 26% at 68% 28%, black 25%, transparent)'
  ]
}

interface Props {
  shape: keyof typeof SHAPE_MASKS
  /** Placement and size. It's absolutely positioned: give the parent `relative` */
  className?: string
}

/** Decorative square of grid lines that fades out towards an irregular edge */
export const GridPatch = ({ shape, className }: Props) => (
  <div
    className={cn(
      'pointer-events-none absolute aspect-square bg-center opacity-10 [--cell:1.5rem] sm:[--cell:2rem]',
      'bg-[linear-gradient(to_right,var(--color-neutral-600)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-neutral-600)_1px,transparent_1px)]',
      'bg-size-[var(--cell)_var(--cell)]',
      className
    )}
    style={{ maskImage: SHAPE_MASKS[shape].join(', ') }}
    aria-hidden
  />
)
