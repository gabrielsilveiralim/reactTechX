import { Routes, Route } from "react-router-dom"
import Layout from "../components/layout/Layout"
import Home from "../pages/Home"
import Projects from "../pages/Projects"
import About from "../pages/About"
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
                <Route path="projetos" element={<Projects />} />
                <Route path="sobre" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
