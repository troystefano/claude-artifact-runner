import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

interface AIInsight {
  text: string;
  type: 'action' | 'insight' | 'encouragement';
}

interface AICompanionCardProps {
  greeting: string;
  insights: AIInsight[];
  accentColor?: string;
}

const typeIcons: Record<string, string> = {
  action: '→',
  insight: '✦',
  encouragement: '♡',
};

const typeStyles: Record<string, string> = {
  action: 'text-blue-700',
  insight: 'text-purple-700',
  encouragement: 'text-emerald-700',
};

export function AICompanionCard({ greeting, insights, accentColor = 'from-indigo-50 via-purple-50 to-pink-50' }: AICompanionCardProps) {
  return (
    <Card className={`border border-purple-200/60 bg-gradient-to-r ${accentColor} shadow-sm mb-6 overflow-hidden`}>
      <CardContent className="pt-5 pb-4 px-5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-sm">
            <Sparkles className="h-4.5 w-4.5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-600/80">AI Formation Companion</span>
            </div>
            <p className="text-sm font-medium text-slate-800 mb-3 leading-relaxed">{greeting}</p>
            <div className="space-y-1.5">
              {insights.map((insight, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className={`text-sm font-bold mt-0.5 ${typeStyles[insight.type]}`}>
                    {typeIcons[insight.type]}
                  </span>
                  <span className="text-sm text-slate-600 leading-relaxed">{insight.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
