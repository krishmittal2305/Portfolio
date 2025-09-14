import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Brain, Calendar, Target } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "CineMatch - AI Movie Recommendation System",
      description:
        "Built intelligent movie recommendation system using Machine Learning algorithms serving 5000+ movies with 92% accuracy using cosine similarity algorithm.",
      image: "/cinematch.png",
      technologies: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "NumPy", "TMDB API"],
      features: [
        "Serves 5000+ movies with intelligent recommendations",
        "92% accuracy using cosine similarity algorithm",
        "Content-based filtering system",
        "Solves movie discovery in overwhelming catalogs",
      ],
      icon: Brain,
      date: "September 2025",
      github: "https://github.com/krishmittal2305/Movie_Recommender_System.git",
      demo: "https://movierecommenderk.streamlit.app/",
    },
    {
      title: "EVENZA - Event Management Platform",
      description:
        "Developed comprehensive web application for college event management handling 500+ student registrations with dynamic filtering and search functionality.",
      image: "/evenza.jpg",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Local Storage API"],
      features: [
        "Handles 500+ student registrations",
        "Dynamic filtering and search (60% improvement)",
        "Form validation and confirmation features",
        "Streamlined event participation process",
      ],
      icon: Calendar,
      date: "November 2024",
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Innovative solutions combining AI/ML expertise with full-stack development to solve real-world problems and
            serve thousands of users.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="glass overflow-hidden group hover:scale-[1.02] transition-all duration-300">
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute top-4 left-4">
                  <div className="glass rounded-full p-2">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="glass">
                    {project.date}
                  </Badge>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-balance">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                {/* Key Features */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="glass">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button variant="default" size="sm" className="flex-1">
                    <Github className="w-4 h-4 mr-2" />
                    View Code
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* GitHub Stats */}
        <div className="mt-16 text-center">
          <Card className="glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">GitHub Activity</h3>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3+</div>
                <div className="text-sm text-muted-foreground">Repositories</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">LeetCode Problems</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Students Mentored</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
