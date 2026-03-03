"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowUpRight, Github, Terminal, Layout, Package, Zap } from "lucide-react"

const projects = [
  {
    title: "swift-ui",
    tagline: "Design system React. Leger, accessible, composable.",
    description:
      "Un design system TypeScript-first construit sur Radix UI. 30+ composants, theming complet, dark mode natif. Utilise en production par 3 equipes.",
    stack: ["TypeScript", "React", "Radix UI", "Tailwind"],
    icon: Layout,
    link: "#",
    github: "#",
  },
  {
    title: "forge-cli",
    tagline: "Scaffolding de projets. Une commande, zero friction.",
    description:
      "CLI TypeScript pour generer des projets configures en quelques secondes. Templates custom, detection auto de l'environnement, prompts interactifs.",
    stack: ["TypeScript", "Node.js", "Commander", "Inquirer"],
    icon: Terminal,
    link: "#",
    github: "#",
  },
  {
    title: "bundlr",
    tagline: "Analyseur de bundles. Visualisez, optimisez, livrez.",
    description:
      "Outil d'analyse visuelle de bundles JavaScript. Treemaps interactifs, comparaison avant/apres, suggestions d'optimisation automatiques.",
    stack: ["TypeScript", "Next.js", "D3.js", "Webpack"],
    icon: Package,
    link: "#",
    github: "#",
  },
  {
    title: "pulse",
    tagline: "Monitoring frontend. En temps reel, sans le bruit.",
    description:
      "Dashboard de monitoring des Web Vitals avec alertes intelligentes. Integration CI/CD, rapports automatises, zero configuration.",
    stack: ["TypeScript", "React", "WebSocket", "SQLite"],
    icon: Zap,
    link: "#",
    github: "#",
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>(0.1)
  const Icon = project.icon

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-foreground/15 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="mb-6 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-foreground">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex gap-2">
            <a
              href={project.github}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label={`GitHub de ${project.title}`}
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={project.link}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label={`Voir ${project.title}`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <h3 className="font-mono text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {project.tagline}
        </p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Projets() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>()

  return (
    <section id="projets" className="bg-secondary/50 px-6 py-32 md:py-40">
      <div className="mx-auto max-w-5xl">
        <div
          ref={ref}
          className={`mb-20 transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Projets
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {"Du code qui resout de vrais problemes."}
          </h2>
          <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            {"Open source, outils internes, produits — chaque projet est une opportunite de repousser les limites."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
