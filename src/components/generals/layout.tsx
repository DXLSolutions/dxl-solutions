
import type { FC, ReactNode } from 'react'
import type { LayoutProps } from '@/types'

import { useRouter } from 'next/router'
import { Header } from '@/components/generals/header'
import { Footer } from '@/components/generals/footer'
import { useOffscreen } from '@/hooks/use-offscreen'

export const Layout: FC<LayoutProps> = ({ children }): ReactNode => {
    const { asPath } = useRouter()

    useOffscreen('#main > *, footer, [data-pausable]', asPath.split(/[?#]/)[0])

    return (
        <div className='relative flex min-h-screen flex-col overflow-x-clip'>
            <a
                href='#main'
                className='fixed left-4 top-4 z-[130] -translate-y-24 bg-ignition px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-transform focus:translate-y-0'
            >
                Skip to content
            </a>

            <Header />

            <main id='main' tabIndex={-1} className='flex-1 outline-none'>
                {children}
            </main>

            <Footer />

        </div>
    )
}
