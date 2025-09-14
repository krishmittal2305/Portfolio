"use client"

import { useState } from "react"
import { Github, GitBranch, Star, Users, Code, Calendar, TrendingUp } from "lucide-react"

export function GitHubStats() {
  const [activeRepo, setActiveRepo] = useState("CineMatch")

  const githubStats = {
    totalRepos: 3,
    totalCommits: 15,
    totalStars: 0,
    followers: 0,
    following: 3,
    contributions: 10,
  }

  const repositories = [
    {
      name: "CineMatch",
      description: "AI-powered movie recommendation system using Machine Learning",
      language: "Python",
      stars: 0,
      forks: 0,
      commits: 9,
      technologies: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "TMDB API"],
      highlights: [
        "92% accuracy in user preference matching",
        "5000+ movies in database",
        "Content-based filtering algorithm",
      ],
    },
    {
      name: "EVENZA",
      description: "Comprehensive event management platform for college events",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      commits: 7,
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      highlights: [
        "500+ student registrations handled",
        "60% improvement in event discovery",
        "Dynamic filtering and search",
      ],
    },
    {
      name: "Portfolio-Website",
      description: "Modern portfolio website with dark theme and animations",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      commits: 8,
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      highlights: ["Responsive design", "Dark theme with glassmorphism", "Interactive animations"],
    },
  ]

  const contributionData = [
    { month: "Jan", contributions: 5 },
    { month: "Feb", contributions: 0 },
    { month: "Mar", contributions: 0 },
    { month: "Apr", contributions: 0 },
    { month: "May", contributions: 0 },
    { month: "Jun", contributions: 0 },
    { month: "Jul", contributions: 0 },
    { month: "Aug", contributions: 0 },
    { month: "Sep", contributions: 12 },

  ]

  const languageStats = [
    { language: "Python", percentage: 75, color: "bg-yellow-500" },
    { language: "JavaScript", percentage: 15, color: "bg-yellow-400" },
    { language: "TypeScript", percentage: 10, color: "bg-blue-500" },
    { language: "HTML/CSS", percentage: 0, color: "bg-orange-500" },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Github className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">GitHub Analytics</h2>
          </div>
          <p className="text-muted-foreground">Open source contributions and project statistics</p>
        </div>

        {/* GitHub Stats Overview */}
        <div className="grid md:grid-cols-6 gap-4 mb-12">
          {[
            { icon: Code, label: "Repositories", value: githubStats.totalRepos },
            { icon: GitBranch, label: "Commits", value: githubStats.totalCommits },
            { icon: Star, label: "Stars", value: githubStats.totalStars },
            { icon: Users, label: "Followers", value: githubStats.followers },
            { icon: TrendingUp, label: "Following", value: githubStats.following },
            { icon: Calendar, label: "Contributions", value: githubStats.contributions },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="glass rounded-lg p-4 text-center">
                <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Repository Showcase */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center text-foreground">Featured Repositories</h3>

          {/* Repository Tabs */}
          <div className="flex justify-center mb-6">
            <div className="flex space-x-1 bg-muted/20 rounded-lg p-1">
              {repositories.map((repo) => (
                <button
                  key={repo.name}
                  onClick={() => setActiveRepo(repo.name)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeRepo === repo.name
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {repo.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Repository Details */}
          {repositories
            .filter((repo) => repo.name === activeRepo)
            .map((repo) => (
              <div key={repo.name} className="glass rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">{repo.name}</h4>
                    <p className="text-muted-foreground mb-4">{repo.description}</p>
                  </div>
                  <div className="flex space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-foreground">{repo.stars}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GitBranch className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{repo.forks}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                      <span className="text-foreground">{repo.language}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-foreground mb-3">Technologies Used</h5>
                    <div className="flex flex-wrap gap-2">
                      {repo.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-foreground mb-3">Key Highlights</h5>
                    <ul className="space-y-1">
                      {repo.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full" />
                          <span className="text-sm text-foreground">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Language Statistics */}
        <div className="glass rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-6 text-foreground">Language Distribution</h3>
          <div className="space-y-4">
            {languageStats.map((lang, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">{lang.language}</span>
                  <span className="text-sm text-primary">{lang.percentage}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`${lang.color} h-2 rounded-full transition-all duration-1000`}
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
