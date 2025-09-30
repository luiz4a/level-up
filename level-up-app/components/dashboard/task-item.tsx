"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Trash2, Calendar } from "lucide-react"
import { MotivationalToast } from "@/components/dashboard/motivational-toast"

interface Task {
  id: string
  title: string
  description: string | null
  category: string
  points: number
  completed: boolean
  due_date: string | null
}

interface TaskItemProps {
  task: Task
  userId: string
}

export function TaskItem({ task }: TaskItemProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showMotivation, setShowMotivation] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)
  const [leveledUp, setLeveledUp] = useState(false)
  const [newLevel, setNewLevel] = useState(0)
  const router = useRouter()
  const supabase = createClient()

  const handleToggleComplete = async () => {
    setIsLoading(true)
    try {
      const { error: taskError } = await supabase
        .from("tasks")
        .update({
          completed: !task.completed,
          completed_at: !task.completed ? new Date().toISOString() : null,
        })
        .eq("id", task.id)

      if (taskError) throw taskError

      if (!task.completed) {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        if (!user) throw new Error("User not found")

        // Get current profile
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single()

        if (profileError) throw profileError

        const newPoints = profile.total_points + task.points
        const currentLevel = profile.level
        const pointsForNextLevel = currentLevel * 100

        // Check if user leveled up
  const didLevelUp = newPoints >= pointsForNextLevel
  const calculatedNewLevel = didLevelUp ? currentLevel + 1 : currentLevel

        // Update profile with new points and level
        const { error: updateError } = await supabase
          .from("profiles")
          .update({
            total_points: newPoints,
            level: calculatedNewLevel,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id)

        if (updateError) throw updateError

        // Show motivational feedback
        setEarnedPoints(task.points)
  setLeveledUp(didLevelUp)
        setNewLevel(calculatedNewLevel)
        setShowMotivation(true)
      }

      router.refresh()
    } catch (err) {
      console.error("[v0] Failed to toggle task:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return

    setIsLoading(true)
    try {
      const { error } = await supabase.from("tasks").delete().eq("id", task.id)

      if (error) throw error

      router.refresh()
    } catch (err) {
      console.error("[v0] Failed to delete task:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <>
      <Card
        className={`p-4 bg-card border-border hover:border-primary transition-colors ${
          task.completed ? "opacity-60" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className={`font-semibold ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                {task.title}
              </h3>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{task.points} pts</span>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full capitalize">
                {task.category}
              </span>
            </div>
            {task.description && (
              <p className={`text-sm mb-2 ${task.completed ? "text-muted-foreground" : "text-muted-foreground"}`}>
                {task.description}
              </p>
            )}
            {task.due_date && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Due: {formatDate(task.due_date)}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={task.completed ? "secondary" : "default"}
              size="sm"
              onClick={handleToggleComplete}
              disabled={isLoading}
            >
              {task.completed ? "Completed" : "Complete"}
            </Button>
            <Button variant="ghost" size="icon" onClick={handleDelete} disabled={isLoading}>
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
      </Card>

      <MotivationalToast
        open={showMotivation}
        onOpenChange={setShowMotivation}
        points={earnedPoints}
        leveledUp={leveledUp}
        newLevel={newLevel}
      />
    </>
  )
}
