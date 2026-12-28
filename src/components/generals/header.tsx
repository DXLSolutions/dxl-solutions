import type { FC, ReactNode } from 'react'

import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT, EASE_OUT } from '@/lib/motion'
import { RollText } from '@/components/motion/roll-text'
import { ButtonLink } from '@/components/generals/button-link'
import { ThemeToggle } from '@/components/generals/theme-toggle'
import { Asterisk, SLTag } from '@/components/generals/logo'
import { formatTime, useNow } from '@/hooks/use-now'

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll
} from 'motion/react'

import {
    TransitionLink,
    usePageReady
} from '@/components/motion/page-transition'

import {
    emailLink,
    mainNav,
    siteConfig,
    whatsappLink
} from '@/constants/site'

const isActive = (pathname: string, href: string): boolean => {
    if (href === '/') return pathname === '/'

    return pathname === href || pathname.startsWith(`${href}/`)
}

export const Header: FC = (): ReactNode => {
    const router = useRouter()
    const ready = usePageReady()
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const pathname = router.pathname === '/services/[slug]' ? router.asPath.split(/[?#]/)[0] : router.pathname

    useMotionValueEvent(scrollY, 'change', latest => {
        const previous = scrollY.getPrevious() ?? 0

        setScrolled(latest > 24)

        if (menuOpen) return

        setHidden(latest > previous && latest > 220)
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

        root.style.overflow = 'hidden'
        window.addEventListener('keydown', close)
        const frame = window.requestAnimationFrame(() => {
            document.querySelector<HTMLAnchorElement>('#mobile-menu a')?.focus()
        })

        return () => {
            window.cancelAnimationFrame(frame)
            root.style.overflow = ''
            window.removeEventListener('keydown', close)
            menuButtonRef.current?.focus()
        }
    }, [menuOpen])

    const visible = ready && (!hidden || menuOpen)

    return (
        <>
            <motion.header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
                    scrolled && !menuOpen ? 'border-border bg-void/75 backdrop-blur-xl' : 'border-transparent bg-transparent'
                )}
                /* Slides in after the intro only. Every page mounts its own header, so it must not replay on each click. */
                initial={ready ? false : { y: '-100%' }}
                animate={{ y: visible ? '0%' : '-100%' }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
            >
                <div className='shell flex h-20 items-center justify-between gap-6 md:h-24'>
                    <TransitionLink
                        href='/'
                        aria-label={`${siteConfig.name} home`}
                        className='group relative z-10 -m-2 block p-2 text-bone'
                    >
                        <SLTag
                            tone='ignition'
                            letters='fill-ink'
                            /* DXL CHANGE: logo ka asterisk ghoomta hai (sirf ye ek line) */ asteriskClassName='animate-spin-slow'
                            className='h-8 w-auto md:h-9'
                        />
                    </TransitionLink>

                    <nav aria-label='Main' className='hidden md:block'>
                        <ul className='flex items-center gap-1'>
                            {mainNav.filter(item => item.href !== '/contact').map(item => {
                                const active = isActive(pathname, item.href)

                                return (
                                    <li key={item.href}>
                                        <TransitionLink
                                            href={item.href}
                                            aria-current={active ? 'page' : undefined}
                                            className={cn(
                                                'group flex items-center gap-2 px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300',
                                                active ? 'text-bone' : 'text-bone/55 hover:text-bone'
                                            )}
                                        >
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    'size-1.5 bg-ignition transition-transform duration-300',
                                                    active ? 'scale-100' : 'scale-0 group-hover:scale-100'
                                                )}
                                            />
                                            <RollText text={item.label} />
                                        </TransitionLink>
                                    </li>
                                )
                            })}
                        </ul>
                    </nav>

                    <div className='flex items-center gap-2 md:gap-4'>
                        <ThemeToggle className='relative z-10' />

                        <div className='hidden md:block'>
                            <ButtonLink href='/contact' size='sm' magnetic>
                                Start a project
                            </ButtonLink>
                        </div>

                        <button
                            ref={menuButtonRef}
                            type='button'
                            aria-expanded={menuOpen}
                            aria-controls='mobile-menu'
                            onClick={() => setMenuOpen(open => !open)}
                            className='relative z-10 flex h-11 items-center gap-3 border border-bone/25 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-bone md:hidden'
                        >
                            <span>
                                {menuOpen ? 'Close' : 'Menu'}
                            </span>
                            <span aria-hidden className='relative block h-2.5 w-4'>
                                <span
                                    className={cn(
                                        'absolute left-0 h-px w-4 bg-current transition-all duration-500',
                                        menuOpen ? 'top-1/2 rotate-45' : 'top-0'
                                    )}
                                />
                                <span
                                    className={cn(
                                        'absolute left-0 h-px w-4 bg-current transition-all duration-500',
                                        menuOpen ? 'top-1/2 -rotate-45' : 'top-full'
                                    )}
                                />
                            </span>
                        </button>
                    </div>
                </div>
            </motion.header>

            <MobileMenu
                open={menuOpen}
                pathname={pathname}
                onClose={() => setMenuOpen(false)}
            />
        </>
    )
}

interface MobileMenuProps {
    open: boolean
    pathname: string
    onClose: () => void
}

/* Live studio time for the menu footer, ticking from mount so it stays hydration safe. */
const MenuClock: FC = (): ReactNode => {
    const now = useNow(1000)

    return (
        <span className='tabular-nums text-bone'>
            {now ? formatTime(now, 'Asia/Karachi', true) : '--:--:--'}
        </span>
    )
}

const MobileMenu: FC<MobileMenuProps> = ({ open, pathname, onClose }): ReactNode => {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    id='mobile-menu'
                    role='dialog'
                    aria-modal='true'
                    aria-label='Menu'
                    className='fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-void md:hidden'
                    initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                    transition={{ duration: 0.75, ease: EASE_IN_OUT }}
                >
                    <div aria-hidden className='blueprint-grid absolute inset-0 opacity-70' />
                    <div aria-hidden className='absolute -right-24 bottom-24 size-[28rem] rounded-full bg-ignition/25 blur-[110px]' />

                    <motion.div
                        aria-hidden
                        className='pointer-events-none absolute -right-[18vw] top-[18%] w-[78vw] max-w-[520px]'
                        initial={{ opacity: 0, x: 60, rotate: -6 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        transition={{ duration: 1, delay: 0.25, ease: EASE_OUT }}
                    >
                        <SLTag tone='graphite' className='h-auto w-full' />
                    </motion.div>

                    <nav aria-label='Mobile' className='shell relative flex flex-1 flex-col justify-center pb-8 pt-28'>
                        <ul>
                            {mainNav.map((item, index) => {
                                const active = isActive(pathname, item.href)

                                return (
                                    <li key={item.href} className='overflow-hidden border-b border-border'>
                                        <motion.div
                                            initial={{ y: '100%' }}
                                            animate={{ y: '0%' }}
                                            exit={{ y: '100%' }}
                                            transition={{ duration: 0.8, delay: 0.18 + index * 0.07, ease: EASE_OUT }}
                                        >
                                            <TransitionLink
                                                href={item.href}
                                                onClick={onClose}
                                                aria-current={active ? 'page' : undefined}
                                                className='flex items-baseline justify-between py-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-x-2'
                                            >
                                                <span /* DXL CHANGE: naya font (sirf ye ek line) */ className={cn('font-heading text-[clamp(2.6rem,12vw,4rem)] font-semibold leading-none tracking-[-0.045em] transition-colors duration-300 active:text-ignition', active ? 'text-ignition' : 'text-bone')}>
                                                    {item.label}
                                                </span>
                                                <span className='font-mono text-[11px] tracking-[0.2em] text-ash'>
                                                    0{index + 1}
                                                </span>
                                            </TransitionLink>
                                        </motion.div>
                                    </li>
                                )
                            })}
                        </ul>
                    </nav>

                    <motion.div
                        className='shell relative grid gap-6 pb-10'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT }}
                    >
                        <div className='flex flex-col gap-2 font-mono text-[12px] uppercase tracking-[0.16em]'>
                            <a href={emailLink} className='text-bone'>
                                {siteConfig.email}
                            </a>
                            <a href={whatsappLink} target='_blank' rel='noopener noreferrer' className='text-bone'>
                                WhatsApp {siteConfig.whatsappDisplay}
                            </a>
                        </div>

                        <p className='flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                            <Asterisk className='size-3 animate-spin-slow text-ignition' />
                            Based in Karachi. Working worldwide.
                        </p>

                        <p className='flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                            <span aria-hidden className='relative flex size-2'>
                                <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                                <span className='relative size-2 rounded-full bg-ignition' />
                            </span>
                            Karachi now
                            <MenuClock />
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
