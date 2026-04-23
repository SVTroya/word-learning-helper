import type {Metadata} from 'next'
import {Schibsted_Grotesk, Martian_Mono} from 'next/font/google'
import './globals.css'
import React from 'react'
import {cn} from '@/lib/utils'
import LightRays from '@/components/LightRays'

const schibstedGrotesk = Schibsted_Grotesk({
  variable: '--font-schibsted-grotesk',
  subsets: ['latin']
})

const martianMono = Martian_Mono({
  variable: '--font-martian-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Words learning assistant',
  description: 'Helps to learn words'
}

export default function RootLayout({
                                     children
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={cn('h-full', 'antialiased', schibstedGrotesk.variable, martianMono.variable, 'font-sans')}
    >
    <body className='min-h-full flex flex-col'>
    <div className='absolute inset-0 top-0 z-[-1] min-h-screen'>
      <LightRays
        raysOrigin='top-center-offset'
        raysColor='#68efe2'
        raysSpeed={1}
        lightSpread={0.5}
        rayLength={3}
        pulsating={false}
        fadeDistance={1}
        saturation={1}
        followMouse={false}
        mouseInfluence={0.1}
        noiseAmount={0}
        distortion={0}
      />
    </div>

    <main>
      {children}
    </main>

    </body>
    </html>
  )
}
