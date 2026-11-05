import type { FC, ReactNode } from 'react'

import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { EASE_OUT } from '@/lib/motion'
import { usePageReady } from '@/components/motion/page-transition'
import { ButtonLink } from '@/components/generals/button-link'
import { whatsappLink } from '@/constants/site'

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll
} from 'motion/react'

const HIDDEN_ON = ['/contact', '/404', '/500']

/*
 * A floating glass dock for touch screens (hidden from lg up): it slides in once the visitor has
 * scrolled past the first screen, offers the brief form and WhatsApp, and slides away again
 * near the footer and on the contact page, where it would only repeat what is already there.
 */
export const MobileDock: FC = (): ReactNode => {
    const router = useRouter()
    const ready = usePageReady()
    const { scrollY } = useScroll()
    const [show, setShow] = useState(false)
    const touch = useRef(false)
    const end = useRef(0)

    /* The page length is measured when it changes, never inside the scroll handler, which would force a layout on every frame. */
    useEffect(() => {
        const query = window.matchMedia('(max-width: 1023.98px)')
        const measure = () => {
            touch.current = query.matches
            end.current = document.documentElement.scrollHeight - window.innerHeight
        }
        const observer = new ResizeObserver(measure)

        measure()
        observer.observe(document.body)
        query.addEventListener('change', measure)
        window.addEventListener('resize', measure)

        return () => {
            observer.disconnect()
            query.removeEventListener('change', measure)
            window.removeEventListener('resize', measure)
        }
    }, [])

    useMotionValueEvent(scrollY, 'change', latest => {
        if (!touch.current) return

        setShow(latest > window.innerHeight * 0.85 && latest < end.current - 560)
    })
    const visible = ready && show && !HIDDEN_ON.includes(router.pathname)

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className='fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden'
                    initial={{ y: '130%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '130%', opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE_OUT }}
                >
                    <div className='relative mx-auto flex max-w-md items-center gap-2 overflow-hidden border border-bone/15 bg-void/80 p-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl'>
                        <span aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-px origin-left animate-build-x bg-ignition' />

                        <span className='flex items-center gap-2 pl-2 pr-1 font-mono text-[10px] uppercase leading-tight tracking-[0.18em] text-ash'>
                            <span aria-hidden className='relative flex size-2 shrink-0'>
                                <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                                <span className='relative size-2 rounded-full bg-ignition' />
                            </span>
                            <span className='hidden min-[380px]:inline'>
                                Taking
                                <br />
                                new briefs
                            </span>
                        </span>

                        <ButtonLink href='/contact' size='md' className='flex-1'>
                            Start a project
                        </ButtonLink>

                        <a
                            href={whatsappLink}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Message us on WhatsApp (opens in a new tab)'
                            className='flex size-12 shrink-0 items-center justify-center border border-bone/20 text-bone transition-[scale,background-color,color] duration-300 active:scale-95 active:bg-bone active:text-void'
                        >
                            <MessageCircle aria-hidden className='size-5' />
                        </a>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
