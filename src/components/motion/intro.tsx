import type { FC, ReactNode } from 'react'

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState
} from 'react'

interface IntroContextValue {
    introDone: boolean
    completeIntro: () => void
}

interface IntroProviderProps {
    children: ReactNode
}

const IntroContext = createContext<IntroContextValue>({
    introDone: true,
    completeIntro: () => undefined
})

export const IntroProvider: FC<IntroProviderProps> = ({ children }): ReactNode => {
    const [introDone, setIntroDone] = useState(false)
    const completeIntro = useCallback(() => setIntroDone(true), [])
    const value = useMemo(() => ({ introDone, completeIntro }), [introDone, completeIntro])

    return (
        <IntroContext.Provider value={value}>
            {children}
        </IntroContext.Provider>
    )
}

export const useIntro = (): IntroContextValue => {
    return useContext(IntroContext)
}
