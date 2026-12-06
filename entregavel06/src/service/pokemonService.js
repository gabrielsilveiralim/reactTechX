const API_URL = "https://pokeapi.co/api/v2/pokemon"

/**
 * Busca um Pokémon pelo nome ou ID.
 *
 * @param {string} name
 * @param {AbortSignal} signal
 */
export async function getPokemon(name, signal) {
    const query = encodeURIComponent(
        String(name).trim().toLowerCase()
    )

    const response = await fetch(
        `${API_URL}/${query}`,
        { signal }
    )

    if (response.status === 404) {
        const error = new Error("Pokémon não encontrado.")
        error.status = 404
        throw error
    }

    if (!response.ok) {
        throw new Error(
            `Erro ao consultar a API: ${response.status}`
        )
    }

    const data = await response.json()

    return {
        id: data.id,
        name: data.name,
        image:
            data.sprites.other?.["official-artwork"]?.front_default
            || data.sprites.front_default,
        height: data.height / 10,
        weight: data.weight / 10,
        types: data.types.map(item => item.type.name),
        abilities: data.abilities.map(item => item.ability.name)
    }
}
