import type { FC, ReactNode } from 'react'

import Lenis from 'lenis'
import { cancelFrame, frame } from 'motion/react'
import {
    createContext,
    useContext,
    useEffect,
    useState
} from 'react'

interface SmoothScrollProviderProps {
    children: ReactNode
}

type ScrollTarget = number | string | HTMLElement

interface ScrollOptions {
    offset?: number
    immediate?: boolean
}

const SmoothScrollContext = createContext<Lenis | null>(null)

export const SmoothScrollProvider: FC<SmoothScrollProviderProps> = ({ children }): ReactNode => {
    const [lenis, setLenis] = useState<Lenis | null>(null)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        /*
         * Lenis runs inside the animation library's own frame loop, so the scroll position and every
         * scroll linked layer update in the same frame. Two separate loops left parallax a frame behind
         * the page, which reads as a stutter.
         */
        const instance = new Lenis({
            lerp: 0.1,
            smoothWheel: true,
            autoRaf: false
        })

        const tick = ({ timestamp }: { timestamp: number }) => instance.raf(timestamp)

        frame.update(tick, true)
        setLenis(instance)

        return () => {
            cancelFrame(tick)
            instance.destroy()
            setLenis(null)
        }
    }, [])
     return (
        <SmoothScrollContext.Provider value={lenis}>
            {children}
        </SmoothScrollContext.Provider>
    )
}

export const useSmoothScroll = (): Lenis | null => {
    return useContext(SmoothScrollContext)
}

export const scrollToTarget = (lenis: Lenis | null, target: ScrollTarget, options: ScrollOptions = {}): void => {
    const { offset = 0, immediate = false } = options

    if (lenis) {
        lenis.scrollTo(target, { offset, immediate, force: true, duration: immediate ? undefined : 1.4 })
        return
    }

    let top = 0

    if (typeof target === 'number') top = target
    else {
        const element = typeof target === 'string' ? document.querySelector(target) : target

        if (!element) return

        top = element.getBoundingClientRect().top + window.scrollY
    }

    window.scrollTo({ top: top + offset, behavior: immediate ? 'auto' : 'smooth' })
}
