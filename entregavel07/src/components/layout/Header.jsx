import { NavLink } from "react-router-dom"
import ThemeToggle from "../ui/ThemeToggle"

/**
 * @author Gabriel
 * @example
 * <Header />
 */
export default function Header() {
    const links = [
        { name: "Início", path: "/" },
        { name: "Projetos", path: "/projetos" },
        { name: "Sobre", path: "/sobre" }
    ]

    function linkClass({ isActive }) {
        return `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isActive
                ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        }`
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white ">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                <NavLink  to="/" className="text-xl font-bold">
                    Gabriel Lima
                </NavLink>

                <div className="flex flex-wrap items-center gap-2">
                    {links.map(link => (
                        <NavLink key={link.path} to={link.path} end={link.path === "/"} className={linkClass}>
                            {link.name}
                        </NavLink>
                    ))}

                    <ThemeToggle />
                </div>
            </nav>
        </header>
    )
}
