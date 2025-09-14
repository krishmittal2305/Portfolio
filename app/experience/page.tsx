import { Navigation } from "@/components/navigation"
import { ExperienceSection } from "@/components/experience-section"
import { LeadershipMetrics } from "@/components/leadership-metrics"

export default function Experience() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ExperienceSection />
        <LeadershipMetrics />
      </div>
    </main>
  )
}
