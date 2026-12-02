import { Link, useParams } from "react-router-dom"
import Card from "../../components/ui/Card"
import Badge from "../../components/ui/Badge"
import { products } from "../../data/products"
import "../../styles/index.css"

/**
 * @author Gabriel
 * @example
 * <Detalhes />
 */
export default function Detalhes() {
    const { id } = useParams()

    const product = products.find(
        item => item.id === Number(id)
    )

    if (!product) {
        return (
            <div className="py-16 text-center">
                <h1 className="text-3xl font-bold text-slate-900">
                    Produto não encontrado
                </h1>

                <p className="mt-3 text-slate-600">
                    Nenhum produto foi encontrado com o ID {id}.
                </p>

                <Link to="/listagem" className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-2 text-white">
                    Voltar aos produtos
                </Link>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-3xl">
            <Link to="/listagem" className="mb-8 inline-block text-sm font-medium text-blue-600 hover:underline">
                Voltar aos produtos
            </Link>

            <Card titulo={product.name} descricao={product.description}>
                <div className="space-y-5">
                    <Badge variant="success">
                        Produto disponível
                    </Badge>

                    <div>
                        <p className="text-sm text-slate-500">
                            Identificador do produto
                        </p>

                        <p className="font-medium">
                            {id}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">
                            Preço
                        </p>

                        <p className="text-3xl font-bold text-slate-900">
                            {product.price.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    )
}