import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"

/**
 * @author Gabriel
 * @example
 * <Layout />
 */
export default function Layout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}
