import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
];

/**
 * Navegação principal do portfólio.
 * @author Gabriel
 * @example <Header />
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/95 text-white backdrop-blur-xl">
      <nav aria-label="Navegação principal" className="grid min-h-16 w-full grid-cols-[1fr_auto] items-center px-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12">

        {/* IDENTIDADE */}
        <a href="#inicio" onClick={() => setMenuOpen(false)} aria-label="Voltar ao início" className="w-fit text-xl font-bold tracking-[-0.06em]">
          GL
        </a>

        {/* NAVEGACAO */}
        <div className="hidden items-center gap-10 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="py-4 font-mono text-xs uppercase tracking-wider opacity-60 transition-opacity hover:opacity-100">
              {item.label}
            </a>
          ))}
        </div>

        {/* CONTATO */}
        <div className="hidden justify-end lg:flex">
          <a href="#contato" className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-75 transition-opacity hover:opacity-100">
            Contato
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* MOBILE */}
        <button type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="flex h-10 w-10 items-center justify-center lg:hidden">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="px-4 pb-4 sm:px-8 lg:hidden">
          {[...navigation, { label: "Contato", href: "#contato" }].map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-white/10 py-4 font-mono text-xs uppercase tracking-wider">
              {item.label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
