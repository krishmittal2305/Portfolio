"use client"

import { useState, useEffect } from "react"
import { Terminal, Play } from "lucide-react"

export function TerminalAnimation() {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  const terminalLines = [
    "$ whoami",
    "krish-mittal",
    "$ cat skills.txt",
    "Python | C++ | JavaScript | Machine Learning",
    "$ ls projects/",
    "CineMatch/  EVENZA/  portfolio/",
    "$ git status",
    "On branch main - Ready to contribute!",
    "$ echo 'Building the future with code' 🚀",
  ]

  useEffect(() => {
    if (!isTyping) return

    const timer = setTimeout(() => {
      if (currentChar < terminalLines[currentLine]?.length) {
        setCurrentChar(currentChar + 1)
      } else if (currentLine < terminalLines.length - 1) {
        setTimeout(() => {
          setCurrentLine(currentLine + 1)
          setCurrentChar(0)
        }, 1000)
      } else {
        setIsTyping(false)
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [currentLine, currentChar, isTyping])

  const resetAnimation = () => {
    setCurrentLine(0)
    setCurrentChar(0)
    setIsTyping(true)
  }

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="glass rounded-lg p-6 font-mono text-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-primary" />
              <span className="text-primary font-semibold">krish@portfolio:~$</span>
            </div>
            <button
              onClick={resetAnimation}
              className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <Play className="w-3 h-3" />
              <span>Replay</span>
            </button>
          </div>

          <div className="space-y-2 min-h-[200px]">
            {terminalLines.map((line, index) => (
              <div key={index} className="flex">
                {index <= currentLine && (
                  <>
                    {line.startsWith("$") ? (
                      <span className="text-primary mr-2">$</span>
                    ) : (
                      <span className="text-muted-foreground mr-2">&gt;</span>
                    )}
                    <span className={line.startsWith("$") ? "text-yellow-400" : "text-green-400"}>
                      {index === currentLine
                        ? line.slice(line.startsWith("$") ? 2 : 0, currentChar)
                        : line.slice(line.startsWith("$") ? 2 : 0)}
                      {index === currentLine && isTyping && <span className="animate-pulse">|</span>}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
