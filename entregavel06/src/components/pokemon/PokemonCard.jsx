import Card from "../ui/Card"
import Badge from "../ui/Badge"

/**
 * @author Gabriel
 * @example
 * <PokemonCard pokemon={pokemon} />
 */
export default function PokemonCard({ pokemon }) {
    return (
        <Card>
            <div className="flex flex-col items-center gap-6 md:flex-row">
                <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                    {pokemon.image ? (
                        <img src={pokemon.image} alt={pokemon.name} className="h-40 w-40 object-contain" />
                    ) : (
                        <span className="text-sm text-slate-500">
                            Imagem indisponível
                        </span>
                    )}
                </div>

                <div className="w-full space-y-4">
                    <div>
                        <span className="text-sm text-slate-500">
                            #{String(pokemon.id).padStart(3, "0")}
                        </span>

                        <h2 className="text-3xl font-bold capitalize text-slate-900">
                            {pokemon.name}
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {pokemon.types.map(type => (
                            <Badge key={type} variant="primary">
                                {type}
                            </Badge>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-slate-500">
                                Altura
                            </p>
                            <p className="font-semibold">
                                {pokemon.height} m
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">
                                Peso
                            </p>
                            <p className="font-semibold">
                                {pokemon.weight} kg
                            </p>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-2 font-semibold">
                            Habilidades
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {pokemon.abilities.map(ability => (
                                <Badge key={ability} variant="neutral">
                                    {ability.replaceAll("-", " ")}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}
