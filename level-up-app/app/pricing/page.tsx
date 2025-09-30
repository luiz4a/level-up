import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Trophy, Sparkles } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Level Up</span>
          </Link>
          <div className="flex items-center gap-4">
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
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            Choose Your <span className="text-primary">Level</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            Start free or unlock AI-powered insights with a subscription
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <Card className="p-8 bg-card border-border flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">forever</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">Perfect for getting started with task management</p>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Up to 5 tasks without registration</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Unlimited tasks with account</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">All task categories</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Points & leveling system</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Progress tracking</span>
              </li>
            </ul>

            <Link href="/auth/signup" className="w-full">
              <Button variant="outline" className="w-full bg-transparent">
                Get Started
              </Button>
            </Link>
          </Card>

          {/* Quarterly Plan */}
          <Card className="p-8 bg-card border-primary flex flex-col relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
              Popular
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Quarterly</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold">$9</span>
                <span className="text-muted-foreground">/3 months</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">Everything in Free, plus AI-powered features</p>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Everything in Free</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">AI-powered task suggestions</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Personalized motivational feedback</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Smart goal recommendations</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Priority support</span>
              </li>
            </ul>

            <Link href="/auth/signup" className="w-full">
              <Button className="w-full">Subscribe Now</Button>
            </Link>
          </Card>

          {/* Annual Plan */}
          <Card className="p-8 bg-card border-border flex flex-col relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary/20 text-primary px-4 py-1 rounded-full text-sm font-medium">
              Save 40%
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Annual</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold">$22</span>
                <span className="text-muted-foreground">/year</span>
              </div>
              <p className="text-sm text-primary mb-4">$1.83/month - Best value!</p>
              <p className="text-muted-foreground leading-relaxed">Save 40% with annual billing</p>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Everything in Quarterly</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">40% discount</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Early access to new features</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Premium support</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">Exclusive community access</span>
              </li>
            </ul>

            <Link href="/auth/signup" className="w-full">
              <Button className="w-full">Subscribe Now</Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-2">Can I try Level Up without creating an account?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes! You can create up to 5 tasks without registration to try out the platform.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">What's included in the AI features?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Subscribers get AI-powered task suggestions, personalized motivational feedback, and smart goal
                recommendations to help you stay on track.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Can I cancel my subscription anytime?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your
                billing period.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">How does the leveling system work?</h3>
              <p className="text-muted-foreground leading-relaxed">
                You earn points by completing tasks. As you accumulate points, you level up! Each level unlocks new
                achievements and motivational milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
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
