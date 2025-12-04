"use client"

import { Progress } from "@/components/ui/progress"
import { useEffect, useState } from "react"

export function LoadingBar() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const updateProgress = () => {
      setProgress((oldProgress) => {
        if (oldProgress >= 90) {
          return 90
        }
        const diff = Math.random() * 15 + 5
        return Math.min(oldProgress + diff, 90)
      })
    }

    const timer = setInterval(updateProgress, 150)

    return () => {
      clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    const handleLoad = () => {
      setProgress(100)
      setTimeout(() => {
        setIsVisible(false)
      }, 300)
    }

    if (document.readyState === "complete") {
      handleLoad()
    } else {
      window.addEventListener("load", handleLoad)
      return () => window.removeEventListener("load", handleLoad)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-9999">
      <Progress value={progress} className="h-1 rounded-none" />
    </div>
  )
}

