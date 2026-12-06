import { useState } from "react"
import Button from "../ui/Button"
import Card from "../ui/Card"

/**
 * @author Gabriel
 * @example
 * <ProductCard product={product} onAdd={addToCart} />
 */
export default function ProductCard({ product, onAdd }) {
    const [added, setAdded] = useState(false)

    function handleAdd() {
        onAdd(product)
        setAdded(true)
    }

    return (
        <Card titulo={product.name} descricao={product.description}>
            <div className="flex flex-col gap-4">
                <p className="text-xl font-bold text-slate-900">
                    {product.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </p>

                <Button variant={added ? "success" : "primary"} onClick={handleAdd}>
                    {added ? "Adicionado! (+1)" : "Adicionar ao carrinho"}
                </Button>
            </div>
        </Card>
    )
}
