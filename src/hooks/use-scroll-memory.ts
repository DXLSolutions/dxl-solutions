import { useEffect } from 'react'
import Router from 'next/router'

/* Next.js gives every history entry its own key. */
const entryKey = (): string => window.history.state?.key ?? ''

/*
 * Returns to the place the visitor left when they go back or forward. The browser restores the position
 * by itself, but on a page that loads its data first (/services/[slug]) Next.js then scrolls to the top.
 *
 * The browser still handles a reload. This uses the shared Router rather than useRouter, whose value changes
 * from page to page and would clear the saved positions.
 */
export const useScrollMemory = (): void => {
    useEffect(() => {
        const positions = new Map<string, number>()
        let current = entryKey()
        let returning = false

        const save = () => positions.set(current, window.scrollY)

        /* Runs before the browser moves the page, while the old position can still be read. */
        Router.beforePopState(() => {
            save()
            returning = true

            return true
        })

        /* On a link click the history entry is still the page being left. The router sets the first key late, so read it here. */
        const handleStart = () => {
            if (returning) return

            current = entryKey()
            save()
        }

        const handleComplete = () => {
            current = entryKey()

            const top = returning ? positions.get(current) : undefined

            returning = false
            if (top !== undefined) window.scrollTo({ top, behavior: 'instant' })
        }

        const handleError = () => {
            returning = false
        }

        Router.events.on('routeChangeStart', handleStart)
        Router.events.on('hashChangeStart', handleStart)
        Router.events.on('routeChangeComplete', handleComplete)
        Router.events.on('hashChangeComplete', handleComplete)
        Router.events.on('routeChangeError', handleError)

        return () => {
            Router.beforePopState(() => true)
            Router.events.off('routeChangeStart', handleStart)
            Router.events.off('hashChangeStart', handleStart)
            Router.events.off('routeChangeComplete', handleComplete)
            Router.events.off('hashChangeComplete', handleComplete)
            Router.events.off('routeChangeError', handleError)
        }
    }, [])
}
