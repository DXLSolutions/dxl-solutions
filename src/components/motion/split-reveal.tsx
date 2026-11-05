import type { FC, ReactNode } from 'react'

import { Fragment } from 'react'
import { motion, stagger } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'

type SplitTag = 'h1' | 'h2' | 'h3' | 'p' | 'span'

const motionTags = {
    h1: motion.h1,
    h2: motion.h2,
    h3: motion.h3,
    p: motion.p,
    span: motion.span
}

interface SplitRevealProps {
    text: string
    as?: SplitTag
    className?: string
    delay?: number
    interval?: number
    play?: boolean
    accents?: Record<string, string>
}

const wordKey = (word: string): string => word.toLowerCase().replace(/[^a-z0-9]/g, '')

/* Headline reveal: every word rises out of its own mask. Use "\n" in text for deliberate line breaks. */
export const SplitReveal: FC<SplitRevealProps> = ({
    text,
    as = 'h2',
    className,
    delay = 0,
    interval = 0.055,
    play,
    accents = {}
}): ReactNode => {
    const Tag = motionTags[as] as typeof motion.h2
    const controlled = typeof play === 'boolean'
    const lines = text.split('\n')

    return (
        <Tag
            className={className}
            initial='hidden'
            animate={controlled ? (play ? 'show' : 'hidden') : undefined}
            whileInView={controlled ? undefined : 'show'}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            variants={{
                hidden: {},
                show: { transition: { delayChildren: stagger(interval, { startDelay: delay }) } }
            }}
        >
            <span className='sr-only'>
                {lines.join(' ')}
            </span>

            <span aria-hidden>
                {lines.map((line, lineIndex) => (
                    <span key={lineIndex} className='block'>
                        {line.split(' ').filter(Boolean).map((word, wordIndex) => (
                            <Fragment key={wordIndex}>
                                <span className='-mb-[0.16em] -mt-[0.06em] inline-block overflow-hidden pb-[0.16em] pt-[0.06em] align-top'>
                                    <motion.span
                                        className={cn('inline-block origin-bottom-left', accents[wordKey(word)])}
                                        variants={{
                                            hidden: { y: '120%', rotate: 6 },
                                            show: { y: '0%', rotate: 0, transition: { duration: 1.15, ease: EASE_OUT } }
                                        }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                                {' '}
                            </Fragment>
                        ))}
                    </span>
                ))}
            </span>
        </Tag>
    )
}
