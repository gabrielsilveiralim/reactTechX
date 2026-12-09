import { Link } from "react-router-dom"
import Card from "../components/ui/Card"

/**
 * @author Gabriel
 * @example
 * <Home />
 */
export default function Home() {
    return (
        <div className="space-y-12">
            <section className="py-12">
                <p className="font-medium text-blue-600">
                    Desenvolvedor de Software
                </p>

                <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                    Olá, sou Gabriel Lima
                </h1>

                <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                    Desenvolvedor com interesse em backend,
                    arquitetura de sistemas e integração
                    de aplicações.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/projetos" 
                        className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
                        Ver projetos
                    </Link>

                    <Link to="/sobre"
                        className="rounded-lg border border-slate-300 px-5 py-3 font-medium dark:border-slate-700">
                        Sobre mim
                    </Link>
                </div>
            </section>

            <section>
                <h2 className="mb-6 text-2xl font-semibold">
                    Áreas de interesse
                </h2>

                <div className="grid gap-5 md:grid-cols-3">
                    <Card title="Backend">
                        <p className="text-slate-600 dark:text-slate-400">
                            Desenvolvimento de APIs e regras
                            de negócio.
                        </p>
                    </Card>

                    <Card title="Arquitetura">
                        <p className="text-slate-600 dark:text-slate-400">
                            Organização e estruturação
                            de sistemas.
                        </p>
                    </Card>

                    <Card title="Integrações">
                        <p className="text-slate-600 dark:text-slate-400">
                            Comunicação entre serviços
                            e aplicações.
                        </p>
                    </Card>
                </div>
            </section>
        </div>
    )
}
