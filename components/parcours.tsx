"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const timeline = [
  {
    period: "2024 — Aujourd'hui",
    role: "Developpeur Frontend Senior",
    company: "Freelance",
    description:
      "Conception d'interfaces React/Next.js et d'outils CLI sur mesure pour des startups et scale-ups. Focus sur la performance et la DX.",
    stack: ["TypeScript", "Next.js", "React", "Node.js"],
  },
  {
    period: "2022 — 2024",
    role: "Developpeur Frontend",
    company: "Scale-up SaaS",
    description:
      "Refonte complete du design system. Migration vers TypeScript strict. Reduction de 40% du bundle size.",
    stack: ["TypeScript", "React", "Tailwind", "Storybook"],
  },
  {
    period: "2020 — 2022",
    role: "Developpeur Fullstack",
    company: "Startup EdTech",
    description:
      "Premier emploi, premieres batailles. Construction d'une plateforme de A a Z. Apprentissage accelere.",
    stack: ["JavaScript", "Vue.js", "Node.js", "PostgreSQL"],
  },
]

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timeline)[0]
  index: number
}) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>(0.2)

  return (
    <div
      ref={ref}
      className={`group relative grid gap-4 pb-16 last:pb-0 md:grid-cols-[200px_1fr] md:gap-12 transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col">
        <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {item.period}
        </span>
      </div>

      <div>
        <h3 className="text-lg font-medium text-foreground">
          {item.role}
          <span className="text-muted-foreground">{" · "}</span>
          <span className="text-muted-foreground">{item.company}</span>
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:border-foreground/20 group-hover:text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Parcours() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>()

  return (
    <section id="parcours" className="px-6 py-32 md:py-40">
      <div className="mx-auto max-w-3xl">
        <div
          ref={ref}
          className={`mb-20 transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Parcours
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {"Chaque ligne de code est une lecon."}
          </h2>
          <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            {"5 ans a construire, casser, et reconstruire. Voici les etapes qui ont forge ma vision du code."}
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-border md:left-[200px] md:block" />
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <TimelineItem key={item.period} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
