'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, BarChart3, Target, TrendingUp, Lightbulb, Award, Github } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">CareerIntel</div>
          <div className="flex gap-3">
            <Button variant="ghost" asChild>
              <Link href="/results">View Demo</Link>
            </Button>
            <Button asChild>
              <Link href="/audit">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="space-y-8 max-w-3xl">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Know Your True <span className="text-primary">Developer Value</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl leading-relaxed">
              Get a comprehensive audit of your skills, discover market opportunities, and get a personalized roadmap to accelerate your career.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button size="lg" asChild className="gap-2">
              <Link href="/audit">
                Start Your Audit <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/results">View Sample Results</Link>
            </Button>
          </div>

          <div className="text-sm text-muted-foreground pt-4">
            Takes 2 minutes • 100% private • No account required
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 border-y border-border py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">2,500+</div>
              <div className="text-muted-foreground">Developers Audited</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">85%</div>
              <div className="text-muted-foreground">Find New Opportunities</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">$120K+</div>
              <div className="text-muted-foreground">Avg Salary Increase</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">90 Days</div>
              <div className="text-muted-foreground">Growth Roadmap</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Five-Dimensional Audit</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We analyze every critical aspect of your developer profile to give you a complete picture of your market value.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">GitHub Code Audit</h3>
                <p className="text-muted-foreground">
                  In-depth analysis of code quality, repository structure, test coverage, and engineering best practices across your projects.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Job Market Match</h3>
                <p className="text-muted-foreground">
                  Discover roles that fit your profile, salary ranges in your market, and which companies are actively hiring developers like you.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Skill Percentile Ranking</h3>
                <p className="text-muted-foreground">
                  See exactly where you stand against your peer group with detailed percentile rankings across all technical skills.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Resume Optimization</h3>
                <p className="text-muted-foreground">
                  Get AI-powered suggestions to rewrite your bullet points with stronger action verbs, metrics, and impact statements.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">90-Day Learning Roadmap</h3>
                <p className="text-muted-foreground">
                  Get a personalized action plan with specific skills to develop, resources to study, and milestones to track progress.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="group space-y-4 p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <Github className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Career Insights</h3>
                <p className="text-muted-foreground">
                  Understand salary trends by role and experience level, identify in-demand skills, and plan your next strategic move.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/30 border-y border-border py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-xl text-muted-foreground">Get your complete audit in just 3 simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: 1,
                title: 'Connect Your Profile',
                description: 'Link your GitHub profile or paste a repository URL. No account signup needed.',
              },
              {
                step: 2,
                title: 'We Analyze Deep',
                description: 'Our system performs comprehensive analysis of your code, skills, and market position.',
              },
              {
                step: 3,
                title: 'Get Your Report',
                description: 'Receive a detailed audit with insights, recommendations, and your personalized growth plan.',
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                  {idx < 2 && (
                    <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-primary/50 to-primary/0" />
                  )}
                </div>
                <div className="space-y-2 pt-2">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-primary via-primary to-accent rounded-2xl p-12 md:p-16 text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground text-balance">
            Ready to Level Up Your Career?
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto text-balance">
            Get your complete developer audit in less than 5 minutes and discover what&apos;s really holding you back from that next opportunity.
          </p>
          <Button size="lg" variant="secondary" asChild className="gap-2 mt-4">
            <Link href="/audit">
              Start Your Free Audit <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50">
        <div className="max-w-6xl mx-auto px-6 py-12 text-center text-muted-foreground text-sm">
          <p>CareerIntel © 2024. Helping developers understand their market value and accelerate their careers.</p>
        </div>
      </footer>
    </main>
  )
}
