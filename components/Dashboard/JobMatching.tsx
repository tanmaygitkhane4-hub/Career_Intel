'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

interface JobMatchingProps {
  data: {
    suggestedRoles: Array<{
      title: string;
      company: string;
      salary: { min: number; max: number };
      match: number;
      location: string;
      description: string;
    }>;
    marketInsights: {
      avgSalary: number;
      demandLevel: string;
      topSkillsInDemand: string[];
      jobOpenings: number;
      competitionLevel: string;
    };
  };
}

export default function JobMatching({ data }: JobMatchingProps) {
  const formatSalary = (salary: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(salary);
  };

  const roleChartData = data.suggestedRoles.map((role) => ({
    name: role.title.substring(0, 15),
    salary: (role.salary.min + role.salary.max) / 2,
    match: role.match,
  }));

  return (
    <div className="space-y-6">
      {/* Market Overview */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Market Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Average Salary</p>
            <p className="text-2xl font-bold text-primary">
              {formatSalary(data.marketInsights.avgSalary)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Demand Level</p>
            <p className="text-2xl font-bold text-green-600">
              {data.marketInsights.demandLevel}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Open Positions</p>
            <p className="text-2xl font-bold">
              {data.marketInsights.jobOpenings.toLocaleString()}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Competition</p>
            <p className="text-2xl font-bold">
              {data.marketInsights.competitionLevel}
            </p>
          </div>
        </div>
      </Card>

      {/* In-Demand Skills */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Top In-Demand Skills</h3>
        <div className="flex flex-wrap gap-2">
          {data.marketInsights.topSkillsInDemand.map((skill) => (
            <Badge key={skill} className="px-3 py-1 bg-accent/20 text-accent">
              {skill}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Role Recommendations */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Recommended Opportunities</h3>
        <div className="space-y-4">
          {data.suggestedRoles.map((role, idx) => (
            <div
              key={idx}
              className="p-4 border rounded-lg hover:bg-muted/50 transition space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{role.title}</h4>
                  <p className="text-sm text-muted-foreground">{role.company}</p>
                  <p className="text-sm mt-2">{role.description}</p>
                </div>
                <div className="text-right space-y-1">
                  <Badge className="bg-green-600/20 text-green-700">
                    {role.match}% Match
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm border-t pt-3">
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Salary Range</p>
                  <p className="font-semibold">
                    {formatSalary(role.salary.min)} — {formatSalary(role.salary.max)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Location</p>
                  <p className="font-semibold">{role.location}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Match Score</p>
                  <div className="bg-muted rounded-full h-2 w-full mt-1">
                    <div
                      className="bg-green-600 h-full rounded-full transition"
                      style={{ width: `${role.match}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Salary Chart */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Salary vs Match Score</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart
            data={roleChartData}
            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              type="number"
              dataKey="match"
              name="Match %"
              tick={{ fontSize: 12 }}
              label={{ value: 'Match Score (%)', position: 'insideBottomRight', offset: -10 }}
            />
            <YAxis
              type="number"
              dataKey="salary"
              name="Salary"
              tick={{ fontSize: 12 }}
              label={{ value: 'Salary ($)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
              }}
              formatter={(value: any) => {
                if (typeof value === 'number' && value > 1000) {
                  return formatSalary(value);
                }
                return value;
              }}
            />
            <Scatter name="Roles" data={roleChartData} fill="var(--chart-1)" />
          </ScatterChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
