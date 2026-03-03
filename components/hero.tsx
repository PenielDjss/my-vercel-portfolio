"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mx-auto max-w-4xl text-center">
        <div
          className={`transition-all duration-1000 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-6 font-mono text-sm tracking-widest text-muted-foreground uppercase">
            TypeScript / Frontend / CLI
          </p>
        </div>

        <h1
          className={`text-balance text-5xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-7xl lg:text-8xl transition-all duration-1000 delay-200 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {"Je code des interfaces"}
          <br />
          <span className="text-muted-foreground">{"qui parlent d'elles-memes."}</span>
        </h1>

        <p
          className={`mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl transition-all duration-1000 delay-400 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {"Interfaces frontend pixel-perfect. Outils CLI redoutablement efficaces. Le tout en TypeScript, avec une obsession pour le detail."}
        </p>

        <div
          className={`mt-12 flex items-center justify-center gap-4 transition-all duration-1000 delay-500 ease-out ${
            mounted
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="#projets"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all duration-300 hover:opacity-80"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:bg-secondary"
          >
            Me contacter
          </a>
        </div>
      </div>

      <div
        className={`absolute bottom-12 transition-all duration-1000 delay-700 ease-out ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <a
          href="#parcours"
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Defiler vers le bas"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
