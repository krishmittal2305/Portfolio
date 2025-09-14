import { Navigation } from "@/components/navigation"
import { ContactSection } from "@/components/contact-section"

export default function Contact() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ContactSection />
      </div>
    </main>
  )
}
