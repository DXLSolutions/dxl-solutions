import type { FC, ReactNode } from 'react'

import { Reveal } from '@/components/motion/reveal'

const NOTES = [
    "Senior from start to finish",
    "One team, one plan",
    "Built for you to own"
]

/* A short word about the studio: one paragraph and three notes, nothing more. */
export const HomeStudio: FC = (): ReactNode => {
    return (
        <section id='studio' className='shell py-32 md:py-48'>
            <div className='grid gap-10 md:grid-cols-12'>
                <Reveal className='md:col-span-3'>
                    <p className='text-[15px] text-ash'>
                        The studio
                    </p>
                </Reveal>

                <div className='md:col-span-9'>
                    <Reveal delay={0.05}>
                        <p className='max-w-[30ch] text-[clamp(1.7rem,3.4vw,3rem)] leading-[1.18] text-bone'>
                            One senior team for strategy, design, engineering and marketing. The people on the first call are the people doing the work.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <ul className='mt-16 grid gap-4 text-[15px] text-bone/65 sm:grid-cols-3'>
                            {NOTES.map(note => (
                                <li key={note} className='border-t border-border pt-4'>
                                    {note}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
