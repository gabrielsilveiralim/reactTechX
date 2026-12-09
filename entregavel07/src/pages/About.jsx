import Card from "../components/ui/Card"

/**
 * @author Gabriel
 * @example
 * <About />
 */
export default function About() {
    const technologies = [
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Python",
        "PostgreSQL",
        "Docker",
        "Git"
    ]

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Sobre mim
                </h1>

                <p className="mt-4 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-400">
                    Sou estudante de Análise e Desenvolvimento
                    de Sistemas, com experiência em projetos
                    de software e interesse em desenvolvimento
                    backend, arquitetura e soluções baseadas
                    em dados.
                </p>
            </div>

            <Card title="Tecnologias">
                <div className="flex flex-wrap gap-3">
                    {technologies.map(technology => (
                        <span key={technology}
                            className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
                            {technology}
                        </span>
                    ))}
                </div>
            </Card>

            <Card title="Objetivo profissional">
                <p className="text-slate-600 dark:text-slate-400">
                    Aprimorar meus conhecimentos em engenharia
                    de software, arquitetura de sistemas
                    e desenvolvimento de soluções escaláveis.
                </p>
            </Card>
        </section>
    )
}
