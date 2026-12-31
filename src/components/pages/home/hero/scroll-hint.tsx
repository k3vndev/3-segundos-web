'use client'

import { Icon } from '@components'
import { cn } from '@utils'
import { useEffect, useState } from 'react'

/** Arrow inviting to scroll. It shows up after a while and leaves for good as soon as the page moves */
export const ScrollHint = () => {
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const dismiss = () => {
      if (window.scrollY === 0) return
      setIsDismissed(true)
      window.removeEventListener('scroll', dismiss)
    }
    window.addEventListener('scroll', dismiss, { passive: true })
    // The page may load already scrolled, e.g. on a reload
    dismiss()
    return () => window.removeEventListener('scroll', dismiss)
  }, [])

  return (
    <div className='pointer-events-none absolute inset-x-0 bottom-10 flex justify-center' aria-hidden>
      {/* The wrapper scales and the arrow nods: both on one element would replace each other's animation */}
      <span
        className={cn(
          'animation-scale-in transition-[scale,opacity] duration-300 ease-out [--animation-scale-in-delay:4s]',
          isDismissed && 'scale-0 opacity-0'
        )}
      >
        <Icon name='arrow-down' className='animation-scroll-hint size-6 text-neutral-500' />
      </span>
    </div>
  )
}
