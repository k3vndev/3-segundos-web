import { HeroGlasses } from './hero-glasses'

export const HeroSection = () => (
  <section className='relative isolate flex flex-1 flex-col items-center overflow-hidden bg-radial-[at_50%_40%] from-white via-neutral-100 to-neutral-300 px-6 pb-14 text-center'>
    {/* Black curves of the catalog cover */}
    <div
      aria-hidden
      className='absolute -top-44 -left-40 -z-10 size-72 rounded-full border-44 border-black'
    />
    <div
      aria-hidden
      className='absolute -bottom-[62vw] -left-[48vw] -z-10 size-[80vw] rounded-full bg-black'
    />

    <div className='relative h-80 w-full sm:h-[clamp(22rem,62svh,40rem)] max-w-6xl'>
      <h1 className='flex flex-col items-center pt-[5svh] font-display'>
        <span className='text-[clamp(1.5rem,3.5vw,3rem)] font-medium text-neutral-700'>Encuentra tu</span>
        <span className='text-[clamp(5.5rem,23vw,19rem)] leading-[0.9] font-extrabold tracking-tighter text-black'>
          estilo
        </span>
      </h1>
      <HeroGlasses />
    </div>

    <p className='max-w-xl text-balance text-base text-neutral-700 sm:text-lg'>
      Monturas que hablan de ti antes de que digas una palabra. Elige la tuya y cotízala por WhatsApp.
    </p>

    <div className='mt-7 flex flex-wrap justify-center gap-3'>
      <button
        type='button'
        className='cursor-pointer rounded-full bg-black px-7 py-3.5 font-semibold text-white transition-colors hover:bg-neutral-800'
      >
        Quiero mi montura
      </button>
      <button
        type='button'
        className='cursor-pointer rounded-full border border-black px-7 py-3.5 font-semibold text-black transition-colors hover:bg-black hover:text-white'
      >
        Ver catálogo
      </button>
    </div>
  </section>
)
