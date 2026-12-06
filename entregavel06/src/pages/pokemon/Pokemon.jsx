import { useCallback, useEffect, useRef, useState } from "react"
import Card from "../../components/ui/Card"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import SearchForm from "../../components/pokemon/SearchForm"
import PokemonCard from "../../components/pokemon/PokemonCard"
import { getPokemon } from "../../services/pokemonService"

/**
 * @author Gabriel
 * @example
 * <Pokemon />
 */
export default function Pokemon() {
    const [search, setSearch] = useState("")
    const [pokemon, setPokemon] = useState(null)
    const [status, setStatus] = useState("idle")
    const [error, setError] = useState("")

    const requestRef = useRef(null)

    const loadPokemon = useCallback(async (name) => {
        requestRef.current?.abort()

        const controller = new AbortController()
        requestRef.current = controller

        setStatus("loading")
        setPokemon(null)
        setError("")

        try {
            const data = await getPokemon(
                name,
                controller.signal
            )

            if (controller.signal.aborted) return

            setPokemon(data)
            setStatus("success")
        } catch (err) {
            if (controller.signal.aborted) return

            if (err.status === 404) {
                setStatus("not-found")
                return
            }

            setError("Não foi possível consultar a API. Tente novamente.")
            setStatus("error")
        }
    }, [])

    useEffect(() => {
        loadPokemon("pikachu")

        return () => {
            requestRef.current?.abort()
        }
    }, [loadPokemon])

    function handleSearch() {
        const query = search.trim()

        if (!query) {
            requestRef.current?.abort()
            setPokemon(null)
            setStatus("empty")
            setError("")
            return
        }

        loadPokemon(query)
    }

    function handleClear() {
        requestRef.current?.abort()

        setSearch("")
        setPokemon(null)
        setStatus("idle")
        setError("")
    }

    return (
        <div className="mx-auto max-w-4xl space-y-8">
            <section>
                <Badge variant="primary">
                    Entregável 6
                </Badge>

                <h1 className="mt-4 text-3xl font-bold text-slate-900">
                    Pokémon Explorer
                </h1>

                <p className="mt-3 text-slate-600">
                    Pesquise Pokémon por nome ou ID e consulte
                    informações utilizando uma API pública.
                </p>
            </section>

            <Card titulo="Buscar Pokémon" descricao="Digite um nome ou identificador para consultar a PokéAPI.">
                <SearchForm value={search} onChange={setSearch} onSearch={handleSearch} onClear={handleClear} loading={status === "loading"} />
            </Card>

            <section aria-live="polite">
                {status === "idle" && (
                    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                        <p className="text-slate-500">
                            Faça uma pesquisa para visualizar um Pokémon.
                        </p>
                    </div>
                )}

                {status === "loading" && (
                    <div role="status" className="flex flex-col items-center gap-4 py-12">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

                        <p className="text-sm text-slate-600">
                            Buscando informações...
                        </p>
                    </div>
                )}

                {status === "success" && pokemon && (
                    <PokemonCard pokemon={pokemon} />
                )}

                {status === "empty" && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center">
                        <h2 className="text-lg font-semibold text-amber-800">
                            Pesquisa vazia
                        </h2>

                        <p className="mt-2 text-sm text-amber-700">
                            Digite o nome ou ID de um Pokémon.
                        </p>
                    </div>
                )}

                {status === "not-found" && (
                    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-8 text-center">
                        <h2 className="text-xl font-semibold">
                            Pokémon não encontrado
                        </h2>

                        <p className="text-slate-600">
                            Não encontramos esse Pokémon.
                            Verifique o nome ou identificador.
                        </p>

                        <Button variant="secondary" onClick={handleClear}>
                            Limpar pesquisa
                        </Button>
                    </div>
                )}

                {status === "error" && (
                    <div role="alert" className="space-y-4 rounded-xl border border-red-200 bg-red-50 p-8 text-center">
                        <h2 className="text-lg font-semibold text-red-800">
                            Erro ao consultar a API
                        </h2>

                        <p className="text-sm text-red-700">
                            {error}
                        </p>

                        <Button variant="secondary" onClick={handleSearch}>
                            Tentar novamente
                        </Button>
                    </div>
                )}
            </section>
        </div>
    )
}
