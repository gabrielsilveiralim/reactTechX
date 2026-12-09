import { createContext, useEffect, useState } from "react"

export const ThemeContext = createContext(null)

/**
 * @author Gabriel
 * @example
 * <ThemeProvider><App /></ThemeProvider>
 */
export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem("theme")
            return saved === "dark" || saved === "light" ? saved : "light"
        } catch {
            return "light"
        }
    })

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        )

        try {
            localStorage.setItem("theme", theme)
        } catch {
            // A preferência continua válida nesta sessão.
        }
    }, [theme])

    function toggleTheme() {
        setTheme(prev =>
            prev === "light" ? "dark" : "light"
        )
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
