import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Target, Trophy, Zap, BookOpen, Dumbbell, Book, CheckCircle2 } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Level Up</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/pricing">
              <Button variant="ghost">Pricing</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
            Transform Your Life, <span className="text-primary">One Task at a Time</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            Level Up is a gamified task manager that turns your daily routines into an exciting journey of growth and
            achievement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                View Plans
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">Try up to 5 tasks without registration</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Everything You Need to <span className="text-primary">Level Up</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Gamified Progress</h3>
              <p className="text-muted-foreground leading-relaxed">
                Earn points, level up, and track your achievements as you complete tasks and build better habits.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <Dumbbell className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Workout Routines</h3>
              <p className="text-muted-foreground leading-relaxed">
                Plan and track your fitness goals with dedicated workout task management and progress tracking.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Study Planning</h3>
              <p className="text-muted-foreground leading-relaxed">
                Organize your learning journey with structured study sessions and knowledge tracking.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <Book className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Reading Goals</h3>
              <p className="text-muted-foreground leading-relaxed">
                Set reading targets and track your progress through books, articles, and learning materials.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <CheckCircle2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Personal Tasks</h3>
              <p className="text-muted-foreground leading-relaxed">
                Manage daily tasks, errands, and personal projects all in one organized space.
              </p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
              <Zap className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">AI-Powered Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get personalized recommendations and motivational feedback with AI assistance (subscribers only).
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Create Your Tasks</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Add tasks across different categories: workouts, studies, reading, or personal goals.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Complete & Earn Points</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Check off tasks to earn points and receive motivational feedback on your progress.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Level Up Your Life</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Watch your level increase as you build consistency and achieve your goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center bg-card border border-border rounded-lg p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Level Up?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start your journey today and transform your productivity into an adventure.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="text-lg px-8">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span className="font-bold">Level Up</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Level Up. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
