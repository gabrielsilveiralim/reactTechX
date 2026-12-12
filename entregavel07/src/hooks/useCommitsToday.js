import { useEffect, useState } from "react";

const GITHUB_USER = "gabrielsilveiralim";
const GITHUB_API = "https://api.github.com";

export function useCommitsToday() {
  const [total, setTotal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCommits() {
      try {
        setLoading(true);
        setError(null);

        const start = new Date();
        start.setHours(0, 0, 0, 0);

        const end = new Date(start);
        end.setDate(end.getDate() + 1);

        const since = start.toISOString();
        const until = end.toISOString();

        async function getJSON(url) {
          const response = await fetch(url, {
            signal: controller.signal,
            headers: {
              Accept: "application/vnd.github+json",
            },
          });

          if (!response.ok) {
            throw new Error(
              response.status === 403 || response.status === 429
                ? "Limite de consultas do GitHub atingido."
                : `Erro na API do GitHub: ${response.status}`
            );
          }

          return response.json();
        }

        // Busca os repositórios públicos do usuário.
        const repos = [];
        let page = 1;

        while (true) {
          const batch = await getJSON(
            `${GITHUB_API}/users/${GITHUB_USER}/repos?type=public&per_page=100&page=${page}`
          );

          repos.push(...batch);

          if (batch.length < 100) break;
          page++;
        }

        // Conta commits atribuídos ao usuário em cada repositório.
        let count = 0;

        for (let i = 0; i < repos.length; i += 5) {
          const batch = repos.slice(i, i + 5);

          const results = await Promise.all(
            batch.map(async (repo) => {
              const url =
                `${GITHUB_API}/repos/${GITHUB_USER}/${repo.name}/commits` +
                `?author=${GITHUB_USER}` +
                `&since=${encodeURIComponent(since)}` +
                `&until=${encodeURIComponent(until)}` +
                `&per_page=100`;

              return getJSON(url);
            })
          );

          count += results.reduce(
            (sum, commits) => sum + commits.length,
            0
          );
        }

        setTotal(count);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Erro ao buscar commits públicos:", err);
          setError(err.message);
          setTotal(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCommits();

    return () => controller.abort();
  }, []);

  return { total, loading, error };
}
