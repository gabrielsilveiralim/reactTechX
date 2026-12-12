import Container from "../container/Container";

export default function Footer() {
  return (
    <footer className="py-8">
      <Container className="flex text-sm text-white/50 justify-between">
        <p>© {new Date().getFullYear()} Gabriel Lima</p>
        <a href="#inicio" className="transition-colors hover:text-cyan-300">
          Voltar ao início ↑
        </a>
      </Container>
    </footer>
  );
}
