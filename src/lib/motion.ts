export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1]

export const EASE_SOFT: [number, number, number, number] = [0.65, 0, 0.35, 1]

export const wrap = (min: number, max: number, value: number): number => {
    const range = max - min

    return ((((value - min) % range) + range) % range) + min
}

export const clamp = (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max)
}

/* Class string for a light that sweeps through accent words (SplitReveal accents); the padding keeps descenders inside the painted area. */
export const SHEEN_TEXT = 'bg-[linear-gradient(105deg,var(--ignition)_38%,#ffc9b3_50%,var(--ignition)_62%)] bg-[length:300%_100%] bg-clip-text pb-[0.18em] -mb-[0.18em] text-transparent animate-sheen'
