import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, TrendingUp, Award, Megaphone, Code } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Core Team Member",
      organization: "Advitya 25 - Annual Flagship Techno-Cultural Fest",
      location: "VIT Bhopal, MP",
      period: "Dec 2024 - Present",
      type: "Leadership",
      icon: Award,
      description: "Leading cross-functional teams for VIT Bhopal's premier techno-cultural festival.",
      achievements: [
        "Leading cross-functional teams of 25+ volunteers",
        "Ensuring seamless event execution",
        "Facilitating communication between stakeholders and technical teams",
      ],
      skills: ["Team Leadership", "Event Management", "Cross-functional Coordination"],
    },
    {
      title: "PR Lead",
      organization: "Hindi Club",
      location: "VIT Bhopal, MP",
      period: "Oct 2024 - Present",
      type: "Marketing & PR",
      icon: Megaphone,
      description: "Driving strategic marketing initiatives and community engagement for the Hindi Club.",
      achievements: [
        "Increased club membership by 40% through strategic campaigns",
        "Managed content creation reaching 15,000+ students",
        "Developed marketing strategies for cultural events and competitions",
      ],
      skills: ["Digital Marketing", "Content Strategy", "Social Media Management"],
    },
    {
      title: "Core Member, Technical Team",
      organization: "iCreate Club",
      location: "VIT Bhopal, MP",
      period: "Sep 2024 - Present",
      type: "Technical",
      icon: Code,
      description: "Mentoring students in programming fundamentals and organizing technical events.",
      achievements: [
        "Conducted 3 technical workshops on programming fundamentals",
        "Mentored 100+ students in coding and development",
        "Organized coding bootcamps and hackathon events",
      ],
      skills: ["Technical Mentoring", "Workshop Facilitation", "Event Organization"],
    },
  ]

  const achievements = [
    {
      title: "Head Boy",
      description: "Consistent academic excellence with leadership roles in school",
      icon: Award,
    },
    {
      title: "Active GitHub Contributor",
      description: "3+ repositories showcasing technical projects",
      icon: Code,
    },
    {
      title: "Problem Solving",
      description: "50+ coding problems solved on LeetCode platform",
      icon: TrendingUp,
    },
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Experience & <span className="text-primary">Leadership</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Leading technical initiatives, mentoring students, and driving growth across multiple organizations at VIT
            Bhopal.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="glass p-8 hover:scale-[1.02] transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Icon and Type */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 glass rounded-full flex items-center justify-center mb-4">
                      <exp.icon className="w-8 h-8 text-primary" />
                    </div>
                    <Badge variant="outline" className="glass">
                      {exp.type}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-primary font-medium mb-1">{exp.organization}</p>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    <div>
                      <h4 className="font-semibold mb-2">Skills Developed</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="glass text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Notable Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={index} className="glass p-6 text-center hover:scale-105 transition-transform duration-200">
                <achievement.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-bold mb-2">{achievement.title}</h4>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
