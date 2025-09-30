"use client"

import { useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Trophy, Sparkles, TrendingUp } from "lucide-react"

interface MotivationalToastProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  points: number
  leveledUp: boolean
  newLevel: number
}

const motivationalMessages = [
  "Amazing work! Keep it up!",
  "You're on fire! Keep crushing it!",
  "Fantastic progress! You're unstoppable!",
  "Great job! Every task brings you closer!",
  "Excellent! You're building momentum!",
  "Outstanding! Keep pushing forward!",
  "Brilliant! You're making it happen!",
  "Superb effort! Stay consistent!",
]

export function MotivationalToast({ open, onOpenChange, points, leveledUp, newLevel }: MotivationalToastProps) {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onOpenChange(false)
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [open, onOpenChange])

  if (!open) return null

  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-5">
      <Card className="p-6 bg-card border-primary shadow-lg max-w-sm">
        {leveledUp ? (
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Level Up!</h3>
              <p className="text-muted-foreground mb-2">You've reached Level {newLevel}!</p>
              <p className="text-sm text-primary font-medium">+{points} points earned</p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3">
              {points >= 20 ? (
                <Sparkles className="h-8 w-8 text-primary" />
              ) : (
                <TrendingUp className="h-8 w-8 text-primary" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Task Complete!</h3>
              <p className="text-muted-foreground mb-2">{randomMessage}</p>
              <p className="text-sm text-primary font-medium">+{points} points earned</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
