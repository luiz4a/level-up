"use client"

import { Card } from "@/components/ui/card"
import { Trophy, Target, CheckCircle2, TrendingUp } from "lucide-react"
import { getLevelTitle } from "@/lib/gamification"

interface StatsOverviewProps {
  profile: {
    level: number
    total_points: number
  } | null
  tasks: Array<{
    id: string
    completed: boolean
  }>
}

export function StatsOverview({ profile, tasks }: StatsOverviewProps) {
  const completedTasks = tasks.filter((task) => task.completed).length
  const totalTasks = tasks.length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  // Calculate points needed for next level (simple formula: level * 100)
  const currentLevel = profile?.level || 1
  const pointsForNextLevel = currentLevel * 100
  const currentPoints = profile?.total_points || 0
  const pointsProgress = Math.min((currentPoints / pointsForNextLevel) * 100, 100)

  const levelTitle = getLevelTitle(currentLevel)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Current Level</span>
          <Trophy className="h-5 w-5 text-primary" />
        </div>
        <p className="text-3xl font-bold">{currentLevel}</p>
        <p className="text-xs text-primary font-medium mb-2">{levelTitle}</p>
        <div className="mt-2">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all" style={{ width: `${pointsProgress}%` }} />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {currentPoints} / {pointsForNextLevel} points
          </p>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Total Points</span>
          <Target className="h-5 w-5 text-primary" />
        </div>
        <p className="text-3xl font-bold">{currentPoints}</p>
        <p className="text-xs text-muted-foreground mt-2">Keep completing tasks to earn more!</p>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Tasks Completed</span>
          <CheckCircle2 className="h-5 w-5 text-primary" />
        </div>
        <p className="text-3xl font-bold">
          {completedTasks}/{totalTasks}
        </p>
        <p className="text-xs text-muted-foreground mt-2">{totalTasks - completedTasks} remaining</p>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Completion Rate</span>
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
        <p className="text-3xl font-bold">{completionRate}%</p>
        <p className="text-xs text-muted-foreground mt-2">Overall task completion</p>
      </Card>
    </div>
  )
}
