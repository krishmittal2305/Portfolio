"use client"

import { Users, TrendingUp, Target, Award, MessageCircle } from "lucide-react"

export function LeadershipMetrics() {
  const metrics = [
    {
      icon: Users,
      value: "25+",
      label: "Team Members Led",
      description: "Cross-functional teams in Advitya 25",
      color: "text-blue-400",
    },
    {
      icon: TrendingUp,
      value: "40%",
      label: "Membership Growth",
      description: "Hindi Club membership increase",
      color: "text-green-400",
    },
    {
      icon: MessageCircle,
      value: "15K+",
      label: "Students Reached",
      description: "Through social media campaigns",
      color: "text-purple-400",
    },
    {
      icon: Target,
      value: "100+",
      label: "Students Mentored",
      description: "In programming workshops",
      color: "text-orange-400",
    },
  ]

  const leadershipSkills = [
    { skill: "Team Leadership", level: 95 },
    { skill: "Project Management", level: 88 },
    { skill: "Public Speaking", level: 85 },
    { skill: "Strategic Planning", level: 90 },
    { skill: "Mentoring", level: 92 },
    { skill: "Event Coordination", level: 87 },
  ]

  const achievements = [
    {
      icon: Award,
      title: "Core Team Member",
      organization: "Advitya 25 - Annual Flagship Fest",
      period: "Dec 2024 - Present",
      impact: "Leading cross-functional teams ensuring seamless event execution",
    },
    {
      icon: MessageCircle,
      title: "PR Lead",
      organization: "Hindi Club, VIT Bhopal",
      period: "Oct 2024 - Present",
      impact: "Strategic social media campaigns reaching 15K+ students",
    },
    {
      icon: Users,
      title: "Core Member, Technical Team",
      organization: "iCreate Club, VIT Bhopal",
      period: "Sep 2024 - Present",
      impact: "Conducted 3 workshops mentoring 100+ students",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Leadership Impact</h2>
          <p className="text-muted-foreground">Quantified leadership achievements and team impact</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="glass rounded-lg p-6 text-center">
                <Icon className={`w-8 h-8 mx-auto mb-4 ${metric.color}`} />
                <div className="text-3xl font-bold text-foreground mb-2">{metric.value}</div>
                <div className="text-sm font-medium text-foreground mb-1">{metric.label}</div>
                <div className="text-xs text-muted-foreground">{metric.description}</div>
              </div>
            )
          })}
        </div>

        {/* Leadership Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-foreground">Leadership Skills</h3>
          <div className="glass rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {leadershipSkills.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-foreground">{item.skill}</span>
                    <span className="text-sm text-primary">{item.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-primary/60 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Positions */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center text-foreground">Leadership Positions</h3>
          <div className="space-y-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div key={index} className="glass rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h4 className="text-lg font-semibold text-foreground">{achievement.title}</h4>
                        <span className="text-sm text-muted-foreground">{achievement.period}</span>
                      </div>
                      <p className="text-primary font-medium mb-2">{achievement.organization}</p>
                      <p className="text-sm text-foreground">{achievement.impact}</p>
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
