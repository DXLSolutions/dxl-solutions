import type { FC, ReactNode } from 'react'

import { animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT, EASE_OUT, EASE_SOFT } from '@/lib/motion'
import { useIntro } from '@/components/motion/intro'
import { useSmoothScroll } from '@/components/motion/smooth-scroll'

import {
    Asterisk,
    LogoLockup,
    SLTag,
    SolutionsWordmark
} from '@/components/generals/logo'

type Phase = 'loading' | 'ignite' | 'exit' | 'done'

const SESSION_KEY = 'dxl-launch-seen'

/* First visit of a session: about 2.1s from the first count to the page being revealed. It was about 3.5s. */
const COUNT_SECONDS = 0.9
const IGNITE_MS = 400
const EXIT_SECONDS = 0.8

/* The ignition panel and everything in it settle within IGNITE_MS, so the full state is seen before the exit. */
const PANEL_SECONDS = 0.35
const LOGO = { duration: 0.35, delay: 0.05 }
const WORDMARK = { duration: 0.3, delay: 0.1 }

const readSeen = (): boolean => {
    try {
        return window.sessionStorage.getItem(SESSION_KEY) === '1'
    }
    catch {
        return false
    }
}

const writeSeen = (): void => {
    try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
    }
    catch {
        // Storage can be unavailable in private browsing; the intro simply plays again.
    }
}

export const Preloader: FC = (): ReactNode => {
    const { completeIntro } = useIntro()
    const lenis = useSmoothScroll()
    const [phase, setPhase] = useState<Phase>('loading')
    const [count, setCount] = useState(0)
    const [fast, setFast] = useState(false)

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (reduce || readSeen()) {
            setFast(true)
            setCount(100)
            setPhase('exit')
            return
        }
 const controls = animate(0, 100, {
            duration: COUNT_SECONDS,
            ease: EASE_SOFT,
            onUpdate: value => setCount(Math.round(value)),
            onComplete: () => setPhase('ignite')
        })

        return () => controls.stop()
    }, [])

    useEffect(() => {
        if (phase !== 'ignite') return

        const id = window.setTimeout(() => setPhase('exit'), IGNITE_MS)

        return () => window.clearTimeout(id)
    }, [phase])

    useEffect(() => {
        if (phase !== 'exit') return

        writeSeen()
        completeIntro()
    }, [phase, completeIntro])

    useEffect(() => {
        if (!lenis) return

        if (phase === 'loading' || phase === 'ignite') lenis.stop()
        else lenis.start()
    }, [lenis, phase])

    if (phase === 'done') return null

    const digits = String(count).padStart(3, '0')
    const ignited = phase === 'ignite' || (phase === 'exit' && !fast)

    return (
        <motion.div
            aria-hidden
            className='preloader-failsafe fixed inset-0 z-[100] touch-none overflow-hidden bg-void text-bone'
            initial={{ y: '0%' }}
            animate={phase === 'exit' ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: fast ? 0.7 : EXIT_SECONDS, ease: EASE_IN_OUT, delay: fast ? 0.05 : 0 }}
            onAnimationComplete={() => {
                if (phase === 'exit') setPhase('done')
            }}
        >
            <div className='blueprint-grid edge-fade-radial absolute inset-0' />

            <div className='shell relative flex items-start justify-between pt-6 md:pt-8'>
                <LogoLockup className='h-auto w-24 md:w-28' />

                <div className='text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ash'>
                    <p>
                        Concept - 001
                    </p>
                    <p>
                        System - 002
                    </p>
                </div>
            </div>
            <div className='shell absolute inset-x-0 top-1/2 -translate-y-1/2'>
                <p className='max-w-sm font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-bone/70'>
                    A design and development studio for brands that intend to go further.
                </p>
            </div>

            <div className='shell absolute inset-x-0 bottom-0 pb-6 md:pb-10'>
                <div className='mb-5 flex items-end justify-between gap-6'>
                    <p className='font-mono text-[clamp(5rem,19vw,15rem)] font-extrabold leading-[0.78] tracking-[-0.06em] tabular-nums'>
                        {digits}
                    </p>

                    <div className='flex items-center gap-3 pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                        <Asterisk className='size-4 animate-spin-slow text-ignition' />
                        <span className='hidden sm:inline'>
                            Launch sequence
                        </span>
                    </div>
                </div>

                <div className='relative h-px w-full bg-bone/15'>
                    <div
                        className='absolute inset-y-0 left-0 bg-ignition'
                        style={{ width: `${count}%` }}
                    />
                </div>

                <div className='mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                    <span>
                        Initiating
                    </span>
                    <span>
                        {phase === 'loading' ? 'Systems check' : 'Ignition'}
                    </span>
                </div>
            </div>

            <motion.div
                className='absolute inset-0 flex items-center justify-center bg-ignition'
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: ignited ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
                transition={{ duration: PANEL_SECONDS, ease: EASE_IN_OUT }}
            >
                <div className='flex flex-col items-center gap-[clamp(1.25rem,3vw,2.5rem)]'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                        animate={ignited ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.7, rotate: -8 }}
                        transition={{ ...LOGO, ease: EASE_OUT }}
                    ><SLTag
                            letters='fill-ignition'
                            asteriskClassName={cn(
                                'transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
                                ignited ? 'rotate-0' : '-rotate-[120deg]'
                            )}
                            className='h-auto w-[clamp(6.5rem,20vw,13rem)] text-ink'
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={ignited ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{ ...WORDMARK, ease: EASE_OUT }}
                    >
                        <SolutionsWordmark className='text-[clamp(2.2rem,9vw,8rem)] tracking-[-0.04em] text-bone' />
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    )
}