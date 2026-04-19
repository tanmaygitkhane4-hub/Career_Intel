'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface ResumeAuditProps {
  data: {
    currentBullets: string[];
    recommendations: Array<{
      original: string;
      improved: string;
      impact: string;
    }>;
    overallScore: number;
    keyAreasToImprove: string[];
  };
}

export default function ResumeAudit({ data }: ResumeAuditProps) {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (idx: number) => {
    setOpenItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const getImpactColor = (impact: string) => {
    if (impact === 'Very High') return 'bg-red-600/20 text-red-700';
    if (impact === 'High') return 'bg-orange-600/20 text-orange-700';
    return 'bg-yellow-600/20 text-yellow-700';
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10">
        <h3 className="text-xl font-semibold mb-4">Resume Audit Score</h3>
        <div className="flex items-center gap-6">
          <div>
            <p className="text-5xl font-bold text-primary">{data.overallScore}%</p>
            <p className="text-sm text-muted-foreground mt-2">
              Based on impact, specificity, and measurability
            </p>
          </div>
          <div className="flex-1">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${data.overallScore}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>

      {/* Areas to Improve */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Key Areas to Improve</h3>
        <ul className="space-y-2">
          {data.keyAreasToImprove.map((area, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm">
              <span className="text-accent mt-1">→</span>
              <span>{area}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Before/After Recommendations */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Recommended Improvements</h3>
        <div className="space-y-3">
          {data.recommendations.map((rec, idx) => (
            <Collapsible
              key={idx}
              open={openItems.includes(idx)}
              onOpenChange={() => toggleItem(idx)}
            >
              <CollapsibleTrigger className="w-full">
                <div className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition text-left">
                  <ChevronDown
                    className={`w-5 h-5 mt-1 transition-transform flex-shrink-0 ${
                      openItems.includes(idx) ? 'rotate-180' : ''
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground line-clamp-2 font-medium">
                      {rec.original}
                    </p>
                  </div>
                  <Badge className={getImpactColor(rec.impact)}>
                    {rec.impact} Impact
                  </Badge>
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent className="pt-0">
                <div className="p-4 pt-0 space-y-4 bg-muted/30 rounded-b-lg">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                      Original:
                    </p>
                    <p className="text-sm italic text-muted-foreground">"{rec.original}"</p>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-accent uppercase mb-2">
                      Improved Version:
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      "{rec.improved}"
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground pt-4 border-t">
                    <p>
                      <strong>Why it&apos;s better:</strong> Adds quantifiable metrics, specific technologies, and business impact
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </Card>

      {/* Pro Tips */}
      <Card className="p-6 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
        <h3 className="text-lg font-semibold mb-4 text-green-900 dark:text-green-100">
          💡 Pro Tips for Resume Writing
        </h3>
        <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
          <li>✓ Use numbers: metrics beat vague claims every time</li>
          <li>✓ Show business impact, not just technical accomplishments</li>
          <li>✓ Quantify improvements: time saved, performance gains, user growth</li>
          <li>✓ Mention tools/languages only if relevant to the role</li>
          <li>✓ Start bullet points with strong action verbs</li>
        </ul>
      </Card>
    </div>
  );
}
