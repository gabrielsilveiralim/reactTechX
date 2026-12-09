
const BASE_URL = "https://api.github.com"

/**
 * Consulta repositórios públicos de um usuário.
 */
export async function getGithubRepos(username, signal) {
    const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
        {
            signal,
            headers: {
                Accept: "application/vnd.github+json"
            }
        }
    )

    if (!response.ok) {
        throw new Error(
            response.status === 403 || response.status === 429
                ? "Limite de consultas atingido. Tente novamente mais tarde."
                : "Não foi possível carregar os projetos."
        )
    }

    const data = await response.json()

    return data
        .filter(repo => !repo.fork)
        .map(repo => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            language: repo.language,
            url: repo.html_url,
            stars: repo.stargazers_count
        }))
}
