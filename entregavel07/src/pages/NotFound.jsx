import { Link } from "react-router-dom"

/**
 * @author Gabriel
 * @example
 * <NotFound />
 */
export default function NotFound() {
    return (
        <section className="py-20 text-center">
            <h1 className="text-6xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="mt-4 text-2xl font-semibold">
                Página não encontrada
            </h2>

            <Link to="/"
                className="mt-6 inline-block text-blue-600 hover:underline">
                Voltar ao início
            </Link>
        </section>
    )
}
