import type { FC, ReactNode } from 'react'

import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { useSmoothScroll } from '@/components/motion/smooth-scroll'
import { SLTag } from '@/components/generals/logo'
import { ThemeToggle } from '@/components/generals/theme-toggle'

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll
} from 'motion/react'

import { TransitionLink } from '@/components/motion/page-transition'

import {
    emailLink,
    mainNav,
    siteConfig
} from '@/constants/site'

const isActive = (pathname: string, href: string): boolean => {
    if (href === '/') return pathname === '/'

    return pathname === href || pathname.startsWith(`${href}/`)
}

/*
 * The whole header: the mark, four words and the day and night switch. Nothing else.
 * It steps out of the way while you scroll down and comes back when you scroll up.
 */
export const Header: FC = (): ReactNode => {
    const router = useRouter()
    const lenis = useSmoothScroll()
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = router.pathname === '/services/[slug]' ? router.asPath.split(/[?#]/)[0] : router.pathname

    useMotionValueEvent(scrollY, 'change', latest => {
        const previous = scrollY.getPrevious() ?? 0

        setScrolled(latest > 24)

        if (menuOpen) return

        setHidden(latest > previous && latest > 240)
    })

    useEffect(() => {
        setMenuOpen(false)
    }, [router.asPath])

    useEffect(() => {
        if (!menuOpen) return

        const root = document.documentElement
        const close = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false)
        }

        lenis?.stop()
        root.style.overflow = 'hidden'
        window.addEventListener('keydown', close)

        return () => {
            lenis?.start()
            root.style.overflow = ''
            window.removeEventListener('keydown', close)
        }
    }, [menuOpen, lenis])

    return (
        <>
            <motion.header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
                    scrolled && !menuOpen ? 'bg-void/85 backdrop-blur-md' : 'bg-transparent'
                )}
                initial={false}
                animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
            >
                <div className='shell flex h-20 items-center justify-between md:h-24'>
                    <TransitionLink
                        href='/'
                        aria-label={`${siteConfig.name} home`}
                        className='relative z-10 -m-2 block p-2 text-bone'
                    >
                        <SLTag tone='ignition' letters='fill-ink' className='h-7 w-auto' />
                    </TransitionLink>

                    <div className='flex items-center gap-2 md:gap-8'>
                        <nav aria-label='Main' className='hidden md:block'>
                            <ul className='flex items-center gap-8'>
                                {mainNav.map(item => {
                                    const active = isActive(pathname, item.href)

                                    return (
                                        <li key={item.href}>
                                            <TransitionLink
                                                href={item.href}
                                                aria-current={active ? 'page' : undefined}
                                                className={cn(
                                                    'text-[15px] transition-colors duration-300',
                                                    active ? 'text-bone' : 'text-bone/55 hover:text-bone'
                                                )}
                                            >
                                                {item.label}
                                            </TransitionLink>
                                        </li>
                                    )
                                })}
                            </ul>
                        </nav>

                        <ThemeToggle className='relative z-10 -mr-2 md:mr-0' />

                        <button
                            type='button'
                            aria-expanded={menuOpen}
                            aria-controls='mobile-menu'
                            onClick={() => setMenuOpen(open => !open)}
                            className='relative z-10 -mr-2 h-10 px-2 text-[15px] text-bone md:hidden'
                        >
                            {menuOpen ? 'Close' : 'Menu'}
                        </button>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id='mobile-menu'
                        role='dialog'
                        aria-modal='true'
                        aria-label='Menu'
                        data-lenis-prevent
                        className='fixed inset-0 z-40 flex flex-col overflow-y-auto bg-void md:hidden'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                    >
                        <nav aria-label='Mobile' className='shell flex flex-1 flex-col justify-center pb-10 pt-28'>
                            <ul className='flex flex-col gap-3'>
                                {mainNav.map((item, index) => {
                                    const active = isActive(pathname, item.href)

                                    return (
                                        <motion.li
                                            key={item.href}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.05 + index * 0.05, ease: EASE_OUT }}
                                        >
                                            <TransitionLink
                                                href={item.href}
                                                onClick={() => setMenuOpen(false)}
                                                aria-current={active ? 'page' : undefined}
                                                className={cn('font-heading text-[clamp(2.4rem,11vw,3.5rem)] font-medium leading-tight', active ? 'text-bone' : 'text-bone/45')}
                                            >
                                                {item.label}
                                            </TransitionLink>
                                        </motion.li>
                                    )
                                })}
                            </ul>
                        </nav>

                        <div className='shell pb-10 text-[15px] text-bone/55'>
                            <a href={emailLink} className='text-bone'>
                                {siteConfig.email}
                            </a>
                            <p className='mt-1'>
                                {siteConfig.location}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
