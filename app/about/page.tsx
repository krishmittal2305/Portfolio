import { Navigation } from "@/components/navigation"
import { AboutSection } from "@/components/about-section"
import { AcademicTimeline } from "@/components/academic-timeline"

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <AboutSection />
        <AcademicTimeline />
      </div>
    </main>
  )
}
