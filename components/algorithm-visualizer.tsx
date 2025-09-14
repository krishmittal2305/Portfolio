"use client"

import { useState } from "react"
import { Play, Pause, RotateCcw, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AlgorithmVisualizer() {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [sorting, setSorting] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [comparing, setComparing] = useState([-1, -1])

  const bubbleSort = async () => {
    setSorting(true)
    const arr = [...array]
    const n = arr.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([j, j + 1])
        await new Promise((resolve) => setTimeout(resolve, 500))

        if (arr[j] > arr[j + 1]) {
          ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          setArray([...arr])
          await new Promise((resolve) => setTimeout(resolve, 300))
        }
      }
    }

    setComparing([-1, -1])
    setSorting(false)
  }

  const resetArray = () => {
    setArray([64, 34, 25, 12, 22, 11, 90])
    setComparing([-1, -1])
    setSorting(false)
  }

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 7 }, () => Math.floor(Math.random() * 90) + 10)
    setArray(newArray)
    setComparing([-1, -1])
  }

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Algorithm Visualizer</h2>
          <p className="text-muted-foreground">Interactive Bubble Sort Implementation</p>
        </div>

        <div className="glass rounded-lg p-6">
          {/* Controls */}
          <div className="flex justify-center space-x-4 mb-8">
            <Button onClick={bubbleSort} disabled={sorting} className="flex items-center space-x-2">
              {sorting ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{sorting ? "Sorting..." : "Start Sort"}</span>
            </Button>

            <Button
              onClick={resetArray}
              disabled={sorting}
              variant="outline"
              className="flex items-center space-x-2 bg-transparent"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </Button>

            <Button
              onClick={generateRandomArray}
              disabled={sorting}
              variant="outline"
              className="flex items-center space-x-2 bg-transparent"
            >
              <Zap className="w-4 h-4" />
              <span>Random</span>
            </Button>
          </div>

          {/* Array Visualization */}
          <div className="flex justify-center items-end space-x-2 h-64">
            {array.map((value, index) => (
              <div
                key={index}
                className={`flex flex-col items-center transition-all duration-300 ${
                  comparing.includes(index) ? "scale-110" : ""
                }`}
              >
                <div
                  className={`w-12 rounded-t transition-all duration-300 ${
                    comparing.includes(index) ? "bg-yellow-500" : "bg-gradient-to-t from-primary to-primary/60"
                  }`}
                  style={{ height: `${(value / 90) * 200}px` }}
                />
                <span className="text-xs mt-2 font-mono">{value}</span>
              </div>
            ))}
          </div>

          {/* Algorithm Info */}
          <div className="mt-8 p-4 bg-black/20 rounded-lg">
            <h3 className="font-semibold mb-2">Bubble Sort Algorithm</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-primary font-medium">Time Complexity:</span>
                <p>O(n²) worst case</p>
              </div>
              <div>
                <span className="text-primary font-medium">Space Complexity:</span>
                <p>O(1) in-place</p>
              </div>
              <div>
                <span className="text-primary font-medium">Stability:</span>
                <p>Stable sorting</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
