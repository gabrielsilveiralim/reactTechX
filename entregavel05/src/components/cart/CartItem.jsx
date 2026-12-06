import Button from "../ui/Button"

/**
 * @author Gabriel
 * @example
 * <CartItem item={item} onRemove={removeFromCart} />
 */
export default function CartItem({
    item,
    onAdd,
    onRemove
}) {
    const subtotal = item.price * item.quantity

    return (
        <div className="border-b border-slate-200 py-4">
            <div className="flex justify-between gap-3">
                <div>
                    <h4 className="font-medium">
                        {item.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                        {subtotal.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </p>
                </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
                <Button variant="secondary" onClick={() => onRemove(item.id)}>
                    -
                </Button>

                <span className="font-medium">
                    {item.quantity}
                </span>

                <Button variant="secondary" onClick={() => onAdd(item)}>
                    +
                </Button>
            </div>
        </div>
    )
}
