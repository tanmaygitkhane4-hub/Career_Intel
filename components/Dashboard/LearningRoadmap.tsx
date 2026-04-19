'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface LearningRoadmapProps {
  data: {
    goals: Array<{
      priority: number;
      title: string;
      duration: string;
      description: string;
      resources: string[];
      estimatedTime: string;
    }>;
    timeline: string;
    expectedOutcome: string;
  };
}

export default function LearningRoadmap({ data }: LearningRoadmapProps) {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (idx: number) => {
    setOpenItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const getPriorityColor = (priority: number) => {
    if (priority === 1) return 'bg-red-600/20 text-red-700 dark:text-red-300';
    if (priority === 2) return 'bg-orange-600/20 text-orange-700 dark:text-orange-300';
    if (priority === 3) return 'bg-yellow-600/20 text-yellow-700 dark:text-yellow-300';
    return 'bg-blue-600/20 text-blue-700 dark:text-blue-300';
  };

  const getPriorityLabel = (priority: number) => {
    if (priority === 1) return 'Critical';
    if (priority === 2) return 'High';
    if (priority === 3) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Overview */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10">
        <h3 className="text-xl font-semibold mb-4">Your 90-Day Learning Plan</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Timeline</p>
            <p className="text-2xl font-bold">{data.timeline}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Hours</p>
            <p className="text-2xl font-bold">~510 hrs</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Goals</p>
            <p className="text-2xl font-bold">{data.goals.length}</p>
          </div>
        </div>
        <div className="border-t mt-4 pt-4">
          <p className="text-sm font-semibold text-foreground">Expected Outcome:</p>
          <p className="text-sm mt-2 text-muted-foreground">{data.expectedOutcome}</p>
        </div>
      </Card>

      {/* Learning Goals */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Learning Goals</h3>
        <div className="space-y-3">
          {data.goals.map((goal, idx) => (
            <Collapsible
              key={idx}
              open={openItems.includes(idx)}
              onOpenChange={() => toggleItem(idx)}
            >
              <CollapsibleTrigger className="w-full">
                <div className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition text-left">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      {goal.priority}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-semibold text-foreground line-clamp-1">
                        {goal.title}
                      </h4>
                      <Badge className={getPriorityColor(goal.priority)}>
                        {getPriorityLabel(goal.priority)}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {goal.duration} • {goal.estimatedTime}
                    </p>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform flex-shrink-0 mt-1 ${
                      openItems.includes(idx) ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <div className="p-4 pt-0 space-y-4 bg-muted/30 rounded-b-lg">
                  <div>
                    <p className="text-sm font-medium mb-2">{goal.description}</p>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">
                      Recommended Resources:
                    </p>
                    <ul className="space-y-2">
                      {goal.resources.map((resource, ridx) => (
                        <li
                          key={ridx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-accent mt-0.5">→</span>
                          <span>{resource}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                      Time Commitment:
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {goal.estimatedTime}
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </Card>

      {/* Weekly Breakdown */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Weekly Study Schedule</h3>
        <div className="space-y-3 text-sm">
          <div className="p-4 bg-muted rounded-lg border-l-4 border-l-primary">
            <p className="font-semibold mb-1">Weeks 1-4: Foundation Building</p>
            <p className="text-muted-foreground">Focus on Goal #1 (Kubernetes), 25 hrs/week</p>
          </div>
          <div className="p-4 bg-muted rounded-lg border-l-4 border-l-accent">
            <p className="font-semibold mb-1">Weeks 5-9: Core Competency</p>
            <p className="text-muted-foreground">Focus on Goal #2 (System Design), 20 hrs/week</p>
          </div>
          <div className="p-4 bg-muted rounded-lg border-l-4 border-l-secondary">
            <p className="font-semibold mb-1">Weeks 10-13: Depth & Application</p>
            <p className="text-muted-foreground">Complete Goals #3 & #4, 15 hrs/week</p>
          </div>
        </div>
      </Card>

      {/* Action Items */}
      <Card className="p-6 bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
        <h3 className="text-lg font-semibold mb-4 text-blue-900 dark:text-blue-100">
          🚀 Getting Started This Week
        </h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <li>✓ Enroll in &quot;Kubernetes The Hard Way&quot;</li>
          <li>✓ Set up dedicated learning time (15hrs/week minimum)</li>
          <li>✓ Create a practice Kubernetes cluster</li>
          <li>✓ Join relevant communities (DevOps/K8s communities)</li>
          <li>✓ Schedule weekly check-ins to track progress</li>
        </ul>
      </Card>
    </div>
  );
}
