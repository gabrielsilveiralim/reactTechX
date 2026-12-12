import Header from "../../components/layout/header/Header";
import Footer from "../../components/layout/footer/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f2f2f2]">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
