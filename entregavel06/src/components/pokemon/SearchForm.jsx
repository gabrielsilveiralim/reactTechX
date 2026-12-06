import Button from "../ui/Button"
import Input from "../ui/Input"

/**
 * @author Gabriel
 * @example
 * <SearchForm value={search} onChange={setSearch} onSearch={handleSearch} />
 */
export default function SearchForm({
    value,
    onChange,
    onSearch,
    onClear,
    loading = false
}) {
    function handleSubmit(event) {
        event.preventDefault()
        onSearch()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input id="pokemon-search" label="Nome ou ID do Pokémon"
                placeholder="Ex: pikachu, charizard ou 25"
                value={value} onChange={(event) => onChange(event.target.value)} />

            <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={loading}>
                    {loading ? "Pesquisando..." : "Pesquisar"}
                </Button>

                <Button type="button" variant="secondary" onClick={onClear}>
                    Limpar
                </Button>
            </div>
        </form>
    )
}
