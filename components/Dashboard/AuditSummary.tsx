'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AuditSummaryProps {
  data: {
    codeQuality: number;
    documentationScore: number;
    testCoverage: number;
    bestPractices: number;
    repositories: Array<{
      name: string;
      stars: number;
      language: string;
      qualityScore: number;
      description: string;
    }>;
    techStack: string[];
    strengths: string[];
    weaknesses: string[];
  };
}

export default function AuditSummary({ data }: AuditSummaryProps) {
  const metricsData = [
    { name: 'Code Quality', value: data.codeQuality },
    { name: 'Documentation', value: data.documentationScore },
    { name: 'Test Coverage', value: data.testCoverage },
    { name: 'Best Practices', value: data.bestPractices },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Code Quality Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {metricsData.map((metric) => (
            <div key={metric.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{metric.name}</span>
                <span className={`text-lg font-bold ${getScoreColor(metric.value)}`}>
                  {metric.value}%
                </span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Chart */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Quality Score Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={metricsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="value" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Repositories */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Key Repositories</h3>
        <div className="space-y-4">
          {data.repositories.map((repo) => (
            <div key={repo.name} className="p-4 border rounded-lg hover:bg-muted/50 transition">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-foreground">{repo.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{repo.description}</p>
                </div>
                <Badge variant="secondary" className={getScoreColor(repo.qualityScore)}>
                  {repo.qualityScore}%
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>⭐ {repo.stars} stars</span>
                <span>📝 {repo.language}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tech Stack */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Technology Stack</h3>
        <div className="flex flex-wrap gap-2">
          {data.techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="px-3 py-1">
              {tech}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Strengths & Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-green-600">Strengths</h3>
          <ul className="space-y-3">
            {data.strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-sm">{strength}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-orange-600">Areas to Improve</h3>
          <ul className="space-y-3">
            {data.weaknesses.map((weakness, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-orange-600 mt-1">⚠</span>
                <span className="text-sm">{weakness}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
