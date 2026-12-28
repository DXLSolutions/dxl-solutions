/* Glides to a position with the browser's own smooth scroll, or jumps for visitors who prefer less motion. */
export const scrollToTop = (top: number): void => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}
