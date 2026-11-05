import '@/styles/globals.css'

import type { FC, ReactNode } from 'react'
import type { AppProps } from 'next/app'

import Head from 'next/head'
import localFont from 'next/font/local'
import { MotionConfig } from 'motion/react'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { Cursor } from '@/components/motion/cursor'
import { IntroProvider } from '@/components/motion/intro'
import { Preloader } from '@/components/motion/preloader'
import { ScrollProgress } from '@/components/motion/scroll-progress'
import { TransitionProvider } from '@/components/motion/page-transition'
import { SmoothScrollProvider } from '@/components/motion/smooth-scroll'

const sans = Archivo({
    subsets: ['latin'],
    axes: ['wdth'],
    display: 'swap'
})

const mono = JetBrains_Mono({
    subsets: ['latin'],
    display: 'swap'
})

/* Montech V02, the owner's display face: an all caps monospaced sans for headings and big display type. */
const heading = localFont({
    src: [
        { path: '../fonts/montech/montech-v02-regular.otf', weight: '400', style: 'normal' },
        { path: '../fonts/montech/montech-v02-medium.otf', weight: '500', style: 'normal' },
        { path: '../fonts/montech/montech-v02-semibold.otf', weight: '600', style: 'normal' },
        { path: '../fonts/montech/montech-v02-bold.otf', weight: '700', style: 'normal' }
    ],
    display: 'swap'
})

const fontVariables = `:root{--font-app-sans:${sans.style.fontFamily};--font-app-mono:${mono.style.fontFamily};--font-app-heading:${heading.style.fontFamily}}`

const App: FC<AppProps> = ({ Component, pageProps }): ReactNode => {
    return (
        <div className='h-full font-sans'>
            <Head>
                <style dangerouslySetInnerHTML={{ __html: fontVariables }} />
                <meta name='viewport' content='width=device-width, initial-scale=1, viewport-fit=cover' />
            </Head>

            <MotionConfig reducedMotion='user'>
                <SmoothScrollProvider>
                    <IntroProvider>
                        <TransitionProvider>
                            <Component {...pageProps} />

                            <Preloader />
                            <ScrollProgress />
                            <Cursor />
                            <div aria-hidden className='grain-overlay' />
                        </TransitionProvider>
                    </IntroProvider>
                </SmoothScrollProvider>
            </MotionConfig>
        </div>
    )
}

export default App