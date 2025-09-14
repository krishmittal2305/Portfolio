"use client"

import React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe, Wrench, Brain, GitBranch } from "lucide-react"

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("programming")

  const skillCategories = {
    programming: {
      icon: Code,
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 90 },
        { name: "Python", level: 90 },
        { name: "Java", level: 70 },
        { name: "JavaScript", level: 50 },
        { name: "SQL", level: 80 },
      ],
    },
    web: {
      icon: Globe,
      title: "Web Technologies",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "React.js", level: 80 },
        { name: "Node.js", level: 50 },
        { name: "Bootstrap", level: 60 },
      ],
    },
    ml: {
      icon: Brain,
      title: "Machine Learning",
      skills: [
        { name: "Scikit-Learn", level: 90 },
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 90 },
        { name: "Content-Based Filtering", level: 80 },
        { name: "Cosine Similarity", level: 75 },
      ],
    },
    tools: {
      icon: Wrench,
      title: "Tools & Platforms",
      skills: [
        { name: "Git", level: 90 },
        { name: "GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "PyCharm", level: 90 },
        { name: "Streamlit", level: 85 },
      ],
    },
    database: {
      icon: Database,
      title: "Databases",
      skills: [
        { name: "MySQL", level: 80 },
        { name: "MongoDB", level: 60 },
      ],
    },
  }

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            A comprehensive toolkit spanning full-stack development, machine learning, and modern development practices.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(skillCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-200 ${
                activeCategory === key ? "bg-primary text-primary-foreground" : "glass hover:bg-primary/20"
              }`}
            >
              <category.icon className="w-5 h-5" />
              {category.title}
            </button>
          ))}
        </div>

        {/* Skills Display */}
        <div className="max-w-4xl mx-auto">
          <Card className="glass p-8">
            <div className="flex items-center gap-3 mb-8">
              {React.createElement(skillCategories[activeCategory as keyof typeof skillCategories].icon, {
                className: "w-8 h-8 text-primary",
              })}
              <h3 className="text-2xl font-bold">
                {skillCategories[activeCategory as keyof typeof skillCategories].title}
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="secondary">{skill.level}%</Badge>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Certifications */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="glass px-4 py-2 text-sm">
              <GitBranch className="w-4 h-4 mr-2" />
              Google Cloud Generative AI - SmartBridge (2024)
            </Badge>
            <Badge variant="outline" className="glass px-4 py-2 text-sm">
              <Brain className="w-4 h-4 mr-2" />
              Introduction to Machine Learning - NPTEL IIT Kharagpur (2024)
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}
