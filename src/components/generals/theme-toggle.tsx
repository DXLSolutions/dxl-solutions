import type { FC, ReactNode } from 'react'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'dxl-theme'

/* The theme on screen right now: a saved choice if there is one, otherwise the system setting. */
const currentTheme = (): Theme => {
    const set = document.documentElement.getAttribute('data-theme')

    if (set === 'light' || set === 'dark') return set

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const ThemeToggle: FC<{ className?: string }> = ({ className }): ReactNode => {
    const [theme, setTheme] = useState<Theme | null>(null)

    useEffect(() => {
        setTheme(currentTheme())

        const media = window.matchMedia('(prefers-color-scheme: light)')
        const follow = () => setTheme(currentTheme())

        media.addEventListener('change', follow)

        return () => media.removeEventListener('change', follow)
    }, [])

    const toggle = () => {
        const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'

        document.documentElement.setAttribute('data-theme', next)

        try {
            localStorage.setItem(STORAGE_KEY, next)
        }
        catch {
            // Private windows can refuse storage. The switch still works for this visit.
        }

        setTheme(next)
    }

    const label = theme === 'light' ? 'Switch to night mode' : 'Switch to day mode'

    return (
        <button
            type='button'
            onClick={toggle}
            aria-label={label}
            title={label}
            className={cn('group relative flex size-10 items-center justify-center text-bone/70 transition-colors duration-300 hover:text-bone', className)}
        >
            {/* One disc, half filled: it reads as day and night at once and turns over on each switch. */}
            <span
                aria-hidden
                className={cn(
                    'block size-[15px] rounded-full border border-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] [background:linear-gradient(90deg,currentColor_50%,transparent_50%)]',
                    theme === 'light' && 'rotate-180'
                )}
            />
        </button>
    )
}
