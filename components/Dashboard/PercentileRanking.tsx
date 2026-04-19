'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface PercentileRankingProps {
  data: {
    systemDesign: number;
    backendDevelopment: number;
    frontendDevelopment: number;
    devOps: number;
    databaseDesign: number;
    apiDesign: number;
    softwareArchitecture: number;
    overall: number;
    comparison: {
      yourPercentile: number;
      medianDeveloper: number;
      topDeveloper: number;
    };
  };
}

export default function PercentileRanking({ data }: PercentileRankingProps) {
  const skillsData = [
    { name: 'System Design', value: data.systemDesign },
    { name: 'Backend Dev', value: data.backendDevelopment },
    { name: 'Frontend Dev', value: data.frontendDevelopment },
    { name: 'DevOps', value: data.devOps },
    { name: 'Database Design', value: data.databaseDesign },
    { name: 'API Design', value: data.apiDesign },
    { name: 'Architecture', value: data.softwareArchitecture },
  ];

  const percentileData = [
    { label: 'You', percentile: data.comparison.yourPercentile, fill: 'var(--chart-1)' },
    { label: 'Median', percentile: data.comparison.medianDeveloper, fill: 'var(--chart-2)' },
    { label: 'Top 1%', percentile: data.comparison.topDeveloper, fill: 'var(--chart-3)' },
  ];

  const getPercentileLabel = (value: number) => {
    if (value >= 90) return 'Exceptional';
    if (value >= 75) return 'Strong';
    if (value >= 50) return 'Solid';
    return 'Developing';
  };

  const getPercentileColor = (value: number) => {
    if (value >= 90) return 'text-green-600';
    if (value >= 75) return 'text-blue-600';
    if (value >= 50) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <div className="space-y-6">
      {/* Overall Percentile */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Your Overall Percentile</h3>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-5xl font-bold text-primary">{data.overall}%</p>
            <p className={`text-lg mt-2 font-semibold ${getPercentileColor(data.overall)}`}>
              {getPercentileLabel(data.overall)}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              You rank in the top {100 - data.overall}% of developers
            </p>
          </div>
          <div className="w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{data.overall}</div>
              <div className="text-xs text-muted-foreground">percentile</div>
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t pt-6">
          <h4 className="font-semibold text-sm">Comparison</h4>
          {percentileData.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>{item.label}</span>
                <span className="font-semibold">{item.percentile}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${item.percentile}%`,
                    backgroundColor: item.fill,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Skill Radar Chart */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Skill Breakdown</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={skillsData} margin={{ top: 20, right: 80, left: 80, bottom: 20 }}>
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar
              name="Percentile"
              dataKey="value"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      {/* Individual Skills */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Individual Skill Scores</h3>
        <div className="space-y-5">
          {skillsData.map((skill) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className={`font-semibold ${getPercentileColor(skill.value)}`}>
                  {skill.value}%
                </span>
              </div>
              <Progress value={skill.value} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Insights */}
      <Card className="p-6 bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
        <h3 className="text-lg font-semibold mb-3 text-blue-900 dark:text-blue-100">
          📊 Key Insights
        </h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <li>✓ Your API Design skills are your strongest area (88%)</li>
          <li>✓ System Design and Architecture are well-developed (78-79%)</li>
          <li>⚠ DevOps could use improvement (68%) - consider learning Kubernetes</li>
          <li>✓ Overall, you're a strong full-stack engineer with solid fundamentals</li>
        </ul>
      </Card>
    </div>
  );
}
