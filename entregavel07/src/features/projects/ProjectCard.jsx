import { useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/**
 * Card de apresentação dos projetos.
 * @author Gabriel
 * @example <ProjectCard project={project} index={0} progress={progress} total={4} />
 */
export default function ProjectCard({ project, index, progress, total }) {
  const [imageFailed, setImageFailed] = useState(false)

  const opacity = useTransform(progress, (value) => {
    const distance = Math.abs(value * Math.max(0, total - 1) - index)

    if (distance < 0.5) return 1
    if (distance < 1.5) return 0.65
    return 0.25
  })

  return (
    <motion.article style={{ opacity }}
      className="group h-[min(560px,calc(100svh-104px))] w-full min-w-0 px-2 sm:px-4 lg:h-[min(650px,calc(100svh-160px))]">
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4 transition-colors hover:border-white/25 sm:p-6 lg:p-7">

        <div className="flex shrink-0 justify-end">
          <span className="font-mono text-[10px] uppercase tracking-wider text-white/50 sm:text-xs">
            {project.category}
          </span>
        </div>

        {/* IMAGEM */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-3">
          {project.image && !imageFailed ? (
            <img src={project.image} alt={`Prévia do projeto ${project.title}`} onError={() => setImageFailed(true)}
              className="block max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
          ) : (
            <div className="text-center">
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                {project.type}
              </p>
              <p className="mt-3 text-xl font-semibold tracking-tight text-white/70 sm:text-3xl">
                {project.title}
              </p>
            </div>
          )}
        </div>

        {/* TITULO */}
        <div className="flex shrink-0 items-end justify-between gap-3">
          <span className="shrink-0 text-[clamp(3rem,7vw,7rem)] font-bold leading-none tracking-[-0.08em] text-transparent"
            style={{ WebkitTextStroke: '1px #555' }}>
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="min-w-0 text-right">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#c0c1ff]">
              {project.type}
            </p>

            <h3 className="text-lg font-semibold leading-tight tracking-[-0.045em] text-white sm:text-2xl lg:text-3xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* INFORMACOES */}
        <div className="shrink-0">
          <p className="mt-4 text-xs leading-relaxed text-white/60 sm:text-sm">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies?.map((technology) => (
              <li key={technology}
                className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] text-white/65 sm:text-[10px]">
                {technology}
              </li>
            ))}
          </ul>

          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/70 transition-colors hover:text-[#c0c1ff]">
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
