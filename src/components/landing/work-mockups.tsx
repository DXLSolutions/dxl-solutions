import type { CSSProperties, FC, ReactNode } from 'react'
import type { WorkStudySlug } from '@/types'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Lock, ShoppingBag } from 'lucide-react'
import { PhoneFrame } from '@/components/landing/device-frames'

interface MockupProps {
    className?: string
}

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

/* Sukoon Lodges: a calm booking site with layered peaks, a breathing sun and a booking bar. */
const SukoonMockup: FC<MockupProps> = ({ className }): ReactNode => {
    const fields = [
        { label: "Lodge", value: "Karimabad" },
        { label: "Dates", value: "12 to 15 Apr" },
        { label: "Guests", value: "2 adults" }
    ]

    return (
        <div className={cn('@container relative size-full overflow-hidden bg-linear-to-b from-[#a9d6e5] via-[#dcebe9] to-[#f4efe6] text-[#1f3b2d]', className)}>
            <div aria-hidden className='absolute left-[60%] top-[20%] size-[13cqw] rounded-full bg-[#f2a65a] shadow-[0_0_8cqw_2cqw_rgba(242,166,90,0.55)] animate-breathe' />

            <div aria-hidden className='absolute inset-x-[-4%] bottom-0 h-[62%] bg-[#9fbfca] [clip-path:polygon(0_100%,0_52%,14%_24%,27%_46%,44%_6%,60%_40%,74%_18%,88%_44%,100%_30%,100%_100%)] animate-float' />
            <div aria-hidden className='absolute inset-x-[-4%] bottom-0 h-[46%] bg-[#6b6158] [clip-path:polygon(0_100%,0_40%,18%_14%,34%_48%,52%_20%,68%_52%,84%_26%,100%_46%,100%_100%)] animate-float' style={delay(1.2)} />
            <div aria-hidden className='absolute inset-x-[-4%] bottom-0 h-[30%] bg-[#1f3b2d] [clip-path:polygon(0_100%,0_44%,22%_24%,40%_52%,58%_30%,78%_56%,100%_34%,100%_100%)]' />

            <div className='relative flex items-center justify-between px-[4cqw] py-[2.6cqw]'>
                <span className='text-[2.6cqw] font-semibold lowercase tracking-[0.24em]'>
                    sukoon
                </span>
                <span className='flex items-center gap-[2.6cqw] text-[1.6cqw]'>
                    <span>
                        Lodges
                    </span>
                    <span>
                        Seasons
                    </span>
                    <span className='rounded-full bg-[#1f3b2d] px-[1.8cqw] py-[0.6cqw] text-[#f4efe6]'>
                        Book
                    </span>
                </span>
            </div>
<div className='relative px-[4cqw] pt-[3cqw]'>
                <span className='font-mono text-[1.4cqw] uppercase tracking-[0.3em] text-[#1f3b2d]/70'>
                    Hunza Valley
                </span>
                <span className='mt-[1.2cqw] block max-w-[44cqw] text-[5.8cqw] font-semibold leading-[0.95] tracking-[-0.04em]'>
                    Stay where the valley goes quiet.
                </span>
            </div>

            <div className='absolute inset-x-[4cqw] bottom-[4cqw] flex items-stretch bg-[#f4efe6] p-[1cqw] shadow-[0_3cqw_5cqw_-2cqw_rgba(31,59,45,0.6)]'>
                {fields.map(field => (
                    <span key={field.label} className='flex flex-1 flex-col border-r border-[#1f3b2d]/12 px-[1.8cqw] py-[0.6cqw]'>
                        <span className='font-mono text-[1.15cqw] uppercase tracking-[0.2em] text-[#6b6158]'>
                            {field.label}
                        </span>
                        <span className='mt-[0.3cqw] text-[1.8cqw] font-semibold'>
                            {field.value}
                        </span>
                    </span>
                ))}
                <span className='ml-[1cqw] flex items-center bg-[#f2a65a] px-[2.6cqw] text-[1.7cqw] font-semibold'>
                    Check dates
                </span>
            </div>
        </div>
    )
}

/* Nabz: a live queue on the patient's phone, beside the reception dashboard that drives it. */
const NabzMockup: FC<MockupProps> = ({ className }): ReactNode => {
    const queue = [
        { token: "01", name: "In with doctor", tone: 'bg-[#0e7c7b] text-[#f7f5ee]' },
        { token: "02", name: "Vitals taken", tone: 'bg-[#0e7c7b]/15 text-[#0b1f33]' },
        { token: "03", name: "Checked in", tone: 'bg-[#0b1f33]/[0.06] text-[#0b1f33]' },
        { token: "04", name: "On the way", tone: 'bg-[#e5484d]/15 text-[#e5484d]' }
    ]

    return (
        <div className={cn('@container relative flex size-full items-center justify-center gap-[4cqw] overflow-hidden bg-[#e4efec]', className)}>
            <svg aria-hidden viewBox='0 0 400 100' preserveAspectRatio='none' className='absolute inset-x-0 top-1/2 h-[24cqw] w-full -translate-y-1/2 text-[#e5484d]/45' fill='none'>
                <path
                    d='M0 50 H 120 L 136 50 L 148 18 L 162 86 L 176 34 L 186 50 H 400'
                    stroke='currentColor'
                    strokeWidth='2.5'
                    strokeLinejoin='round'
                    pathLength={1}
                    strokeDasharray='1'
                    className='animate-draw'
                />
            </svg>
            <div className='relative flex w-[36cqw] flex-col bg-[#f7f5ee] p-[2.4cqw] text-[#0b1f33] shadow-[0_4cqw_6cqw_-3cqw_rgba(11,31,51,0.35)]'>
                <span className='flex items-center justify-between font-mono text-[1.25cqw] uppercase tracking-[0.2em] text-[#0b1f33]/60'>
                    <span>
                        Reception / Today
                    </span>
                    <span className='size-[1cqw] rounded-full bg-[#e5484d] animate-flicker' />
                </span>
                <span className='mt-[1cqw] text-[2.6cqw] font-semibold tracking-[-0.02em]'>
                    Gulberg clinic
                </span>

                <ul className='mt-[1.8cqw] flex flex-col gap-[0.9cqw]'>
                    {queue.map((item, index) => (
                        <li
                            key={item.token}
                            className={cn('flex items-center justify-between px-[1.4cqw] py-[1.1cqw] text-[1.5cqw]', item.tone, index === 3 && 'animate-pop')}
                        >
                            <span className='font-mono font-semibold'>
                                {`Token ${item.token}`}
                            </span>
                            <span>
                                {item.name}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='relative h-[90%] w-[32cqw] rounded-[4.6cqw] bg-[#0b1f33] p-[0.9cqw] shadow-[0_6cqw_8cqw_-4cqw_rgba(11,31,51,0.5)]'>
                <div className='flex size-full flex-col items-center overflow-hidden rounded-[3.8cqw] bg-[#f7f5ee] px-[2.6cqw] pb-[2.6cqw] pt-[4cqw] text-[#0b1f33]'>
                    <span className='flex w-full items-center justify-between text-[1.6cqw] font-semibold'>
                        <span>
                            Nabz
                        </span>
                        <span dir='rtl' lang='ur' className='text-[#e5484d]'>
                            نبض
                        </span>
                    </span>

                    <span className='mt-[2.2cqw] text-[1.5cqw] text-[#0b1f33]/60'>
                        Your place in the queue
                    </span>
                     <span className='relative mt-[1.6cqw] flex size-[15cqw] items-center justify-center'>
                        <span aria-hidden className='absolute inset-0 rounded-full bg-[#e5484d]/30 animate-ping-soft' />
                        <span className='relative flex size-full flex-col items-center justify-center rounded-full bg-[#e5484d] text-[#f7f5ee]'>
                            <span className='text-[6cqw] font-semibold leading-none tracking-[-0.04em]'>
                                04
                            </span>
                            <span className='text-[1.2cqw] uppercase tracking-[0.2em]'>
                                in line
                            </span>
                        </span>
                    </span>

                    <span className='mt-[2cqw] text-[2.1cqw] font-semibold'>
                        Leave home in 12 min
                    </span>
                    <span dir='rtl' lang='ur' className='mt-[0.4cqw] text-[1.7cqw] text-[#0b1f33]/60'>
                        آپ کی باری قریب ہے
                    </span>

                    <span className='mt-[1.8cqw] flex h-[1cqw] w-full overflow-hidden rounded-full bg-[#0b1f33]/10'>
                        <span className='block h-full w-[72%] origin-left bg-[#0e7c7b] animate-build-x' />
                    </span>

                    <span className='mt-auto w-full rounded-full bg-[#0b1f33] py-[1.3cqw] text-center text-[1.6cqw] font-semibold text-[#f7f5ee]'>
                        I am on my way
                    </span>
                </div>
            </div>
        </div>
    )
}

/* Resham Atelier: a product page where the woven panel shimmers like light across silk. */
const ReshamMockup: FC<MockupProps> = ({ className }): ReactNode => {
    const prices = [
        { code: "PKR", amount: "Rs 38,500" },
        { code: "GBP", amount: "£105" },
        { code: "USD", amount: "$135" }
    ]
return (
        <div className={cn('@container relative size-full overflow-hidden bg-[#f3e9d2] text-[#2b2f6b]', className)}>
            <div className='flex items-center justify-between px-[4cqw] py-[2.6cqw]'>
                <span className='text-[2.1cqw] font-semibold uppercase tracking-[0.34em]'>
                    Resham
                </span>
                <span className='flex items-center gap-[2.4cqw] text-[1.6cqw]'>
                    <span>
                        Weaves
                    </span>
                    <span>
                        Artisans
                    </span>
                    <ShoppingBag className='size-[2.4cqw]' />
                </span>
            </div>

            <div className='grid grid-cols-12 gap-[3cqw] px-[4cqw]'>
                <div className='relative col-span-6 h-[54cqw] overflow-hidden bg-[#2b2f6b]'>
                    <div aria-hidden className='absolute inset-0 bg-[repeating-linear-gradient(90deg,#2b2f6b_0_2.2cqw,#b23a3a_2.2cqw_3.2cqw,#e0a526_3.2cqw_3.8cqw,#2b2f6b_3.8cqw_6cqw,#f3e9d2_6cqw_6.3cqw)]' />
                    <div aria-hidden className='absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_2.6cqw,rgba(243,233,210,0.14)_2.6cqw_3.4cqw)]' />
                    <div aria-hidden className='absolute inset-x-0 h-1/2 bg-linear-to-b from-transparent via-[#f3e9d2]/25 to-transparent animate-scan' />
                    <span className='absolute bottom-[2cqw] left-[2cqw] bg-[#f3e9d2] px-[1.4cqw] py-[0.7cqw] font-mono text-[1.2cqw] uppercase tracking-[0.2em]'>
                        Handwoven in Multan
                    </span>
                </div>

                <div className='col-span-6 flex flex-col justify-center'>
                    <span className='font-mono text-[1.3cqw] uppercase tracking-[0.26em] text-[#b23a3a]'>
                        Weave 014 / Khes
                    </span>
                    <span className='mt-[1.4cqw] text-[5cqw] font-semibold leading-[0.95] tracking-[-0.03em]'>
                        Indigo Khes Shawl
                    </span>
                    <span className='mt-[1.2cqw] text-[1.8cqw] text-[#2b2f6b]/70'>
                        Cotton and silk, nine days on the loom
                    </span>

                    <span className='mt-[2.6cqw] flex gap-[0.8cqw] text-[1.4cqw]'>
                        {prices.map((price, index) => (
                            <span
                                key={price.code}
                                className={cn('px-[1.4cqw] py-[0.6cqw] font-mono', index === 0 ? 'bg-[#2b2f6b] text-[#f3e9d2]' : 'border border-[#2b2f6b]/25')}
                            >
                                {price.code}
                            </span>
                        ))}
                    </span>
                     <span className='mt-[1.4cqw] text-[3.4cqw] font-semibold tracking-[-0.02em]'>
                        Rs 38,500
                    </span>

                    <span className='mt-[2.4cqw] inline-flex w-fit items-center gap-[1.2cqw] bg-[#b23a3a] px-[3cqw] py-[1.5cqw] text-[1.7cqw] font-semibold text-[#f3e9d2]'>
                        <ShoppingBag className='size-[2cqw]' />
                        Order to measure
                    </span>

                    <span className='mt-[2.4cqw] flex items-center gap-[1cqw] text-[1.4cqw] text-[#2b2f6b]/75'>
                        <span className='size-[1.2cqw] rounded-full bg-[#e0a526] animate-flicker' />
                        Woven by a third generation family of weavers
                    </span>
                </div>
            </div>
        </div>
    )
}

/* Noor Solar: a bill based savings calculator under a slowly turning sun. */
const NoorMockup: FC<MockupProps> = ({ className }): ReactNode => {
    const bars = [
        { label: "Now", value: "Rs 42,000", height: '100%', color: 'bg-[#f5f1e6]/80' },
        { label: "With solar", value: "Rs 9,800", height: '24%', color: 'bg-[#ffb800]' }
    ]

    return (
        <div className={cn('@container relative size-full overflow-hidden bg-[#0d1b2a] text-[#f5f1e6]', className)}>
            <div aria-hidden className='absolute -right-[12cqw] -top-[16cqw] size-[52cqw] rounded-full [background-image:repeating-conic-gradient(rgba(255,184,0,0.16)_0deg_5deg,transparent_5deg_15deg)] animate-spin-slow' />
            <div aria-hidden className='absolute right-[8cqw] top-[6cqw] size-[12cqw] rounded-full bg-[#ffb800] shadow-[0_0_9cqw_3cqw_rgba(255,184,0,0.45)] animate-breathe' />

            <div className='relative flex items-center justify-between px-[4cqw] py-[2.6cqw]'>
                <span className='flex items-center gap-[1cqw] text-[2.6cqw] font-semibold lowercase tracking-[0.14em]'>
                    <span className='size-[1.6cqw] rounded-full bg-[#ffb800]' />
                    noor
                </span>
                <span className='flex items-center gap-[2.6cqw] text-[1.6cqw] text-[#f5f1e6]/75'>
                    <span>
                        How it works
                    </span>
                    <span>
                        Packages
                    </span>
                    <span dir='rtl' lang='ur' className='rounded-full border border-[#f5f1e6]/30 px-[1.4cqw] py-[0.3cqw]'>
                        اردو
                    </span>
                </span>
            </div>
              <div className='relative grid grid-cols-12 gap-[3cqw] px-[4cqw] pt-[2cqw]'>
                <div className='col-span-6 flex flex-col'>
                    <span className='font-mono text-[1.4cqw] uppercase tracking-[0.3em] text-[#ffb800]'>
                        Savings calculator
                    </span>
                    <span className='mt-[1.4cqw] text-[5.6cqw] font-semibold leading-[0.95] tracking-[-0.04em]'>
                        Start with your bill.
                    </span>

                    <span className='mt-[3cqw] flex flex-col border border-[#f5f1e6]/15 bg-[#1e4d8c]/25 p-[2.2cqw]'>
                        <span className='text-[1.5cqw] text-[#f5f1e6]/65'>
                            Your monthly bill
                        </span>
                        <span className='mt-[0.6cqw] font-mono text-[3.4cqw] font-semibold tabular-nums'>
                            Rs 42,000
                        </span>
                        <span className='relative mt-[1.8cqw] block h-[0.8cqw] w-full rounded-full bg-[#f5f1e6]/15'>
                            <span className='absolute inset-y-0 left-0 block w-[64%] origin-left rounded-full bg-[#ffb800] animate-build-x' />
                        </span>
                    </span>

                    <span className='mt-[2.6cqw] inline-flex w-fit items-center bg-[#ffb800] px-[2.8cqw] py-[1.5cqw] text-[1.7cqw] font-semibold text-[#0d1b2a]'>
                        Book a free home survey
                    </span>
                </div>

                <div className='col-span-6 flex flex-col border border-[#f5f1e6]/15 bg-[#0d1b2a]/70 p-[2.4cqw] backdrop-blur-sm'>
                    <span className='text-[1.5cqw] text-[#f5f1e6]/65'>
                        Estimated monthly bill
                    </span>

                    <div className='mt-[2cqw] flex h-[24cqw] items-end gap-[3cqw] border-b border-[#f5f1e6]/20 px-[2cqw]'>
                        {bars.map((bar, index) => (
                            <span key={bar.label} className='flex h-full flex-1 flex-col justify-end'>
                                <span
                                    className={cn('block w-full origin-bottom animate-build-y', bar.color)}
                                    style={{ height: bar.height, ...delay(0.3 + index * 0.25) }}
                                />
                            </span>
                        ))}
                    </div>
                       <div className='mt-[1.2cqw] flex gap-[3cqw] px-[2cqw]'>
                        {bars.map(bar => (
                            <span key={bar.label} className='flex flex-1 flex-col text-[1.4cqw]'>
                                <span className='text-[#f5f1e6]/60'>
                                    {bar.label}
                                </span>
                                <span className='font-mono font-semibold tabular-nums'>
                                    {bar.value}
                                </span>
                            </span>
                        ))}
                    </div>

                    <span className='mt-auto pt-[2cqw] text-[2.1cqw] font-semibold leading-tight text-[#ffb800]'>
                        Save about Rs 32,200 a month.
                    </span>
                </div>
            </div>
        </div>
    )
}

/* Live work shows a capture of the real site in a slim browser window. */
const liveMockup = (domain: string, src: string, background: string, chrome: string): FC<MockupProps> => {
    const LiveMockup: FC<MockupProps> = ({ className }): ReactNode => {
        return (
            <div className={cn('@container relative flex size-full flex-col overflow-hidden', className)} style={{ backgroundColor: background }}>
                <div className='flex shrink-0 items-center gap-[2cqw] border-b border-white/[0.07] px-[2.6cqw] py-[1.7cqw]' style={{ backgroundColor: chrome }}>
                    <span aria-hidden className='flex gap-[1.1cqw]'>
                        <span className='size-[1.5cqw] rounded-full bg-white/25' />
                        <span className='size-[1.5cqw] rounded-full bg-white/15' />
                        <span className='size-[1.5cqw] rounded-full bg-white/15' />
                    </span>
                    <span className='mx-auto flex items-center gap-[1cqw] rounded-full bg-white/[0.06] px-[4cqw] py-[0.8cqw] text-[1.9cqw] leading-none text-white/60'>
                        <Lock aria-hidden className='size-[1.7cqw]' />
                        {domain}
                    </span>
                    <span aria-hidden className='w-[6.7cqw]' />
                </div>
                <div className='relative min-h-0 flex-1'>
                    <Image
                        src={src}
                        alt=''
                        fill
                        sizes='(min-width: 768px) 34vw, 72vw'
                        className='object-cover object-top'
                    />
                </div>
            </div>
        )
    }

    return LiveMockup
}

const DxlAcademyMockup = liveMockup('dxl.academy', '/images/work/dxl-academy/desktop-home.png', '#0b0d14', '#12151f')
const KartzMockup = liveMockup('kartzpk.com', '/images/work/kartz/desktop-home.png', '#0e0f14', '#16171b')
const LankaCoffeeMockup = liveMockup('lanka-coffee.com', '/images/work/lanka-coffee/desktop-home.png', '#140e0b', '#1e1512')

/* A brand project shows one of its own pieces instead of a website. */
const brandMockup = (src: string, position: string): FC<MockupProps> => {
    const BrandMockup: FC<MockupProps> = ({ className }): ReactNode => {
        return (
            <div className={cn('relative size-full overflow-hidden bg-[#5e0204]', className)}>
                <Image src={src} alt='' fill sizes='(min-width: 768px) 34vw, 72vw' className='object-cover' style={{ objectPosition: position }} />
            </div>
        )
    }

    return BrandMockup
}
/* A mobile app shows one of its screens in a phone rising from the bottom edge. */
const appMockup = (src: string, background: string): FC<MockupProps> => {
    const AppMockup: FC<MockupProps> = ({ className }): ReactNode => {
        return (
            <div className={cn('relative size-full overflow-hidden', className)} style={{ background }}>
                <div className='absolute bottom-[-34%] left-1/2 w-[36%] -translate-x-1/2'>
                    <PhoneFrame src={src} alt='' sizes='(min-width: 768px) 12vw, 26vw' />
                </div>
            </div>
        )
    }

    return AppMockup
}

const AxelerateMockup = liveMockup('axelerate-axe.com', '/images/work/axelerate/desktop-home.png', '#050505', '#111111')
const PgbxMockup = appMockup('/images/work/pgbx/mobile-rates.png', 'radial-gradient(80% 70% at 50% 0%, #0b4a2c, #03120a 75%)')
const BreakoutMockup = brandMockup('/images/work/breakout/gate-24.png', '50% 18%')
const MandarinKitchenMockup = brandMockup('/images/work/mandarin-kitchen/billboard.png', '50% 40%')

const MOCKUPS: Record<WorkStudySlug, FC<MockupProps>> = {
    'dxl-academy': DxlAcademyMockup,
    kartz: KartzMockup,
    'lanka-coffee': LankaCoffeeMockup,
    'mandarin-kitchen': MandarinKitchenMockup,
    axelerate: AxelerateMockup,
    breakout: BreakoutMockup,
    pgbx: PgbxMockup
}

interface StudyMockupProps {
    slug: WorkStudySlug
    className?: string
}

export const StudyMockup: FC<StudyMockupProps> = ({ slug, className }): ReactNode => {
    const Mockup = MOCKUPS[slug]

    return <Mockup className={className} />
}
