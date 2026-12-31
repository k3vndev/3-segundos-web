import { AnimateIn, GuideFrame } from '@components'
import { ANIMATE_IN_DELAY_CLASSES } from '@consts'
import { cn } from '@utils'

import { HeroGlasses } from './hero-glasses'
import { ScrollHint } from './scroll-hint'

export const HeroSection = () => (
  <section className='relative isolate flex min-h-svh shrink-0 flex-col items-center justify-center overflow-hidden bg-radial-[at_50%_40%] from-white via-neutral-100 to-neutral-300 px-6 pt-16 pb-16 text-center'>
    {/* The negative margin takes back the headline's own top padding, keeping it aligned with the glasses */}
    <div className='relative mt-[-5svh] h-80 w-full sm:h-[clamp(22rem,62svh,40rem)] max-w-6xl'>
      <h1 className='flex flex-col items-center pt-[5svh] font-display cursor-default'>
        <AnimateIn
          as='span'
          variant='down'
          className='text-[clamp(1.5rem,3.5vw,3rem)] font-medium text-neutral-700'
        >
          Encuentra tu
        </AnimateIn>
        <AnimateIn
          as='span'
          variant='zoom'
          delay={100}
          className='text-[clamp(5.5rem,23vw,19rem)] leading-[0.9] font-extrabold tracking-tighter text-black'
        >
          estilo
        </AnimateIn>
      </h1>
      <HeroGlasses />
    </div>

    <AnimateIn
      as='p'
      delay={250}
      className='max-w-xl text-balance text-base text-neutral-700 sm:text-lg lg:text-xl'
    >
      <strong className='font-bold text-black'>Monturas que hablan de ti</strong> antes de que digas una
      palabra. <strong className='font-bold text-black'>Elige la tuya</strong> y cotízala por{' '}
      <strong className='font-bold text-black'>WhatsApp</strong>.
    </AnimateIn>

    <GuideFrame className='mt-8 flex w-fit flex-col items-center px-2 py-4 sm:px-32 sm:py-4'>
      <div className='flex flex-wrap justify-center gap-3'>
        <button
          type='button'
          className={cn(
            'animation-in cursor-pointer rounded-full bg-black px-7 py-3.5 font-semibold text-white transition-colors hover:bg-neutral-800',
            ANIMATE_IN_DELAY_CLASSES[4]
          )}
        >
          Quiero mi montura
        </button>
        <button
          type='button'
          className={cn(
            'animation-in cursor-pointer rounded-full border border-black px-7 py-3.5 font-semibold text-black transition-colors hover:bg-black hover:text-white',
            ANIMATE_IN_DELAY_CLASSES[5]
          )}
        >
          Ver catálogo
        </button>
      </div>
    </GuideFrame>

    <ScrollHint />
  </section>
)
