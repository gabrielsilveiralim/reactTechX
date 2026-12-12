import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Container from "../../components/layout/container/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import ProjectCard from "./ProjectCard";
import projects from "./projects";

const DEBUG_SCROLL = false;
const SCROLL_START = 0.30;
const SCROLL_END = 0.92;

/**
 * Carrossel horizontal controlado pela rolagem vertical.
 * @author Gabriel
 * @example <ProjectsSection />
 */
export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const firstSlideRef = useRef(null);

  const totalProjects = projects.length;
  const [slideWidth, setSlideWidth] = useState(0);

  const [debug, setDebug] = useState({
    progress: 0,
    cardBottom: 0,
    viewportHeight: 0,
  });

  useEffect(() => {
    const element = firstSlideRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setSlideWidth(entry.contentRect.width);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 64px", "end end"],
  });

  const travel = Math.max(0, totalProjects - 1) * slideWidth;

  const x = useTransform(
    scrollYProgress,
    [0, SCROLL_START, SCROLL_END, 1],
    [0, 0, -travel, -travel]
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!DEBUG_SCROLL) return;

    const card = firstSlideRef.current?.querySelector("article");
    const cardBottom = card?.getBoundingClientRect().bottom ?? 0;

    setDebug({
      progress,
      cardBottom,
      viewportHeight: window.innerHeight,
    });
  });

  const sidePadding = slideWidth
    ? `calc(50vw - ${slideWidth / 2}px)`
    : "4vw";

  const phase =
    debug.progress < SCROLL_START
      ? "ANTES DO MOVIMENTO"
      : debug.progress < SCROLL_END
        ? "CARROSSEL EM MOVIMENTO"
        : "CARROSSEL FINALIZADO";

  return (
    <section ref={sectionRef} id="projetos"
      className="relative scroll-mt-16 md:mt-20"
      style={{ height: `${Math.max(1, totalProjects) * 100}svh` }}>
      {/* MARCADORES DE INICIO E FIM DA SECAO */}
      {DEBUG_SCROLL && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-40 border-t border-emerald-400">
            <span className="bg-emerald-500 px-2 py-1 font-mono text-[10px] text-black">
              SECTION START
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 border-b border-rose-400">
            <span className="bg-rose-500 px-2 py-1 font-mono text-[10px] text-white">
              SECTION END
            </span>
          </div>
        </>
      )}

      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden">

        {/* IDENTIFICACAO DA SECAO */}
        <Container className="relative z-20 shrink-0 pt-3">
          <SectionTitle eyebrow="Projetos" title="" description="" className="mb-0!" />
        </Container>

        {/* AREA VISIVEL DO CARROSSEL */}
        <div className="relative flex min-h-0 flex-1 items-center overflow-visible">

          {/* ENGINEERING ATRAS DOS CARDS */}
          <div aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-3 sm:-top-4 lg:-top-5 xl:-top-6 z-0 select-none whitespace-nowrap text-center font-bold leading-none tracking-[-0.09em] text-transparent"
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: "clamp(44px, 15vw, 240px)",
              WebkitTextStroke: "1.6px #303030",
            }}>
            ENGINEERING
          </div>

          {/* CARROSSEL */}
          <motion.div
            style={{
              x,
              paddingLeft: sidePadding,
              paddingRight: sidePadding,
            }}
            className="relative z-10 flex w-max items-center">
            {projects.map((project, index) => (
              <div key={project.id ?? project.title} ref={index === 0 ? firstSlideRef : undefined}
                className="flex w-[92vw] shrink-0 items-center justify-center sm:w-[72vw] lg:w-[52vw]">
                <ProjectCard project={project} index={index} progress={scrollYProgress} total={totalProjects} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* LIMITES VISIVEIS DO STICKY */}
        {DEBUG_SCROLL && (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 z-40 border-t border-cyan-400/80">
              <span className="absolute right-2 top-1 bg-cyan-600 px-2 py-1 font-mono text-[10px] text-white">
                PIN TOP
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 border-b border-amber-400/80">
              <span className="absolute bottom-1 right-2 bg-amber-500 px-2 py-1 font-mono text-[10px] text-black">
                PIN BOTTOM
              </span>
            </div>
          </>
        )}
      </div>

      {/* PAINEL TEMPORARIO DE DEPURACAO */}
      {DEBUG_SCROLL && (
        <div className="pointer-events-none fixed right-4 top-20 z-[80] w-56 border border-white/30 bg-black/95 p-3 font-mono text-[11px] text-white shadow-xl">
          <p className="mb-3 font-bold text-cyan-400">
            SCROLL DEBUG
          </p>

          <div className="space-y-2">
            <p>Progresso: {(debug.progress * 100).toFixed(1)}%</p>
            <p>Horizontal START: 30%</p>
            <p>Horizontal END: 92%</p>
            <p className="text-amber-300">{phase}</p>

            <div className="h-2 overflow-hidden bg-white/20">
              <div className="h-full bg-cyan-400"
                style={{
                  width: `${Math.min(100, debug.progress * 100)}%`,
                }} />
            </div>

            <div className="border-t border-white/20 pt-2">
              <p>Card bottom: {Math.round(debug.cardBottom)}px</p>
              <p>Tela: {debug.viewportHeight}px</p>

              <p
                className={
                  debug.cardBottom > debug.viewportHeight
                    ? "mt-1 font-bold text-red-400"
                    : "mt-1 font-bold text-green-400"
                }>
                {debug.cardBottom > debug.viewportHeight
                  ? "CARD CORTADO"
                  : "CARD VISIVEL"}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
