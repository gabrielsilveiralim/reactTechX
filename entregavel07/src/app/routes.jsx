import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout";
import Home from "../pages/Home/Home";

function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <a href="/" className="mt-5 inline-block text-cyan-300 hover:underline" >
        Voltar ao início
      </a>
    </section>
  );
}

export default function RoutesApp() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
