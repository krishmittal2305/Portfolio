"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Download, Code, Terminal } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home", icon: Terminal },
    { href: "/about", label: "About", icon: Code },
    { href: "/skills", label: "Skills", icon: Code },
    { href: "/projects", label: "Projects", icon: Code },
    { href: "/experience", label: "Experience", icon: Code },
    { href: "/contact", label: "Contact", icon: Code },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-xl font-bold text-primary">
            <Terminal className="w-6 h-6" />
            <span>Krish.dev</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-1 transition-colors duration-200 ${
                    pathname === item.href ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <Button 
  variant="outline" 
  size="sm" 
  className="ml-4 bg-transparent"
  asChild
>
  <a 
    href="https://drive.google.com/file/d/1aSZQnIXUWL8al8tBs-Aan8J43ggZ3iTW/view?usp=sharing" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Download className="w-4 h-4 mr-2" />
    Resume
  </a>
</Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-lg p-4">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-2 py-2 transition-colors duration-200 ${
                    pathname === item.href ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <Button 
  variant="outline" 
  size="sm" 
  className="mt-4 w-full bg-transparent"
  asChild
>
  <a 
    href="https://drive.google.com/file/d/1aSZQnIXUWL8al8tBs-Aan8J43ggZ3iTW/view?usp=sharing" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Download className="w-4 h-4 mr-2" />
    Resume
  </a>
</Button> 
          </div>
        )}
      </div>
    </nav>
  )
}
