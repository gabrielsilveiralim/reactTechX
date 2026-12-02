import { Link } from "react-router-dom"
import Badge from "../../components/ui/Badge"
import Card from "../../components/ui/Card"

/**
 * @author Gabriel
 * @example
 * <Home />
 */
export default function Home() {
    return (
        <div className="space-y-10">
            <section className="py-10">
                <Badge variant="primary">
                    Entregável 5
                </Badge>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                    Navegação com React Router
                </h1>

                <p className="mt-5 max-w-2xl text-lg text-slate-600">
                    Uma aplicação com múltiplas páginas,
                    navegação dinâmica e componentes reutilizáveis.
                </p>

                <Link to="/listagem" className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700">
                    Explorar produtos
                </Link>
            </section>

            <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Card titulo="React Router" descricao="Permite navegar entre diferentes páginas de uma aplicação React sem recarregar o documento inteiro." />
                <Card titulo="Rotas dinâmicas"  descricao="Permitem acessar conteúdos específicos utilizando parâmetros presentes na URL." />
                <Card titulo="Componentização" descricao="Facilita a reutilização de elementos e mantém o código organizado." />
                <Card titulo="Tailwind CSS" descricao="Oferece classes utilitárias para construir interfaces responsivas." />
            </section>
        </div>
    )
}