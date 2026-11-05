import type { FC, ReactNode } from 'react'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

type CursorVariant = 'default' | 'hover' | 'label' | 'hidden'

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor]'
const TEXT_ENTRY = 'input, textarea, select, [contenteditable="true"]'

export const Cursor: FC = (): ReactNode => {
    const [enabled, setEnabled] = useState(false)
    const [visible, setVisible] = useState(false)
    const [variant, setVariant] = useState<CursorVariant>('default')
    const [label, setLabel] = useState('')
    const x = useMotionValue(-100)
    const y = useMotionValue(-100)
    const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.45 })
    const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.45 })

    useEffect(() => {
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)')

        if (!fine.matches) return

        setEnabled(true)

        const handleMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return

            x.set(event.clientX)
            y.set(event.clientY)
            setVisible(true)
        }

        const handleOver = (event: PointerEvent) => {
            const element = event.target instanceof Element ? event.target : null

            if (!element) return

            if (element.closest(TEXT_ENTRY)) {
                setVariant('hidden')
                setLabel('')
                return
            }

            const interactive = element.closest(INTERACTIVE)
            const text = interactive?.getAttribute('data-cursor') ?? ''

            if (text) {
                setVariant('label')
                setLabel(text)
            }
            else if (interactive) {
                setVariant('hover')
                setLabel('')
            }
            else {
                setVariant('default')
                setLabel('')
            }
        }

        const handleLeave = () => setVisible(false)

        window.addEventListener('pointermove', handleMove, { passive: true })
        document.addEventListener('pointerover', handleOver, { passive: true })
        document.documentElement.addEventListener('pointerleave', handleLeave)

        return () => {
            window.removeEventListener('pointermove', handleMove)
            document.removeEventListener('pointerover', handleOver)
            document.documentElement.removeEventListener('pointerleave', handleLeave)
        }
    }, [x, y])

    if (!enabled) return null

    const size = variant === 'label' ? 92 : variant === 'hover' ? 46 : 10

    return (
        <motion.div
            aria-hidden
            className='pointer-events-none fixed left-0 top-0 z-[110] will-change-transform'
            style={{ x: springX, y: springY }}
        >
            <motion.div
                className='flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full'
                initial={false}
                animate={{
                    width: size,
                    height: size,
                    opacity: visible && variant !== 'hidden' ? 1 : 0,
                    backgroundColor: variant === 'label' ? 'rgba(255, 56, 0, 1)' : variant === 'hover' ? 'rgba(244, 238, 229, 0)' : 'rgba(244, 238, 229, 1)',
                    borderColor: variant === 'hover' ? 'rgba(244, 238, 229, 0.9)' : 'rgba(244, 238, 229, 0)'
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.6 }}
                style={{ borderWidth: 1, borderStyle: 'solid', mixBlendMode: variant === 'label' ? 'normal' : 'difference' }}
            >
                {variant === 'label' && (
                    <span className='whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-void'>
                        {label}
                    </span>
                )}
            </motion.div>
        </motion.div>
    )
}
