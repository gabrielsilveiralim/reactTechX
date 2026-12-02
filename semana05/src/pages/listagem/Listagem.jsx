import { Link } from "react-router-dom"
import Card from "../../components/ui/Card"
import Badge from "../../components/ui/Badge"
import { products } from "../../data/products"

/**
 * @author Gabriel
 * @example
 * <Listagem />
 */
export default function Listagem() {
    return (
        <div>
            <section className="mb-10">
                <Badge variant="primary">
                    Catálogo
                </Badge>

                <h1 className="mt-4 text-3xl font-bold text-slate-900">
                    Listagem de Produtos
                </h1>

                <p className="mt-3 text-slate-600">
                    Explore os produtos disponíveis e
                    consulte suas informações.
                </p>
            </section>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {products.map(product => (
                    <Card key={product.id} titulo={product.name} descricao={product.description}>
                        <div className="space-y-4">
                            <p className="text-xl font-bold text-slate-900">
                                {product.price.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </p>

                            <Link to={`/item/${product.id}`} className="inline-flex rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
                                Ver detalhes
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}