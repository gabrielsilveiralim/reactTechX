import { Routes, Route } from "react-router-dom"
import Layout from "../components/layout/Layout"
import Home from "../pages/home/Home"
import Listagem from "../pages/listagem/Listagem"
import Detalhes from "../pages/detalhes/Detalhes"
import Pokemon from "../pages/pokemon/Pokemon"
import NotFound from "../pages/NotFound"

/**
 * @author Gabriel
 * @example
 * <AppRoutes />
 */
export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="listagem" element={<Listagem />} />
                <Route path="item/:id" element={<Detalhes />} />
                <Route path="pokemon" element={<Pokemon />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
