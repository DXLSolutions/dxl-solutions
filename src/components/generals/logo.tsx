import type { FC, ReactNode, SVGProps } from 'react'

import { cn } from '@/lib/utils'

interface MarkProps extends SVGProps<SVGSVGElement> {
title?: string
}

const ARM_ANGLES = [0, 90, 180, 270]
const SPOKE_ANGLES = [0, 45, 90, 135]

/* The DXL "X": four arms pointing to the corners around a centre diamond. */
export const XMark: FC<MarkProps> = ({ title, className, ...props }): ReactNode => {
return (
<svg
viewBox='0 0 100 100'
fill='currentColor'
role={title ? 'img' : undefined}
aria-hidden={title ? undefined : true}
className={className}
{...props}
>
{title && <title>{title}</title>}

{ARM_ANGLES.map(angle => (
<rect
key={angle}
x='9'
y='18'
width='36'
height='18'
transform={`rotate(${angle} 50 50) rotate(45 27 27)`}
/>
))}

<path d='M50 41 L59 50 L50 59 L41 50 Z' />
</svg>
)
}

/* Outline version of the X, used as large decoration. */
export const XMarkOutline: FC<MarkProps> = ({ className, ...props }): ReactNode => {
return (
<svg
viewBox='0 0 100 100'
fill='none'
stroke='currentColor'
strokeWidth='0.35'
aria-hidden
className={className}
{...props}
>
{ARM_ANGLES.map(angle => (
<rect
key={angle}
x='9'
y='18'
width='36'
height='18'
vectorEffect='non-scaling-stroke'
transform={`rotate(${angle} 50 50) rotate(45 27 27)`}
/>
))}

<path d='M50 41 L59 50 L50 59 L41 50 Z' vectorEffect='non-scaling-stroke' />
</svg>
)
}
/* The heavy eight spoke asterisk that replaces the O in [S*LUTIONS]. */
export const Asterisk: FC<MarkProps> = ({ title, className, ...props }): ReactNode => {
return (
<svg
viewBox='0 0 24 24'
fill='currentColor'
role={title ? 'img' : undefined}
aria-hidden={title ? undefined : true}
className={className}
{...props}
>
{title && <title>{title}</title>}

{SPOKE_ANGLES.map(angle => (
<rect
key={angle}
x='9.6'
y='0'
width='4.8'
height='24'
transform={`rotate(${angle} 12 12)`}
/>
))}
</svg>
)
}

const MONO_STYLE = { fontFamily: 'var(--font-app-mono, ui-monospace, monospace)' }

/* Full stacked lockup: DXL wordmark over [S*LUTIONS], matching the brand guide. */
export const LogoLockup: FC<{ className?: string }> = ({ className }): ReactNode => {
const cell = 260 / 11

return (
<svg
viewBox='0 0 260 164'
fill='currentColor'
role='img'
aria-label='DXL Solutions'
className={className}
>
<path
fillRule='evenodd'
d='M0 0 H30 A48 50 0 0 1 30 100 H0 Z M20 20 H30 A28 30 0 0 1 30 80 H20 Z'
/>

<g transform='translate(88 0)'>
{ARM_ANGLES.map(angle => (
<rect
key={angle}
x='9'
y='18'
width='36'
height='18'
transform={`rotate(${angle} 50 50) rotate(45 27 27)`}
/>
))}

<path d='M50 41 L59 50 L50 59 L41 50 Z' />
</g>

<path d='M198 0 H218 V80 H260 V100 H198 Z' />

<text
x='0'
y='152'
fontSize='46'
fontWeight='800'
textLength={cell * 2}
lengthAdjust='spacingAndGlyphs'
style={MONO_STYLE}
>
[S
</text>
<g transform={`translate(${cell * 2 + cell / 2} 135.2)`}>
{SPOKE_ANGLES.map(angle => (
<rect
key={angle}
x='-2.6'
y='-14'
width='5.2'
height='28'
transform={`rotate(${angle})`}
/>
))}
</g>

<text
x={cell * 3}
y='152'
fontSize='46'
fontWeight='800'
textLength={cell * 8}
lengthAdjust='spacingAndGlyphs'
style={MONO_STYLE}
>
LUTIONS]
</text>
</svg>
)
}

/* Inline [S*LUTIONS] wordmark set in the mono face, for headings and large type. */
export const SolutionsWordmark: FC<{ className?: string, brackets?: boolean, asteriskClassName?: string }> = ({ className, brackets = true, asteriskClassName }): ReactNode => {
return (
<span className={cn('inline-flex items-baseline font-mono font-extrabold uppercase leading-none', className)}>
<span className='sr-only'>Solutions</span>

<span aria-hidden className='whitespace-nowrap'>
{brackets ? '[S' : 'S'}
<span className='relative inline-block'>
<span className='invisible'>
O
</span>
<span className='absolute inset-0 flex items-center justify-center'>
<Asterisk className={cn('h-[0.62em] w-[0.62em]', asteriskClassName)} />
</span>
</span>
{brackets ? 'LUTIONS]' : 'LUTIONS'}
</span>
</span>
)
}

/*
* The S*L tag, traced from the brand files (Vector.pdf, Vector-1.pdf, Vector-2.pdf): a tag with
* the top left and bottom right corners cut at 45 degrees, holding S, a six spoke asterisk and L.
* Drawn on a 2264 by 1264 grid, so it keeps a 1.79 to 1 ratio at every size.
*/
const SL_TAG = 'M282 0H2264V981.8L1982 1264H0V282.2Z'
const SL_S = 'M383.1 1121.7L380.6 1122.8L338.3 1122.8L294.8 1117.2C214.5 1101.9 149.8 1053.2 134.7 969.8C133 960.2 133 950.2 130.2 941L130.2 930.4L247.4 930.4C247.7 971.5 270.7 1000.7 309.2 1012.9C378.2 1034.8 474.7 1012.4 468.2 923.6C461.7 835.1 362.7 832 297.3 811.3C214.8 785.3 155.8 728.3 146.1 639.2C133.9 526.7 197.6 443.6 308.5 425.7C433.8 405.4 569.2 458.7 574.9 601.3C574.9 603 575.4 610.3 573.3 610.3L459.2 610.3C458.5 610.3 457.8 608.6 457.6 607.7C456.7 602.4 457.2 595.2 456.1 589.1C439.3 500.1 270.8 500.4 262.3 593C252.3 702.1 353.2 703.4 430.1 727.1C504.1 749.9 562.5 797 579.6 875.6C609.6 1013.1 519.3 1116.2 383 1121.7Z'
const SL_ASTERISK = 'M953.2 431.8H1074.7V675.9L1287.1 546.3L1347.9 652.6L1138.1 777.8L1348.4 907.9L1285.6 1015L1074.6 877.7V1122H953.2V878.8L742.4 1015L680.7 909L888.7 777.8L681.1 653.7L742 546L953.2 674.8Z'
const SL_L = 'M1473.9 431.8H1590.2V1005.5H1879.6V1113.3H1473.9Z'

export type SLTagTone = 'ignition' | 'bone' | 'graphite'

const SL_TONES: Record<SLTagTone, string> = {
ignition: 'text-ignition',
bone: 'text-bone',
graphite: 'text-graphite'
}

interface SLTagProps {
className?: string
tone?: SLTagTone
letters?: string
asteriskClassName?: string
title?: string
}
/*
* The S*L brand tag in its three official colourways: ignition, bone and graphite (leave tone out
* to follow the text colour). Without `letters` the letters are cut out, so whatever sits behind
* shows through them, exactly like the brand files. Pass a fill class such as 'fill-void' to paint
* the letters instead, which also lets `asteriskClassName` turn the asterisk (60 degrees is a full step).
*/
export const SLTag: FC<SLTagProps> = ({ className, tone, letters, asteriskClassName, title = 'DXL Solutions' }): ReactNode => {
return (
<svg
viewBox='0 0 2264 1264'
role='img'
aria-label={title}
className={cn('aspect-[2264/1264]', tone && SL_TONES[tone], className)}
>
{letters
? (
<>
<path d={SL_TAG} fill='currentColor' />
<g className={letters}>
<path d={SL_S} />
<path
d={SL_ASTERISK}
className={asteriskClassName}
style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
/>
<path d={SL_L} />
</g>
</>
)
: <path d={`${SL_TAG}${SL_S}${SL_ASTERISK}${SL_L}`} fill='currentColor' fillRule='evenodd' />}
</svg>
)
}

/* Compact S*L monogram, kept for older imports: the official tag at text size. */
export const MonogramTag: FC<{ className?: string }> = ({ className }): ReactNode => {
return <SLTag tone='ignition' className={cn('h-[1.1em] w-auto', className)} />
}