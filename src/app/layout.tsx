import { AnimationsObserver, Header } from '@components'
import { APP_FONTS_VARIABLES } from '@consts/fonts'
import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: '3 segundos | Monturas',
  description: 'Monturas para cada estilo y forma de rostro. Elige la tuya y cotízala por WhatsApp.'

  // ,icons: {
  //   icon: { url: '/app-logo.webp', type: 'image/webp' },
  //   apple: '/app-logo.webp'
  // }
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='es' className={`${APP_FONTS_VARIABLES} h-full antialiased`}>
      <body className='min-h-full flex flex-col overflow-x-clip overflow-y-scroll'>
        <noscript>
          <style>{'.animation-in { animation: none !important; }'}</style>
        </noscript>
        <AnimationsObserver />
        <Header />
        <main className='flex flex-1 flex-col'>{children}</main>
      </body>
    </html>
  )
}
