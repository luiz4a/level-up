"use client"

import type { User } from "@supabase/supabase-js"
import { Trophy, LogOut, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface DashboardHeaderProps {
  user: User
  profile: {
    display_name: string
    level: number
    total_points: number
  } | null
  subscription: {
    plan_type: string
    status: string
  } | null
}

export function DashboardHeader({ user, profile, subscription }: DashboardHeaderProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Level Up</span>
            </Link>
            {subscription && (
              <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                <Crown className="h-4 w-4" />
                <span className="capitalize">{subscription.plan_type}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{profile?.display_name || user.email}</p>
              <p className="text-xs text-muted-foreground">
                Level {profile?.level || 1} • {profile?.total_points || 0} points
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
