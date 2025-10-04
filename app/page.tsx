import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { FloatingElements } from "@/components/floating-elements"
import { StatsSection } from "@/components/stats-section"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <ScrollProgress />
      <FloatingElements />
      <Navigation />
      <main>
        <Hero />
        <StatsSection />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
