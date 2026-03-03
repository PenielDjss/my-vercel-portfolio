import { Terminal } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Terminal className="h-4 w-4" />
          <span className="font-mono text-xs">{"dev.ts"}</span>
        </div>
        <p className="text-center font-mono text-xs text-muted-foreground">
          {"Concu et code avec soin. TypeScript, evidemment."}
        </p>
      </div>
    </footer>
  )
}
