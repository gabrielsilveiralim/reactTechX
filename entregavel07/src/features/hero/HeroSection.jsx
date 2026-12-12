import "@fontsource/space-grotesk/600.css";
import Container from "../../components/layout/container/Container";

/**
 * Seção principal de apresentação.
 * @author Gabriel
 * @example <HeroSection />
 */
export default function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#050505] py-16 pb-32 lg:pb-40 text-[#f2f2f2]">
      <Container>
        <div className="grid w-full items-end gap-12 lg:grid-cols-[1.6fr_0.7fr] lg:gap-10">

          {/* TITULO */}
          <div className="min-w-0">
            <h1 className="text-[clamp(2.8rem,10.5vw,9.5rem)] font-semibold uppercase leading-[0.85] tracking-[-0.075em]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              <span className="block text-[#f2f2f2]">Gabriel</span>
              <span className="mt-3 block text-transparent" style={{ WebkitTextStroke: "1px #c0c1ff" }}>
                Lima
              </span>
            </h1>
          </div>

          {/* APRESENTACAO */}
          <div className="max-w-lg justify-self-end lg:translate-y-14 xl:translate-y-30">
            <p className="mb-4 font-mono text-[10px] uppercase leading-6 tracking-[0.12em] text-white/45 sm:text-xs">
              Software &amp; AI Development — São Luís, BR
            </p>

            <p className="text-sm leading-relaxed text-white/65 sm:text-base lg:text-lg">
              Desenvolvimento de sistemas com foco em arquitetura de software, integração de serviços, automação e inteligência artificial.
            </p>
          </div>
        </div>
      </Container>

      {/* SCROLL ESQUERDO */}
      <a href="#sobre" className="absolute bottom-8 left-4 flex items-center gap-3 sm:left-8 lg:left-12">
        <span className="h-7 w-px bg-white/40 animate-scroll-cue" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          Scroll
        </span>
      </a>

      {/* LINHA CENTRAL */}
      <a href="#sobre" aria-label="Ir para a seção Sobre" className="absolute bottom-0 left-1/2 flex h-12 w-8 -translate-x-1/2 justify-center">
        <span className="h-full w-px bg-white/40 animate-scroll-cue" />
      </a>
    </section>
  );
}
