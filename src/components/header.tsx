'use client'

import { cn } from '@utils'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 0)
    // The page may load already scrolled, e.g. on a reload
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-100 flex h-20 items-center justify-between gap-3 px-5 transition-[background-color,box-shadow] duration-300 ease-out sm:px-16',
        isScrolled && 'bg-white shadow-md shadow-black/5'
      )}
    >
      <Link href='/' className='shrink-0'>
        <Image
          src='/imgs/brand/logo-3-segundos.webp'
          alt='3 segundos'
          width={615}
          height={120}
          className='h-auto w-22 sm:w-44'
          draggable={false}
          priority
        />
      </Link>

      <nav className='flex items-center gap-3 text-sm font-semibold sm:gap-8'>
        <Link href='/#catalogo' className='underline-offset-8 hover:underline'>
          Catálogo
        </Link>
        <button
          type='button'
          className='cursor-pointer whitespace-nowrap rounded-full bg-black px-3.5 py-2.5 text-white transition-colors hover:bg-neutral-800 sm:px-5'
        >
          Quiero mi montura
        </button>
      </nav>
    </header>
  )
}
