import { motion, useReducedMotion } from "motion/react";

/**
 * Apresenta uma experiencia na timeline.
 * @author Gabriel
 * @example <ExperienceItem item={experience[0]} />
 */
export default function ExperienceItem({ item }) {
  const reducedMotion = useReducedMotion();

  return (
    <article
      className="relative grid content-start gap-8 pl-8 pt-0 pb-16 md:pb-24 last:pb-0 md:grid-cols-[0.8fr_1.2fr] md:items-start md:content-start md:gap-0 md:pl-0"
    >
      {/* Empresa, cargo e periodo */}
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: reducedMotion ? 0 : 0.6 }}
        className="flex flex-col gap-3 md:pr-12 lg:pr-20">
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-3xl lg:text-4xl">
          {item.organization}
        </h3>

        <p className="text-sm leading-6 text-white/60 sm:text-base">
          {item.role}
        </p>

        <span className="font-mono text-[11px] uppercase tracking-wide text-white/40">
          {item.period}
        </span>
      </motion.div>

      {/* Atividades */}
      <div className="relative md:pl-10 lg:pl-14">

        {/* Circulo desktop */}
        <span aria-hidden="true"
          className="absolute -left-[5px] top-2 hidden size-[11px] rounded-full border border-white bg-[#050505] md:block" />

        {/* Circulo mobile */}
        <span aria-hidden="true"
          className="absolute -left-[37px] top-2 size-[11px] rounded-full border border-white bg-[#050505] md:hidden" />

        <ul className="max-w-2xl space-y-5">
          {item.description?.map((description, index) => (
            <motion.li key={description} initial={reducedMotion ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : index * 0.12,
              }}
              className="flex items-start gap-3 text-sm leading-7 text-white/65 sm:text-base">
              <span className="shrink-0 text-white/40">
                -
              </span>

              <span>{description}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </article>
  );
}
