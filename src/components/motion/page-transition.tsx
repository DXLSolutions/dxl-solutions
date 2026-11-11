import type {
    AnchorHTMLAttributes,
    FC,
    MouseEvent,
    ReactNode
} from 'react'

import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT } from '@/lib/motion'
import { useIntro } from '@/components/motion/intro'
import { routeLabels } from '@/constants/site'

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState
} from 'react'

import {
    scrollToTarget,
    useSmoothScroll
} from '@/components/motion/smooth-scroll'

type TransitionPhase = 'idle' | 'cover' | 'reveal'

interface TransitionContextValue {
    phase: TransitionPhase
    navigate: (href: string) => void
}

interface TransitionProviderProps {
    children: ReactNode
}

interface TransitionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
    href: string
    children: ReactNode
}

const HEADER_OFFSET = -96

const TransitionContext = createContext<TransitionContextValue>({
    phase: 'idle',
    navigate: () => undefined
})

const nextFrame = (): Promise<void> => new Promise(resolve => window.requestAnimationFrame(() => resolve()))

const getLabel = (pathname: string): string => {
    return routeLabels[pathname] ?? routeLabels[pathname.replace(/\/$/, '')] ?? 'DXL Solutions'
}

export const TransitionProvider: FC<TransitionProviderProps> = ({ children }): ReactNode => {
    const router = useRouter()
    const lenis = useSmoothScroll()
    const [phase, setPhase] = useState<TransitionPhase>('idle')
    const [label, setLabel] = useState('')
    const pending = useRef<string | null>(null)
    const busy = useRef(false)

    const navigate = useCallback((href: string) => {
        if (busy.current) return

        const url = new URL(href, window.location.href)

        if (url.origin !== window.location.origin) {
            window.location.assign(url.toString())
            return
        }

        if (url.pathname === window.location.pathname) {
            if (url.hash) scrollToTarget(lenis, url.hash, { offset: HEADER_OFFSET })
            else scrollToTarget(lenis, 0)
            return
        }

        busy.current = true
        pending.current = `${url.pathname}${url.search}${url.hash}`
        setLabel(getLabel(url.pathname))
        setPhase('cover')
    }, [lenis])

    const handleCovered = useCallback(async () => {
        const href = pending.current

        if (!href) {
            setPhase('reveal')
            return
        }

        try {
            await router.push(href, undefined, { scroll: false })
        }
        catch {
            // A failed client navigation falls back to a full page load inside the router.
        }

        await nextFrame()
        await nextFrame()

        const hashIndex = href.indexOf('#')
        const hash = hashIndex >= 0 ? href.slice(hashIndex) : ''

        /*
         * Measure the new page before scrolling: smooth scroll still holds the old page's height until
         * resize runs, so a section further down than the old page was long would stop short of it.
         * Jump again once layout has settled, while the curtain still covers the page.
         */
        const jump = () => {
            lenis?.resize()
            scrollToTarget(lenis, 0, { immediate: true })
            if (hash && document.querySelector(hash)) scrollToTarget(lenis, hash, { offset: HEADER_OFFSET, immediate: true })
        }

        jump()
        await nextFrame()
        await nextFrame()
        jump()

        setPhase('reveal')
    }, [router, lenis])

    const handleRevealed = useCallback(() => {
        pending.current = null
        busy.current = false
        setPhase('idle')
    }, [])

    const value = useMemo(() => ({ phase, navigate }), [phase, navigate])

    return (
        <TransitionContext.Provider value={value}>
            {children}

            <Curtain
                phase={phase}
                label={label}
                onCovered={handleCovered}
                onRevealed={handleRevealed}
            />
        </TransitionContext.Provider>
    )
}

interface CurtainProps {
    phase: TransitionPhase
    label: string
    onCovered: () => void
    onRevealed: () => void
}

/* A short fade to the page colour between routes. Quiet on purpose. */
const Curtain: FC<CurtainProps> = ({ phase, onCovered, onRevealed }): ReactNode => {
    return (
        <motion.div
            aria-hidden
            className={cn('fixed inset-0 z-[90] bg-void', phase === 'idle' ? 'pointer-events-none' : 'pointer-events-auto')}
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'cover' ? 1 : 0 }}
            transition={phase === 'idle' ? { duration: 0 } : { duration: phase === 'cover' ? 0.25 : 0.35, ease: EASE_IN_OUT }}
            onAnimationComplete={() => {
                if (phase === 'cover') onCovered()
                if (phase === 'reveal') onRevealed()
            }}
        />
    )
}

export const usePageTransition = (): TransitionContextValue => {
    return useContext(TransitionContext)
}

export const usePageReady = (): boolean => {
    const { introDone } = useIntro()
    const { phase } = usePageTransition()

    return introDone && phase !== 'cover'
}

export const TransitionLink: FC<TransitionLinkProps> = ({ href, onClick, children, target, ...props }): ReactNode => {
    const { navigate } = usePageTransition()

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event)

        if (event.defaultPrevented) return
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        if (target && target !== '_self') return

        event.preventDefault()
        navigate(href)
    }

    return (
        <Link
            href={href}
            target={target}
            onClick={handleClick}
            {...props}
        >
            {children}
        </Link>
    )
}
