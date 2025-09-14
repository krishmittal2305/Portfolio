import { Navigation } from "@/components/navigation"
import { SkillsSection } from "@/components/skills-section"
import { AlgorithmVisualizer } from "@/components/algorithm-visualizer"

export default function Skills() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <SkillsSection />
        <AlgorithmVisualizer />
      </div>
    </main>
  )
}
