import { useEffect } from 'react'

const SETTLE_MS = 200

/*
 * Lets the browser skip rendering the matching sections while they are off screen. The CSS lives next
 * to `data-skip` in globals.css and only applies together with `data-offscreen` (see useOffscreen), so a
 * section on screen is never contained or clipped.
 *
 * Each section keeps its measured content height in --skip-height, so the page length, anchor links and
 * scroll positions do not move when a section is skipped.
 */
export const useSkipSections = (selector: string): void => {
    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>(selector)
        let width = window.innerWidth
        let timer = 0
        let active = true

        const observer = new ResizeObserver(entries => {
            entries.forEach(entry => {
                (entry.target as HTMLElement).style.setProperty('--skip-height', `${entry.contentRect.height}px`)
            })
        })

        const release = () => sections.forEach(section => section.removeAttribute('data-skip'))

        const skip = () => {
            if (active) sections.forEach(section => section.setAttribute('data-skip', ''))
        }

        /* A new width changes section heights, so lay everything out again before skipping. */
        const handleResize = () => {
            /* On phones the address bar changes only the height, in the middle of a scroll. */
            if (window.innerWidth === width && !window.matchMedia('(pointer: fine)').matches) return

            width = window.innerWidth
            release()
            window.clearTimeout(timer)
            timer = window.setTimeout(skip, SETTLE_MS)
        }

        sections.forEach(section => observer.observe(section))
        window.addEventListener('resize', handleResize)

        /* Late fonts change text heights, so the first skip waits for them. */
        document.fonts.ready.then(() => {
            if (active) timer = window.setTimeout(skip, SETTLE_MS)
        })

        return () => {
            active = false
            window.clearTimeout(timer)
            window.removeEventListener('resize', handleResize)
            observer.disconnect()
            release()
            sections.forEach(section => section.style.removeProperty('--skip-height'))
        }
    }, [selector])
}
