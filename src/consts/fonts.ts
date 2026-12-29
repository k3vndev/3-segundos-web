import { Geist, Plus_Jakarta_Sans } from 'next/font/google'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin']
})

export const APP_FONTS_VARIABLES = [geist, plusJakartaSans].map(f => f.variable).join(' ')
