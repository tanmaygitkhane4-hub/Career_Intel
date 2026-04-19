'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel, FieldDescription } from '@/components/ui/field'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Github, Zap } from 'lucide-react'

export default function AuditPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [github, setGithub] = useState('alexchen')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ github }),
      })

      if (!response.ok) throw new Error('Failed to submit')

      router.push('/results')
    } catch (err) {
      setError('Failed to submit audit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoClick = () => {
    router.push('/results')
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">CareerIntel</div>
          <Button variant="ghost" asChild>
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">Get Your Developer Audit</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect your GitHub and discover your true market value in under 2 minutes.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Field>
                <FieldLabel className="text-lg">GitHub Profile</FieldLabel>
                <FieldDescription>
                  Enter your GitHub username or a public repository URL
                </FieldDescription>
                <Input
                  type="text"
                  placeholder="e.g., alexchen or github.com/user/repo"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="mt-3 h-12 text-base"
                  required
                />
              </Field>
            </div>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm font-medium">
                {error}
              </div>
            )}

            <div className="space-y-3 pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full h-12 text-base"
                disabled={loading || !github.trim()}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Analyzing Your Profile...
                  </>
                ) : (
                  <>
                    Generate My Audit <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full h-12 text-base"
                onClick={handleDemoClick}
              >
                View Sample Report
              </Button>
            </div>

            <div className="pt-6 border-t border-border space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-primary rounded-full" />
                <span>We only read public repositories</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-primary rounded-full" />
                <span>Your data is never stored or shared</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 bg-primary rounded-full" />
                <span>Analysis takes about 30 seconds</span>
              </div>
            </div>
          </form>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 rounded-xl border border-border bg-muted/30 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Github className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold">Code Analysis</h3>
            <p className="text-sm text-muted-foreground">
              We analyze code quality, patterns, and your technical stack across all repositories.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-muted/30 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold">Market Analysis</h3>
            <p className="text-sm text-muted-foreground">
              We match you with opportunities and show salary ranges for your skill level.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-muted/30 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold">Growth Plan</h3>
            <p className="text-sm text-muted-foreground">
              Get a personalized 90-day roadmap to reach your next career level.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12 text-center text-sm text-muted-foreground">
          <p>CareerIntel © 2024. Helping developers understand their market value.</p>
        </div>
      </footer>
    </main>
  )
}
