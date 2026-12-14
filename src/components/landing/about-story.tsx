import type { FC, ReactNode } from 'react'
import { Tilt } from '@/components/motion/tilt'
import { Reveal } from '@/components/motion/reveal'
import { SplitReveal } from '@/components/motion/split-reveal'
import { PointerGlow } from '@/components/motion/pointer-glow'
import { ScrambleText } from '@/components/motion/scramble-text'
import { ScrollHighlight } from '@/components/motion/scroll-highlight'
import { WorldClocks } from '@/components/generals/world-clocks'
import { SectionLabel } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { siteConfig } from '@/constants/site'

const STORY = [
    "DXL built its own identity, platforms and marketing in house. Doing that work for ourselves gave us a team that understands how brand, product and growth connect, because we had to make them connect.",
    "DXL Solutions makes that team available to founders and established companies that want one accountable partner rather than a chain of freelancers and agencies.",
    "Karachi is home. Our working hours overlap fully with the Gulf and cover most of the UK day, and clients in the US get planned, clear updates with overlap where it matters."
]

const [LATITUDE, LONGITUDE] = siteConfig.coordinates.split(', ')

/*
 * Who we are: the story lights up word by word as it is read, beside a sticky coordinates
 * card that tilts toward the pointer, runs a radar sweep and decodes its coordinates.
 */
export const AboutStory: FC = (): ReactNode => {
    return (
        <section id='who-we-are' className='relative py-28 md:py-48'>
            <div className='shell grid gap-16 lg:grid-cols-12'>
                <div className='lg:col-span-7'>
                    <Reveal y={16}>
                        <SectionLabel index='02' label="Who we are" scramble />
                    </Reveal>

                    <SplitReveal
                        as='h2'
                        text="Part of DXL. Karachi based. Working worldwide."
                        accents={{ worldwide: 'text-ignition' }}
                        className='mt-7 text-[clamp(2.4rem,5.2vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]'
                    />

                    <div className='mt-10 grid max-w-2xl gap-8'>
                        {STORY.map(paragraph => (
                            <ScrollHighlight
                                key={paragraph}
                                text={paragraph}
                                accents={['karachi']}
                                className='text-lg leading-relaxed text-bone md:text-xl'
                            />
                        ))}
                    </div>
                </div>

                <div className='lg:col-span-5'>
                    <Reveal scale={0.94} y={30} className='lg:sticky lg:top-28'>
                        <Tilt className='group chamfer relative overflow-hidden bg-graphite p-7 [--chamfer:24px] md:p-9' max={6}>
                            <div aria-hidden className='blueprint-grid pointer-events-none absolute inset-0 [--grid-size:40px]' />
                            <PointerGlow size={380} />
                             <div aria-hidden className='pointer-events-none absolute -right-20 -top-20 size-64'>
                                <span
                                    className='absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,rgba(255,56,0,0.4),rgba(255,56,0,0)_24%,transparent)]'
                                    style={{ animationDuration: '5s' }}
                                />
                                <span className='absolute inset-0 animate-ping-soft rounded-full border border-ignition/40' />
                                <span className='absolute inset-10 animate-ping-soft rounded-full border border-ignition/30' style={{ animationDelay: '0.8s' }} />
                                <span className='absolute inset-[6.5rem] rounded-full bg-ignition shadow-[0_0_40px_10px_rgba(255,56,0,0.45)]' />
                            </div>

                            <div className='relative'>
                                <p className='flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    <Asterisk className='size-3 animate-spin-slow text-ignition' />
                                    Coordinates
                                </p>

                                <p className='mt-8 font-mono text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]'>
                                    <ScrambleText text={LATITUDE} duration={1200} />
                                    <br />
                                    <ScrambleText text={LONGITUDE} duration={1600} />
                                </p>

                                <p className='mt-3 text-bone/70'>
                                    {siteConfig.location}
                                </p>

                                <WorldClocks className='mt-10 sm:grid-cols-2' />
                            </div>
                        </Tilt>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
