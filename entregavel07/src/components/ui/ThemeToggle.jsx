import { useContext } from "react"
import { ThemeContext } from "../../contexts/ThemeContext"

/**
 * @author Gabriel
 * @example
 * <ThemeToggle />
 */
export default function ThemeToggle() {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error("ThemeToggle requer ThemeProvider.")
    }

    const { theme, toggleTheme } = context

    return (
        <button type="button" onClick={toggleTheme}
            aria-label={
                theme === "light"
                    ? "Ativar tema escuro" : "Ativar tema claro"
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
        </button>
    )
}
