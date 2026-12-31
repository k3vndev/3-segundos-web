import { cn } from '@utils'

interface Props {
  children: React.ReactNode
  className?: string
}

/**
 * Frames its content with four guide lines that run past the corners. The lines follow the box, so its size
 * comes from the content and the padding in `className`. They take no room: leave a margin around the frame.
 * They run further from `sm` up, so they fit in the side padding of a phone screen.
 */
export const GuideFrame = ({ children, className }: Props) => (
  <div className={cn('relative isolate', className)}>
    <div className='pointer-events-none absolute inset-0 -z-10 opacity-50' aria-hidden>
      <span className='absolute top-0 -right-5 -left-4 h-px bg-neutral-400 sm:-right-20 sm:-left-13' />
      <span className='absolute -right-5 bottom-0 -left-4 h-px bg-neutral-400 sm:-right-20 sm:-left-13' />
      <span className='absolute -top-5 -bottom-7 left-0 w-px bg-neutral-400 sm:-top-9 sm:-bottom-13' />
      <span className='absolute -top-6 right-0 -bottom-6 w-px bg-neutral-400 sm:-top-12 sm:-bottom-12' />
    </div>
    {children}
  </div>
)
