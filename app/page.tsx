import { HeroSection } from "@/components/hero-section"
import { Navigation } from "@/components/navigation"
import { TerminalAnimation } from "@/components/terminal-animation"
import { CodeVisualization } from "@/components/code-visualization"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <TerminalAnimation />
      <CodeVisualization />
    </main>
  )
}
