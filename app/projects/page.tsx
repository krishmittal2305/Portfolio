import { Navigation } from "@/components/navigation"
import { ProjectsSection } from "@/components/projects-section"
import { GitHubStats } from "@/components/github-stats"

export default function Projects() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ProjectsSection />
        <GitHubStats />
      </div>
    </main>
  )
}
