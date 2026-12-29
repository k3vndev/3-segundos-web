import Image from 'next/image'
import Link from 'next/link'

export const Header = () => (
  <header className='flex h-20 shrink-0 items-center justify-between gap-3 bg-white px-4 sm:px-10'>
    <Link href='/' className='shrink-0'>
      <Image
        src='/imgs/brand/logo-3-segundos.webp'
        alt='3 segundos'
        width={615}
        height={120}
        className='h-auto w-24 sm:w-44'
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
