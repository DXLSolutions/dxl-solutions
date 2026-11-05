import type { FC, ReactNode } from 'react'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface ScrambleTextProps {
    text: string
    className?: string
    duration?: number
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>+#='
const FRAME = 32

/*
 * Mono label that decodes itself when it scrolls into view: letters cycle through random glyphs
 * and lock in from left to right. The server and first render show the real text, so it is
 * hydration safe, and screen readers only ever hear the real text.
 */
export const ScrambleText: FC<ScrambleTextProps> = ({ text, className, duration = 900 }): ReactNode => {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
    const reduce = useReducedMotion()
    const [output, setOutput] = useState(text)

    useEffect(() => {
        if (!inView || reduce) return

        const total = Math.max(1, Math.round(duration / FRAME))
        let frame = 0

        const id = window.setInterval(() => {
            frame += 1
            const settled = (frame / total) * text.length

            setOutput(Array.from(text).map((char, index) => {
                if (char === ' ' || index < settled) return char

                return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            }).join(''))

            if (frame >= total) {
                window.clearInterval(id)
                setOutput(text)
            }
        }, FRAME)

        return () => window.clearInterval(id)
    }, [inView, reduce, text, duration])

    return (
        <span ref={ref} className={className}>
            <span className='sr-only'>
                {text}
            </span>
            <span aria-hidden>
                {output}
            </span>
        </span>
    )
}