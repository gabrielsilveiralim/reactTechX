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

            <p className="mt-3 text-slate-600">
                A página solicitada não existe.
            </p>

            <Link to="/" className="mt-8 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-white">
                Voltar ao início
            </Link>
        </section>
    )
}