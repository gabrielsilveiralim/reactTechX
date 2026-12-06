import { NavLink } from "react-router-dom"

const links = [
    { label: "Início", path: "/" },
    { label: "Produtos", path: "/listagem" },
    { label: "Pokémon", path: "/pokemon" }
]

/**
 * @author Gabriel
 * @example
 * <Navbar />
 */
export default function Navbar() {
    function getLinkClass({ isActive }) {
        return `
            rounded-lg px-4 py-2 text-sm font-medium
            transition-colors
            ${isActive
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }
        `
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900">
            <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <NavLink to="/" className="text-xl font-bold text-white">
                    Entregável 6
                </NavLink>

                <div className="flex flex-wrap gap-2">
                    {links.map(link => (
                        <NavLink key={link.path} to={link.path} end={link.path === "/"} className={getLinkClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    )
}
