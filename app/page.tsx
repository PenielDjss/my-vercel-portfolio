import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Parcours } from "@/components/parcours"
import { Projets } from "@/components/projets"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Parcours />
      <Projets />
      <Contact />
      <Footer />
    </main>
  )
}
