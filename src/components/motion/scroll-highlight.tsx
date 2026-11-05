import type { FC, ReactNode } from 'react'
import type { MotionValue } from 'motion/react'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'

interface ScrollHighlightProps {
    text: string
    className?: string
    accents?: string[]
}

interface HighlightWordProps {
    word: string
    progress: MotionValue<number>
    range: [number, number]
    accent: boolean
}

const wordKey = (word: string): string => word.toLowerCase().replace(/[^a-z0-9]/g, '')

const HighlightWord: FC<HighlightWordProps> = ({ word, progress, range, accent }): ReactNode => {
    const opacity = useTransform(progress, range, [0.14, 1])

    return (
        <>
            <motion.span
                className={cn('inline-block', accent && 'text-ignition')}
                style={{ opacity }}
            >
                {word}
            </motion.span>
            {' '}
        </>
    )
}

/* Paragraph whose words light up one by one as it scrolls through the viewport. */
export const ScrollHighlight: FC<ScrollHighlightProps> = ({ text, className, accents = [] }): ReactNode => {
    const ref = useRef<HTMLParagraphElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
    const words = text.split(' ').filter(Boolean)
    const accentKeys = accents.map(wordKey)

    return (
        <p ref={ref} className={className}>
            <span className='sr-only'>
                {text}
            </span>

            <span aria-hidden>
                {words.map((word, index) => (
                    <HighlightWord
                        key={index}
                        word={word}
                        progress={scrollYProgress}
                        range={[index / words.length, (index + 1) / words.length]}
                        accent={accentKeys.includes(wordKey(word))}
                    />
                ))}
            </span>
        </p>
    )
}
