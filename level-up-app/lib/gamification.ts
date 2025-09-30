// Gamification utility functions

export function calculateLevel(totalPoints: number): number {
  // Simple level calculation: every 100 points = 1 level
  return Math.floor(totalPoints / 100) + 1
}

export function getPointsForNextLevel(currentLevel: number): number {
  return currentLevel * 100
}

export function getProgressToNextLevel(totalPoints: number, currentLevel: number): number {
  const pointsForCurrentLevel = (currentLevel - 1) * 100
  const pointsForNextLevel = currentLevel * 100
  const pointsInCurrentLevel = totalPoints - pointsForCurrentLevel
  const pointsNeededForLevel = pointsForNextLevel - pointsForCurrentLevel

  return Math.min((pointsInCurrentLevel / pointsNeededForLevel) * 100, 100)
}

export function getLevelTitle(level: number): string {
  if (level >= 50) return "Legendary Master"
  if (level >= 40) return "Epic Champion"
  if (level >= 30) return "Elite Warrior"
  if (level >= 20) return "Skilled Veteran"
  if (level >= 10) return "Rising Star"
  if (level >= 5) return "Dedicated Learner"
  return "Beginner"
}

export function getMotivationalMessage(completedTasks: number, level: number): string {
  if (completedTasks === 0) {
    return "Start your journey by completing your first task!"
  }

  if (completedTasks < 5) {
    return "Great start! Keep building that momentum!"
  }

  if (completedTasks < 10) {
    return "You're on a roll! Consistency is key!"
  }

  if (level >= 10) {
  return "Incredible progress! You're a true Level Up champion!"
  }

  return "Amazing work! You're crushing your goals!"
}
