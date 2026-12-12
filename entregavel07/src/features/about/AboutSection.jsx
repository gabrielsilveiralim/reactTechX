import { skills } from "../skills/skills";
import Container from "../../components/layout/container/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import projects from "../projects/projects";
import experience from "../experience/experience";

const PROJECTS_COUNT = projects.length;
const STARTED_PROGRAMMING = "2025-08-01";

function getExperience(startDate) {
  const start = new Date(`${startDate}T12:00:00`);
  const today = new Date();

  let years = today.getFullYear() - start.getFullYear();

  const anniversary = new Date(start);
  anniversary.setFullYear(start.getFullYear() + years);

  if (anniversary > today) years--;

  if (years <= 0) {
    let months =
      (today.getFullYear() - start.getFullYear()) * 12 +
      today.getMonth() -
      start.getMonth();

    if (today.getDate() < start.getDate()) months--;

    months = Math.max(0, months);

    return months === 1 ? "1 mês" : `${months} meses`;
  }

  return `${years}+ ${years === 1 ? "ano" : "anos"}`;
}

export default function AboutSection() {

  const metrics = [
    {
      value: String(PROJECTS_COUNT).padStart(2, "0"),
      label: "Projetos em destaque",
      href: "#projetos",
    },
    {
      value: getExperience(STARTED_PROGRAMMING),
      label: "Tempo de experiência",
      href: "#sobre",
    },
    {
      value: String(skills.length).padStart(2, "0"),
      label: "Tecnologias utilizadas",
      href: "#habilidades",
    },
    {
      value: String(experience.length).padStart(2, "0"),
      label: "Experiências profissionais",
      href: "#experiencia",
    },
  ];

  return (
    <section id="sobre" className="scroll-mt-24 pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-56 lg:pb-28" >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div>
            <SectionTitle eyebrow="Sobre" title="Quem está por trás do código" description="" className="lg:[&_h2]:text-[45px]" />
            <div className="mt-10 space-y-7 text-base leading-relaxed text-white/80 sm:text-lg lg:text-[19px] lg:leading-[1.65]">
              <p>
                Sou desenvolvedor de software e graduando em Análise e Desenvolvimento de Sistemas, com interesse em arquitetura de software, inteligência artificial e automação de processos.
              </p>

              <p>               
                Minha experiência envolve a construção de sistemas corporativos,
                desenvolvimento de APIs, integração de serviços, processamento de dados
                e implantação de aplicações em ambientes conteinerizados.
              </p>

              <p>
                Busco compreender todo o ciclo de desenvolvimento de software,
                da identificação do problema à implantação em produção,
                
                priorizando escalabilidade, segurança, desempenho e qualidade de código.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 content-start gap-x-8 gap-y-8 lg:pt-16">
            {metrics.map((metric) => {
              const content = (
                <div className="h-full py-6 pr-3 sm:py-8 sm:pr-6">
                  <p className="break-words text-4xl font-semibold tracking-tight text-white sm:text-[43px] lg:text-[55px]">
                    {metric.value}
                  </p>

                  <p className="mt-4 max-w-52 text-xs leading-relaxed text-white/50 sm:text-sm lg:text-base">
                    {metric.label}
                  </p>
                </div>
              );

              return metric.external ? (
                <a key={metric.label} href={metric.href} target="_blank" rel="noopener noreferrer" className="group" >
                  {content}
                </a>
              ) : (
                <a key={metric.label} href={metric.href} className="group" >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
