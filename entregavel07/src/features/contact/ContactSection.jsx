import Container from "../../components/layout/container/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import Contact from "./Contact";

/**
 * Secao de contato do portfolio.
 * @author Gabriel
 * @example <ContactSection />
 */
export default function ContactSection() {
  return (
    <section id="contato"
      className="scroll-mt-24 pt-28 pb-24 sm:pt-36 sm:pb-32 lg:pt-44 lg:pb-40">
      <Container>
        <SectionTitle eyebrow="CONTATO" title="" description="" />

        <div className="mt-12 grid grid-cols-1 items-center gap-12 md:mt-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10 lg:gap-20 xl:gap-28">

          <div className="min-w-0">
            <h2 className="text-[clamp(2.5rem,10vw,5rem)] font-bold uppercase leading-[0.9] tracking-[-0.075em] md:text-[clamp(1.8rem,4.2vw,5rem)]">
              <span className="block text-white">
                Vamos
              </span>

              <span className="mt-2 block text-transparent"
                style={{ WebkitTextStroke: "1px #c0c1ff" }}>
                Conversar?
              </span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/55 sm:text-base">
              Tem uma ideia, um projeto ou uma oportunidade?
              Estou aberto a boas conversas e novos desafios.
            </p>
          </div>

          <div className="min-w-0 w-full">
            <Contact />
          </div>

        </div>
      </Container>
    </section>
  );
}
