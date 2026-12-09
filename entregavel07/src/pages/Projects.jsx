import Card from "../components/ui/Card"
import { useGithubRepos } from "../hooks/useGithubRepos"

/**
 * @author Gabriel
 * @example
 * <Projects />
 */
export default function Projects() {
    const { repos, loading, error } = useGithubRepos(
        "gabrielsilveiralim"
    )

    return (
        <section>
            <h1 className="text-3xl font-bold">
                Meus Projetos
            </h1>

            <p className="mt-3 mb-8 text-slate-600 dark:text-slate-400">
                Repositórios públicos consultados
                através da API do GitHub.
            </p>

            {loading && (
                <p role="status">
                    Carregando projetos...
                </p>
            )}

            {error && (
                <p role="alert"
                    className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                    {error}
                </p>
            )}

            {!loading && !error && repos.length === 0 && (
                <p>Nenhum repositório encontrado.</p>
            )}

            {!loading && !error && repos.length > 0 && (
                <div className="grid gap-5 md:grid-cols-2">
                    {repos.map(repo => (
                        <Card key={repo.id} title={repo.name}>
                            <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                                {repo.description || "Sem descrição disponível."}
                            </p>

                            <div className="mb-5 flex gap-4 text-sm text-slate-500">
                                <span>
                                    {repo.language || "Não informado"}
                                </span>
                                <span>★ {repo.stars}</span>
                            </div>

                            <a href={repo.url} target="_blank" rel="noopener noreferrer"
                                className="font-medium text-blue-600 hover:underline dark:text-blue-400">
                                Ver no GitHub
                            </a>
                        </Card>
                    ))}
                </div>
            )}
        </section>
    )
}
