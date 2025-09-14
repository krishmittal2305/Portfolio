"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "3rd Year CSE Student at VIT"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full glass p-1 animate-glow">
              <img
                src="/professional-headshot-of-young-indian-computer-sci.jpg"
                alt="Krish Mittal"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance text-foreground">
            Hi, I'm <span className="text-foreground drop-shadow-[0_0_10px_rgba(100,108,255,0.5)]">Krish Mittal</span>
          </h1>

          {/* Typing Animation */}
          <div className="text-xl md:text-2xl text-foreground mb-8 h-8">
            {displayText}
            <span className="animate-pulse text-foreground">|</span>
          </div>

          {/* Description */}
          <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto text-pretty">
            Passionate about AI/ML and full-stack development. Building intelligent solutions and leading technical
            initiatives at VIT with a CGPA of 8.96/10.0.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="text-lg px-8 py-6" onClick={scrollToAbout}>
              View My Work
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              <Mail className="mr-2 w-5 h-5" />
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
  <Button variant="ghost" size="sm" className="glass" asChild>
    <a 
      href="https://github.com/krishmittal2305/" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="GitHub Profile"
    >
      <Github className="w-5 h-5" />
    </a>
  </Button>
  <Button variant="ghost" size="sm" className="glass" asChild>
    <a 
      href="https://www.linkedin.com/in/krish-mittal-32315628a" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="LinkedIn Profile"
    >
      <Linkedin className="w-5 h-5" />
    </a>
  </Button>
  <Button variant="ghost" size="sm" className="glass" asChild>
    <a 
      href="mailto:mittal.krish2305@gmail.com"
      aria-label="Send Email"
    >
      <Mail className="w-5 h-5" />
    </a>
  </Button>
  <Button variant="ghost" size="sm" className="glass" asChild>
    <a 
      href="tel:+919891691380"
      aria-label="Call Phone Number"
    >
      <Phone className="w-5 h-5" />
    </a>
  </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
