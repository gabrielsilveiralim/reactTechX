import { useState } from "react"
import Header from "../../components/header/Header"
import Footer from "../../components/footer/Footer"
import Counter from "../../components/ui/Counter"
import Card from "../../components/ui/Card"
import Badge from "../../components/ui/Badge"
import Alert from "../../components/ui/Alert"
import ProductCard from "../../components/cart/ProductCard"
import CartItem from "../../components/cart/CartItem"
import CheckoutForm from "../../components/cart/CheckoutForm"
import { products } from "../../data/products"
import "../../styles/index.css"

export default function Home() {
    const [cart, setCart] = useState([])
    const [success, setSuccess] = useState(false)

    function addToCart(product) {
        setSuccess(false)

        setCart(prev => {
            const existing = prev.find(
                item => item.id === product.id
            )

            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 } : item
                )
            }

            return [
                ...prev,
                { ...product, quantity: 1 }
            ]
        })
    }

    function removeFromCart(id) {
        setSuccess(false)

        setCart(prev =>
            prev.flatMap(item => {
                if (item.id !== id) {
                    return [item]
                }

                if (item.quantity > 1) {
                    return [
                        { ...item, quantity: item.quantity - 1 }
                    ]
                }

                return []
            })
        )
    }

    function finishOrder(name) {
        if (cart.length === 0) return

        console.log("Compra simulada:", {
            customer: name,
            items: cart,
            total
        })

        setCart([])
        setSuccess(true)
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

    const formattedTotal = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })

    return (
        <>
            <div className="flex min-h-screen flex-col">
                <Header />

                <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
                    <section className="mb-10">
                        <Badge variant="primary">
                            Entregável 3
                        </Badge>

                        <h1 className="mt-4 text-3xl font-bold">
                            Carrinho de Compras
                        </h1>

                        <p className="mt-2 text-slate-600">
                            Aplicação interativa utilizando React,
                            useState e Tailwind CSS.
                        </p>
                    </section>

                    <section className="mb-10">
                        <Card titulo="Contador com useState" descricao="Exemplo de atualização de estado no React.">
                            <Counter />
                        </Card>
                    </section>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <section className="lg:col-span-2">
                            <h2 className="mb-5 text-xl font-semibold">
                                Produtos disponíveis
                            </h2>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {products.map(product => (
                                    <ProductCard key={product.id} product={product} onAdd={addToCart} />
                                ))}
                            </div>
                        </section>

                        <aside>
                            <Card titulo="Meu carrinho">
                                <div className="mb-4">
                                    <Badge variant="primary">
                                        {itemCount} itens
                                    </Badge>
                                </div>

                                {cart.length === 0 ? (
                                    <p className="text-sm text-slate-500">
                                        Seu carrinho está vazio.
                                    </p>
                                ) : (
                                    <div>
                                        {cart.map(item => (
                                            <CartItem key={item.id} item={item} onAdd={addToCart} onRemove={removeFromCart} />
                                        ))}
                                    </div>
                                )}

                                <div className="mt-6 flex justify-between border-t border-slate-200 pt-4">
                                    <span className="font-medium">
                                        Total
                                    </span>

                                    <span className="text-xl font-bold">
                                        {formattedTotal}
                                    </span>
                                </div>

                                <div className="mt-8">
                                    <h3 className="mb-4 font-semibold">
                                        Checkout
                                    </h3>
                                    <CheckoutForm onCheckout={finishOrder} disabled={cart.length === 0} />
                                </div>

                                {success && (
                                    <div className="mt-5">
                                        <Alert variant="success">
                                            Compra finalizada com sucesso!
                                        </Alert>
                                    </div>
                                )}
                            </Card>
                        </aside>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    )
}
