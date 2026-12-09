import { useEffect, useState } from "react"
import { getGithubRepos } from "../services/githubService"

export function useGithubRepos(username) {
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const controller = new AbortController()

        async function loadRepos() {
            setLoading(true)
            setError("")

            try {
                const data = await getGithubRepos(
                    username,
                    controller.signal
                )

                if (!controller.signal.aborted) {
                    setRepos(data)
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadRepos()

        return () => controller.abort()
    }, [username])

    return { repos, loading, error }
}
