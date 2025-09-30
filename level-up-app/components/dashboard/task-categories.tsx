"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dumbbell, BookOpen, Book, CheckCircle2, Plus } from "lucide-react"
import { CreateTaskDialog } from "@/components/dashboard/create-task-dialog"
import { TaskItem } from "@/components/dashboard/task-item"
import { useRouter } from "next/navigation"

interface Task {
  id: string
  title: string
  description: string | null
  category: string
  points: number
  completed: boolean
  due_date: string | null
}

interface TaskCategoriesProps {
  tasks: Task[]
  userId: string
}

export function TaskCategories({ tasks, userId }: TaskCategoriesProps) {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const router = useRouter()

  const categories = [
    { id: "all", label: "All Tasks", icon: CheckCircle2 },
    { id: "workout", label: "Workouts", icon: Dumbbell },
    { id: "study", label: "Study", icon: BookOpen },
    { id: "reading", label: "Reading", icon: Book },
    { id: "personal", label: "Personal", icon: CheckCircle2 },
  ]

  const filteredTasks = activeCategory === "all" ? tasks : tasks.filter((task) => task.category === activeCategory)

  const handleTaskCreated = () => {
    setIsCreateDialogOpen(false)
    router.refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your Tasks</h2>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6">
          {categories.map((category) => {
            const Icon = category.icon
            const categoryTasks = category.id === "all" ? tasks : tasks.filter((t) => t.category === category.id)
            return (
              <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{category.label}</span>
                <span className="text-xs text-muted-foreground">({categoryTasks.length})</span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        <TabsContent value={activeCategory}>
          {filteredTasks.length === 0 ? (
            <Card className="p-12 bg-card border-border text-center">
              <p className="text-muted-foreground mb-4">No tasks yet in this category</p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Task
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} userId={userId} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CreateTaskDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        userId={userId}
        onTaskCreated={handleTaskCreated}
        defaultCategory={activeCategory !== "all" ? activeCategory : undefined}
      />
    </div>
  )
}
