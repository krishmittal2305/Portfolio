"use client"

import { GraduationCap, Award, BookOpen, Trophy } from "lucide-react"

export function AcademicTimeline() {
  const academicMilestones = [
    {
      year: "2023-2027",
      title: "B.Tech Computer Science & Engineering",
      institution: "VIT",
      grade: "8.96/10.0 CGPA",
      icon: GraduationCap,
      achievements: ["(CGPA > 8.5)", "Core Team Member - Advitya 25", "Active in Technical Clubs"],
    },
    {
      year: "2022-2023",
      title: "Senior Secondary (12th)",
      institution: "Seth Bhagwan Dass Sr Sec School, New Delhi",
      grade: "88%",
      icon: BookOpen,
      achievements: ["Science Stream (PCM)", "Strong foundation in Mathematics", "Computer Science specialization"],
    },
    {
      year: "2020-2021",
      title: "Secondary (10th)",
      institution: "Seth Bhagwan Dass Sr Sec School, New Delhi",
      grade: "91%",
      icon: Award,
      achievements: [
        "Excellent academic performance",
        "Mathematics and Science focus",
        "Leadership qualities development",
      ],
    },
  ]

  const certifications = [
    {
      title: "Google Cloud Generative AI",
      provider: "SmartBridge",
      year: "2024",
      icon: Trophy,
    },
    {
      title: "Introduction to Machine Learning",
      provider: "NPTEL (IIT Kharagpur)",
      year: "2024",
      icon: Trophy,
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Academic Journey</h2>
          <p className="text-muted-foreground">Educational milestones and achievements</p>
        </div>

        {/* Academic Timeline */}
        <div className="space-y-8 mb-16">
          {academicMilestones.map((milestone, index) => {
            const Icon = milestone.icon
            return (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1 glass rounded-lg p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{milestone.title}</h3>
                      <p className="text-primary font-medium">{milestone.institution}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-muted-foreground">{milestone.year}</span>
                      <p className="text-lg font-bold text-green-400">{milestone.grade}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-2">
                    {milestone.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm text-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center text-foreground">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon
              return (
                <div key={index} className="glass rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <Icon className="w-8 h-8 text-yellow-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">{cert.title}</h4>
                      <p className="text-primary text-sm">{cert.provider}</p>
                      <span className="text-xs text-muted-foreground">{cert.year}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
