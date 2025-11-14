import type { Metadata } from 'next'
import HomeClient from './page-client'

export const metadata: Metadata = {
  title: 'Thong - Full-Stack Developer',
  description: 'Modern portfolio showcasing full-stack development projects and expertise',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function Page() {
  return <HomeClient/>
}
