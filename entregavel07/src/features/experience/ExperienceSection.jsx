import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useReducedMotion } from "motion/react";
import Container from "../../components/layout/container/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import ExperienceItem from "./ExperienceItem";
import experience from "./experience";

/**
 * Timeline vertical de experiencias profissionais.
 * @author Gabriel
 * @example <ExperienceSection />
 */
export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [line, setLine] = useState({
    top: 0,
    height: 0,
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  useEffect(() => {
    const element = timelineRef.current;
    if (!element) return;

    function updateLine() {
      const markers = [...element.querySelectorAll("article span.rounded-full")]
        .filter((marker) => marker.getClientRects().length > 0);

      if (!markers.length) return;

      const parent = element.getBoundingClientRect();
      const first = markers[0].getBoundingClientRect();
      const last = markers[markers.length - 1].getBoundingClientRect();

      const start = first.top + first.height / 2;
      const end = last.top + last.height / 2;

      setLine({
        top: start - parent.top,
        height: Math.max(0, end - start),
      });
    }

    const observer = new ResizeObserver(updateLine);
    observer.observe(element);

    window.addEventListener("resize", updateLine);
    updateLine();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLine);
    };
  }, []);

  return (
    <section id="experiencia"
      className="relative scroll-mt-24 pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <Container>
        <SectionTitle eyebrow="Experiência" title="" description="" />

        <div ref={timelineRef} className="relative mt-8 lg:mt-12">
          <div aria-hidden="true"
            style={{ top: line.top, height: line.height }}
            className="pointer-events-none absolute left-0 w-px bg-white/10 md:left-[40%]" />

          <motion.div
            aria-hidden="true"
            style={{
              top: line.top,
              height: line.height,
              scaleY: reducedMotion ? 1 : scrollYProgress,
              originY: 0,
            }}
            className="pointer-events-none absolute left-0 w-px bg-white/60 md:left-[40%]" />

          <div className="relative">
            {experience.map((item) => (
              <ExperienceItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
