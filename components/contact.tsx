"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, Copy, Check } from "lucide-react"
import { useState } from "react"

const socials = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
]

export function Contact() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>()
  const [copied, setCopied] = useState(false)

  const email = "hello@devts.com"

  const handleCopy = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="px-6 py-32 md:py-40">
      <div className="mx-auto max-w-3xl">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Contact
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            {"Un projet en tete ?"}
            <br />
            <span className="text-muted-foreground">{"Parlons-en."}</span>
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            {"Disponible pour des missions freelance, des collaborations open source, ou simplement un bon echange technique."}
          </p>
        </div>

        <div
          className={`mt-14 transition-all duration-700 delay-200 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all duration-300 hover:opacity-80"
            >
              <Mail className="h-4 w-4" />
              {email}
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm text-muted-foreground transition-all duration-300 hover:border-foreground/20 hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {"Copie !"}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copier
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={`mt-16 flex gap-4 transition-all duration-700 delay-300 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                aria-label={social.label}
              >
                <Icon className="h-4 w-4" />
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:opacity-100" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
