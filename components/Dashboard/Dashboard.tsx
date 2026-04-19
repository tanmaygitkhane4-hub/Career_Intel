'use client'

import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Download } from 'lucide-react'
import Link from 'next/link'
import AuditSummary from './AuditSummary'
import JobMatching from './JobMatching'
import PercentileRanking from './PercentileRanking'
import ResumeAudit from './ResumeAudit'
import LearningRoadmap from './LearningRoadmap'

interface AuditData {
  developer: any
  githubAudit: any
  jobMarket: any
  skillPercentile: any
  resumeAudit: any
  learningRoadmap: any
}

export default function Dashboard() {
  const [data, setData] = useState<AuditData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/predict')
        if (!response.ok) throw new Error('Failed to fetch')
        const result = await response.json()
        setData(result.data)
      } catch (err) {
        setError('Failed to load audit data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground font-medium">Analyzing your profile...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4 max-w-md">
          <p className="text-destructive font-medium">{error || 'Unable to load data'}</p>
          <Button asChild>
            <Link href="/audit">Try Again</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">CareerIntel</div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button size="sm" variant="ghost" className="gap-2">
              <Download className="w-4 h-4" />
              Download Report
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold">{data.developer.name}</h1>
              <p className="text-lg text-muted-foreground">
                @{data.developer.github} • {data.developer.experience} years experience • {data.developer.title}
              </p>
            </div>
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 text-center space-y-1 min-w-fit">
              <div className="text-3xl font-bold text-primary">{data.skillPercentile.overall}%</div>
              <div className="text-sm text-muted-foreground">Overall Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Tabs defaultValue="audit" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
            <TabsTrigger value="audit">Code Audit</TabsTrigger>
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="resume">Resume</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          </TabsList>

          <TabsContent value="audit" className="space-y-6 mt-8">
            <AuditSummary data={data.githubAudit} />
          </TabsContent>

          <TabsContent value="market" className="space-y-6 mt-8">
            <JobMatching data={data.jobMarket} />
          </TabsContent>

          <TabsContent value="skills" className="space-y-6 mt-8">
            <PercentileRanking data={data.skillPercentile} />
          </TabsContent>

          <TabsContent value="resume" className="space-y-6 mt-8">
            <ResumeAudit data={data.resumeAudit} />
          </TabsContent>

          <TabsContent value="roadmap" className="space-y-6 mt-8">
            <LearningRoadmap data={data.learningRoadmap} />
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary via-primary to-accent rounded-2xl p-12 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">
            Ready to Take Action?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
            Download your full report and start your personalized learning roadmap today.
          </p>
          <Button size="lg" variant="secondary" className="gap-2">
            <Download className="w-4 h-4" />
            Download Full Report
          </Button>
        </div>
      </div>
    </main>
  )
}
