import {createContext, useContext, useEffect, type ReactNode} from 'react'
import {useLocalStorage} from '../hooks/useLocalStorage'

interface ThemeContextValue {
    theme: string
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({children}: { children: ReactNode }) {
    const [theme, setTheme] = useLocalStorage<string>('theme', 'light')

    useEffect(() => {
        document.body.className = theme
    }, [theme])

    function toggleTheme() {
        setTheme(theme === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('нет ThemeProvider')
    return ctx
}
