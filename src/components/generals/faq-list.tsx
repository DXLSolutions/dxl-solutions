import type { FC, ReactNode } from 'react'
import type { Faq } from '@/types'

import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT } from '@/lib/motion'

interface FaqListProps {
    faqs: Faq[]
    className?: string
}

/* Accordion that keeps every answer in the page for search engines while only the open one is visible. */
export const FaqList: FC<FaqListProps> = ({ faqs, className }): ReactNode => {
    const [open, setOpen] = useState<number | null>(0)
    const baseId = useId()

    return (
        <dl className={cn('border-t border-border', className)}>
            {faqs.map((faq, index) => {
                const isOpen = open === index
                const questionId = `${baseId}-question-${index}`
                const answerId = `${baseId}-answer-${index}`

                return (
                    <div key={faq.question} className='border-b border-border'>
                        <dt>
                            <button
                                id={questionId}
                                type='button'
                                aria-expanded={isOpen}
                                aria-controls={answerId}
                                onClick={() => setOpen(isOpen ? null : index)}
                                className='group flex w-full items-center justify-between gap-6 py-6 text-left md:py-8'
                            >
                                <span className={cn('text-xl font-semibold leading-snug tracking-[-0.02em] transition-colors duration-300 md:text-2xl', isOpen ? 'text-bone' : 'text-bone/80 group-hover:text-bone')}>
                                    {faq.question}
                                </span>
                                <span
                                    aria-hidden
                                    className={cn(
                                        'flex size-10 shrink-0 items-center justify-center border transition-colors duration-500',
                                        isOpen ? 'border-ignition bg-ignition text-void' : 'border-border text-bone group-hover:border-ignition'
                                    )}
                                >
                                    <Plus className={cn('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
                                </span>
                            </button>
                        </dt>

                        <motion.dd
                            id={answerId}
                            role='region'
                            aria-labelledby={questionId}
                            inert={!isOpen}
                            className='overflow-hidden'
                            initial={false}
                            animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                            transition={{ duration: 0.55, ease: EASE_IN_OUT }}
                        >
                            <p className='max-w-3xl pb-8 pr-14 text-lg leading-relaxed text-bone/70'>
                                {faq.answer}
                            </p>
                        </motion.dd>
                    </div>
                )
            })}
        </dl>
    )
}
