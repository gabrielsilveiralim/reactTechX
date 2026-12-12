import { motion, useReducedMotion } from "motion/react";
import { skills } from "./skills";

function SkillItem({ name, Icon }) {
  return (
    <div className="flex shrink-0 items-center gap-3 px-6 text-white/55 transition-colors duration-300 hover:text-white sm:px-10">
      <Icon aria-hidden="true" className="h-6 w-6 shrink-0" />
      <span className="whitespace-nowrap text-sm font-medium sm:text-base">
        {name}
      </span>
    </div>
  );
}

function SkillRow({ reverse = false, reduceMotion }) {
  const repeatedSkills = [...skills, ...skills];

  return (
    <div className="w-full overflow-hidden">
      <motion.div className="flex w-max gap-16 md:gap-36"
        animate={
          reduceMotion
            ? { x: 0 }
            : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }
        }
        transition={{
          duration: 35,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }} >
        {repeatedSkills.map((skill, index) => (
          <SkillItem key={`${skill.name}-${index}`} name={skill.name} Icon={skill.Icon} />
        ))}
      </motion.div>
    </div>
  );
}

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="habilidades" aria-label="Tecnologias e habilidades" className="w-full overflow-hidden space-y-8 py-16 sm:space-y-12 sm:py-24">
      <SkillRow reduceMotion={reduceMotion} />
      <SkillRow reverse reduceMotion={reduceMotion} />
    </section>
  );
}
