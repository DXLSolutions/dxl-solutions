import type { CSSProperties, FC, ReactNode } from 'react'
import type { ServiceSlug } from '@/types'

import { cn } from '@/lib/utils'
import { Asterisk, XMark } from '@/components/generals/logo'

import { Heart, Play, Repeat2 } from 'lucide-react'

interface VisualProps {
    className?: string
}

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

/* Browser window that assembles itself while a cursor tours and clicks the call to action. */
const WebVisual: FC<VisualProps> = ({ className }): ReactNode => {
    return (
        <div className={cn('@container relative flex h-full w-full flex-col overflow-hidden border border-bone/15 bg-void', className)}>
            <div className='flex items-center gap-3 border-b border-bone/10 px-4 py-3'>
                <div className='flex gap-1.5'>
                    <span className='size-2 bg-ignition' />
                    <span className='size-2 bg-bone/30' />
                    <span className='size-2 bg-bone/30' />
                </div>
                <div className='flex-1 truncate border border-bone/10 px-3 py-1 font-mono text-[10px] text-bone/45'>
                    yourbrand.com/launch
                </div>
            </div>

            <div className='relative flex flex-1 flex-col gap-3 p-5 md:p-6'>
                <div className='flex items-center justify-between'>
                    <span className='h-3 w-16 origin-left animate-build-x bg-bone/80' />
                    <div className='flex gap-2'>
                        <span className='h-2 w-8 origin-left animate-build-x bg-bone/25' style={delay(0.1)} />
                        <span className='h-2 w-8 origin-left animate-build-x bg-bone/25' style={delay(0.15)} />
                        <span className='h-2 w-8 origin-left animate-build-x bg-bone/25' style={delay(0.2)} />
                    </div>
                </div>

                <div className='mt-4 flex flex-col gap-2.5'>
                    <span className='h-[clamp(0.9rem,4cqw,1.4rem)] w-[80%] origin-left animate-build-x bg-bone' style={delay(0.25)} />
                    <span className='h-[clamp(0.9rem,4cqw,1.4rem)] w-[58%] origin-left animate-build-x bg-bone' style={delay(0.32)} />
                    <span className='mt-2 h-2 w-[66%] origin-left animate-build-x bg-bone/25' style={delay(0.4)} />
                    <span className='h-2 w-[50%] origin-left animate-build-x bg-bone/25' style={delay(0.45)} />
                </div>

                <span className='relative mt-3 flex h-9 w-32 origin-left animate-build-x items-center justify-center bg-ignition' style={delay(0.55)}>
                    <span className='font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-void'>
                        Get started
                    </span>
                    <span className='absolute inset-0 m-auto size-6 rounded-full bg-bone/70 motion-safe:animate-click motion-reduce:hidden' />
                </span>

                <div className='mt-auto grid grid-cols-3 gap-3 pt-4'>
                    {[0, 1, 2].map(index => (
                        <div key={index} className='flex flex-col gap-2'>
                            <span
                                className='block aspect-[4/3] origin-bottom animate-build-y border border-bone/10 bg-bone/[0.07]'
                                style={delay(0.65 + index * 0.08)}
                            />
                            <span className='h-1.5 w-3/4 origin-left animate-build-x bg-bone/30' style={delay(0.75 + index * 0.08)} />
                            <span className='h-1.5 w-1/2 origin-left animate-build-x bg-bone/15' style={delay(0.8 + index * 0.08)} />
                        </div>
                    ))}
                </div>

                <div aria-hidden className='pointer-events-none absolute inset-0 motion-safe:animate-cursor-tour motion-reduce:hidden'>
                    <svg viewBox='0 0 24 24' className='size-5 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]'>
                        <path d='M4 2.5 L19.5 11 L12.6 12.9 L9.4 19.8 Z' fill='#f4eee5' stroke='#0e0e0e' strokeWidth='1.2' strokeLinejoin='round' />
                    </svg>
                </div>
            </div>
        </div>
    )
}

/* Phone with a native feeling dashboard and a notification that drops in on a loop. */
const AppsVisual: FC<VisualProps> = ({ className }): ReactNode => {
    return (
        <div className={cn('relative flex h-full w-full items-center justify-center overflow-hidden', className)}>
            <div aria-hidden className='absolute inset-[12%] rounded-full bg-ignition/25 blur-3xl' />

            <div className='relative aspect-[9/19] h-[94%] max-h-[540px] rounded-[2.4rem] bg-void p-[6px] shadow-[0_50px_90px_-40px_rgba(14,14,14,0.7)]'>
                <div className='relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#151515] px-4 pb-4 pt-9'>
                    <span className='absolute left-1/2 top-2.5 h-4 w-20 -translate-x-1/2 rounded-full bg-void' />

                    <div className='absolute inset-x-2.5 top-3 z-10 flex items-center gap-2.5 rounded-2xl bg-bone p-2.5 text-void shadow-lg animate-notify'>
                        <span className='flex size-7 shrink-0 items-center justify-center rounded-lg bg-ignition'>
                            <Asterisk className='size-3.5 text-void' />
                        </span>
                        <span className='min-w-0'>
                            <span className='block truncate text-[10px] font-semibold'>
                                New build ready
                            </span>
                            <span className='block truncate text-[9px] text-void/60'>
                                Tap to install and test
                            </span>
                        </span>
                    </div>

                    <p className='font-mono text-[8px] uppercase tracking-[0.2em] text-bone/45'>
                        Today
                    </p>
                    <p className='mt-1 text-[15px] font-semibold leading-tight text-bone'>
                        Good morning
                    </p>

                    <div className='mt-4 flex items-center gap-3 rounded-2xl bg-bone/[0.06] p-3'>
                        <svg viewBox='0 0 36 36' className='size-11 -rotate-90'>
                            <circle cx='18' cy='18' r='15' fill='none' stroke='rgba(244,238,229,0.12)' strokeWidth='4' />
                            <circle cx='18' cy='18' r='15' fill='none' stroke='#ff3800' strokeWidth='4' strokeLinecap='round' pathLength={1} strokeDasharray='1' className='animate-draw' />
                        </svg>
                        <span className='flex flex-1 flex-col gap-1.5'>
                            <span className='h-1.5 w-4/5 origin-left animate-build-x rounded-full bg-bone/70' style={delay(0.2)} />
                            <span className='h-1.5 w-1/2 origin-left animate-build-x rounded-full bg-bone/25' style={delay(0.3)} />
                        </span>
                    </div>

                    <div className='mt-3 grid grid-cols-2 gap-2'>
                        {[0, 1, 2, 3].map(index => (
                            <span
                                key={index}
                                className={cn('block aspect-square origin-bottom animate-build-y rounded-xl', index === 1 ? 'bg-ignition' : 'bg-bone/[0.08]')}
                                style={delay(0.35 + index * 0.08)}
                            />
                        ))}
                    </div>

                    <div className='mt-auto flex justify-between rounded-2xl bg-bone/[0.06] px-4 py-3'>
                        {[0, 1, 2, 3].map(index => (
                            <span key={index} className={cn('size-2.5 rounded-sm', index === 0 ? 'bg-ignition' : 'bg-bone/30')} />
                        ))}
                    </div>
                </div>
            </div>

            <span className='chamfer absolute left-[6%] top-[16%] bg-void px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bone animate-float [--chamfer:6px]'>
                iOS
            </span>
            <span className='chamfer absolute bottom-[18%] right-[6%] bg-void px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bone animate-float [--chamfer:6px]' style={delay(-3)}>
                Android
            </span>
        </div>
    )
}

/* Growth chart drawing itself above a row of social posts. */
const MarketingVisual: FC<VisualProps> = ({ className }): ReactNode => {
    const icons = [Play, Heart, Repeat2]

    return (
        <div className={cn('flex h-full w-full flex-col gap-3', className)}>
            <div className='relative flex min-h-0 flex-[3] flex-col border border-void/20 bg-void/[0.07] p-4 md:p-5'>
                <div className='flex justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-void/70'>
                    <span>
                        Reach
                    </span>
                    <span>
                        Weekly
                    </span>
                </div>

                <svg viewBox='0 0 300 130' preserveAspectRatio='none' className='mt-3 min-h-0 w-full flex-1 overflow-visible'>
                    {[26, 58, 90, 122].map(y => (
                        <line key={y} x1='0' x2='300' y1={y} y2={y} stroke='rgba(14,14,14,0.12)' strokeWidth='1' vectorEffect='non-scaling-stroke' />
                    ))}

                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(index => (
                        <rect
                            key={index}
                            x={8 + index * 29.5}
                            y={122 - (22 + index * 9)}
                            width='14'
                            height={22 + index * 9}
                            fill='rgba(14,14,14,0.16)'
                            className='origin-bottom animate-build-y [transform-box:fill-box]'
                            style={delay(index * 0.06)}
                        />
                    ))}

                    <path
                        d='M0 112 C 40 108, 62 86, 100 88 S 160 58, 200 60 S 262 22, 300 12'
                        fill='none'
                        stroke='#0e0e0e'
                        strokeWidth='3'
                        strokeLinecap='round'
                        pathLength={1}
                        strokeDasharray='1'
                        vectorEffect='non-scaling-stroke'
                        className='animate-draw'
                    />
                </svg>
            </div>

            <div className='grid min-h-0 flex-[2] grid-cols-3 gap-3'>
                {icons.map((Icon, index) => (
                    <div key={index} className='relative flex flex-col justify-between overflow-hidden bg-void p-3 text-bone'>
                        <span className='flex items-center gap-1.5'>
                            <span className='size-3 rounded-full bg-ignition' />
                            <span className='h-1 w-8 bg-bone/30' />
                        </span>
                        <span className='flex justify-center'>
                            <Icon className='size-5 text-bone/80 animate-pop' style={delay(index * 0.4)} />
                        </span>
                        <span className='h-1 w-3/4 origin-left animate-build-x bg-bone/25' style={delay(0.3 + index * 0.1)} />
                    </div>
                ))}
            </div>
        </div>
    )
}

const SWATCHES = [
    { name: 'Void', hex: '#0E0E0E', className: 'bg-void border border-bone/20' },
    { name: 'Bone', hex: '#F4EEE5', className: 'bg-bone' },
    { name: 'Ash', hex: '#8C8A84', className: 'bg-ash' },
    { name: 'Graphite', hex: '#1F1F1F', className: 'bg-graphite border border-bone/10' },
    { name: 'Ignition', hex: '#FF3800', className: 'bg-ignition' }
]

/* Logo construction grid drawing around the mark, above the colour system. */
const BrandVisual: FC<VisualProps> = ({ className }): ReactNode => {
    return (
        <div className={cn('flex h-full w-full flex-col gap-4', className)}>
            <div className='relative flex min-h-0 flex-1 items-center justify-center overflow-hidden border border-bone/15'>
                <svg viewBox='0 0 200 200' className='absolute inset-0 m-auto h-[92%] w-auto text-bone/25'>
                    <circle cx='100' cy='100' r='88' fill='none' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' />
                    <circle cx='100' cy='100' r='62' fill='none' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.2)} />
                    <line x1='0' y1='100' x2='200' y2='100' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.3)} />
                    <line x1='100' y1='0' x2='100' y2='200' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.35)} />
                    <line x1='12' y1='12' x2='188' y2='188' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.4)} />
                    <line x1='188' y1='12' x2='12' y2='188' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.45)} />
                    <rect x='38' y='38' width='124' height='124' fill='none' stroke='currentColor' strokeWidth='0.6' pathLength={1} strokeDasharray='1' className='animate-draw' style={delay(0.5)} />
                </svg>

                <div className='relative w-[34%] max-w-[180px] text-ignition animate-pop' style={delay(0.6)}>
                    <XMark className='h-auto w-full' />
                </div>

                <span className='absolute left-3 top-3 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/45'>
                    Concept - 001
                </span>
                <span className='absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-[0.2em] text-bone/45'>
                    Construction grid
                </span>
            </div>

            <div className='grid grid-cols-5 gap-2'>
                {SWATCHES.map((swatch, index) => (
                    <div key={swatch.name} className='flex flex-col gap-2'>
                        <span className={cn('block h-12 origin-bottom animate-build-y md:h-16', swatch.className)} style={delay(0.2 + index * 0.08)} />
                        <span className='font-mono text-[8px] uppercase leading-tight tracking-[0.14em] text-bone/55 md:text-[9px]'>
                            {swatch.name}
                            <br />
                            {swatch.hex}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

interface ServiceVisualProps {
    slug: ServiceSlug
    className?: string
}

export const ServiceVisual: FC<ServiceVisualProps> = ({ slug, className }): ReactNode => {
    if (slug === 'web') return <WebVisual className={className} />
    if (slug === 'apps') return <AppsVisual className={className} />
    if (slug === 'marketing') return <MarketingVisual className={className} />

    return <BrandVisual className={className} />
}
