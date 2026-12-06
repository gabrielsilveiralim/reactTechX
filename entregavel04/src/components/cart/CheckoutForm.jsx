import { useState } from "react"
import Button from "../ui/Button"
import Input from "../ui/Input"

/**
 * @author Gabriel
 * @example
 * <CheckoutForm onCheckout={finishOrder} />
 */
export default function CheckoutForm({
    onCheckout,
    disabled = false
}) {
    const [name, setName] = useState("")
    const [error, setError] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()

        if (!name.trim()) {
            setError(true)
            return
        }

        setError(false)
        onCheckout(name.trim())
        setName("")
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <Input id="checkout-name" label="Nome completo" placeholder="Digite seu nome" value={name} error={error} aria-invalid={error} aria-describedby={error ? "name-error" : undefined}
                onChange={(event) => {
                    setName(event.target.value)
                    setError(false)
                }} />

            {error && (
                <p id="name-error" className="text-sm text-red-600">
                    O nome é obrigatório.
                </p>
            )}

            <Button type="submit" disabled={disabled}>
                Finalizar compra
            </Button>
        </form>
    )
}
