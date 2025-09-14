import { Card } from "@/components/ui/card"
import { GraduationCap, Award, Code, Users } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "CGPA: 8.96/10.0 at VIT Bhopal University",
    },
    {
      icon: Award,
      title: "Head Boy",
      description: "Consistent high performance at my high school",
    },
    {
      icon: Code,
      title: "Problem Solver",
      description: "50+ coding problems solved on LeetCode",
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Leading teams across multiple technical & non-technical clubs at VIT",
    },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            I'm a passionate Computer Science Engineering student at Vellore Institute of Technology, specializing in AI/ML and full-stack
            development with strong leadership experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="glass rounded-2xl p-8 text-center">
              <img
                src="/krish2.jpg"
                alt="Krish Mittal working"
                className="w-full max-w-sm mx-auto rounded-xl"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">My Journey</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Currently pursuing B.Tech in Computer Science and Engineering at Vellore Institute of Technology (2023-2027) with
                a strong focus on artificial intelligence and machine learning. I've built intelligent systems serving
                thousands of users and led technical teams across multiple college initiatives.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My passion lies in creating innovative solutions that solve real-world problems, from AI-powered
                recommendation systems to comprehensive event management platforms. I believe in continuous learning and
                sharing knowledge with the community.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <Card key={index} className="glass p-4 hover:scale-105 transition-transform duration-200">
                  <highlight.icon className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
