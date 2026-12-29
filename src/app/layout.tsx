import { APP_FONTS_VARIABLES } from '@consts/fonts'
import type { Metadata } from 'next'

import './globals.css'
import './animations.css'

export const metadata: Metadata = {
  title: 'Page Title',
  description:
    'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Alias sunt facere ullam, qui distinctio ipsam, vero voluptate molestias necessitatibus magnam officiis eos eum praesentium facilis similique eaque reiciendis dicta molestiae.'

  // ,icons: {
  //   icon: { url: '/app-logo.webp', type: 'image/webp' },
  //   apple: '/app-logo.webp'
  // }
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={`${APP_FONTS_VARIABLES} h-full antialiased`}>
      <body className='min-h-full flex flex-col overflow-x-clip overflow-y-scroll'>{children}</body>
    </html>
  )
}
