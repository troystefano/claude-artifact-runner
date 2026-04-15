import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose
} from '@/components/ui/sheet';
import {
  TrendingUp, TrendingDown, Target, BookOpen, MessageSquare,
  AlertCircle, CheckCircle2, Printer, Sparkles
} from 'lucide-react';

interface Advisee {
  id: number;
  name: string;
  year: string;
  recentScore: number;
  planProgress: number;
  activeMilestones: number;
  status: string;
  lastContact: string;
  concerns: string[];
}

interface MeetingPrepModalProps {
  advisee: Advisee | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock enriched data per advisee
const enrichedData: Record<number, {
  trajectory: { label: string; scores: number[]; dates: string[] }[];
  planItems: { title: string; status: string; dueDate: string }[];
  aiTalkingPoints: string[];
  aiRecommendations: string[];
  strengths: string[];
  riskFactors: string[];
}> = {
  1: {
    trajectory: [
      { label: 'SLO-1: Content', scores: [78, 82, 85], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
      { label: 'SLO-2: Pastoral', scores: [85, 88, 92], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
      { label: 'SLO-3: Communication', scores: [80, 82, 84], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
    ],
    planItems: [
      { title: 'Christology deep-dive reading', status: 'in-progress', dueDate: 'Nov 20' },
      { title: 'Pastoral response practice', status: 'in-progress', dueDate: 'Nov 25' },
      { title: 'Moral Theology review session', status: 'pending', dueDate: 'Nov 18' },
    ],
    aiTalkingPoints: [
      'Liam\'s pastoral scores (92%) are exceptional — affirm this strength and explore how it can support his weaker communication area.',
      'SLO-3 is at 84%, just 1% below the stage benchmark. Small gains here would cross the threshold — discuss what specific practice would help.',
      'His Christology reading is 60% complete with 3 days to go. Check if the pace feels sustainable or stressful.',
    ],
    aiRecommendations: [
      'Consider adding a video practice exercise focused on conciseness — his written work is strong but verbal delivery could be more focused.',
      'His moral theology score (75%) is his weakest theological area. The group review session on Nov 18 should be prioritized.',
    ],
    strengths: ['Pastoral sensitivity (consistently 90%+)', 'Steady upward trajectory across all SLOs', 'Strong engagement with growth plan (58% complete)'],
    riskFactors: [],
  },
  3: {
    trajectory: [
      { label: 'SLO-1: Content', scores: [60, 65, 72], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
      { label: 'SLO-2: Pastoral', scores: [55, 60, 65], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
      { label: 'SLO-3: Communication', scores: [58, 62, 66], dates: ['Oct 23', 'Apr 24', 'Oct 24'] },
    ],
    planItems: [
      { title: 'Pastoral care workshop', status: 'pending', dueDate: 'Nov 18' },
      { title: 'Theological articulation practice', status: 'in-progress', dueDate: 'Dec 1' },
      { title: 'Foundational theology remediation', status: 'in-progress', dueDate: 'Nov 30' },
    ],
    aiTalkingPoints: [
      'David\'s Content (72%) consistently exceeds Communication (66%) by 6+ points across 3 assessments. This pattern often indicates a linguistic gap rather than a conceptual one.',
      'Consider whether David would benefit from linguistic triage — native-language reassessment could reveal his true theological understanding.',
      'Despite being at-risk, his trajectory is positive: +12% in Content, +10% in Pastoral over 12 months. Acknowledge this growth.',
    ],
    aiRecommendations: [
      'Students with similar profiles (high content, low communication) improved 18% with practice-based interventions vs. 6% with reading-based. Consider prioritizing practice exercises.',
      'The pastoral care workshop on Nov 18 is critical — ensure attendance and consider a follow-up debrief.',
    ],
    strengths: ['Consistent positive trajectory despite low absolute scores', 'Strong engagement (contacted 2 days ago)'],
    riskFactors: ['Below stage benchmark in all SLOs', 'Content-Communication gap suggests possible linguistic factor', 'Pastoral sensitivity at 65% needs focused attention'],
  },
};

export function MeetingPrepModal({ advisee, open, onOpenChange }: MeetingPrepModalProps) {
  if (!advisee) return null;

  const data = enrichedData[advisee.id] || enrichedData[1];
  const isAtRisk = advisee.status === 'at-risk';

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="text-xl">{advisee.name}</SheetTitle>
              <SheetDescription>{advisee.year} · Last contact: {advisee.lastContact}</SheetDescription>
            </div>
            <div className="flex gap-2">
              <Badge className={isAtRisk ? 'bg-red-100 text-red-800' : advisee.status === 'needs-attention' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}>
                {advisee.status.replace('-', ' ')}
              </Badge>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-5 pb-6">
          {/* AI-Generated Discussion Points */}
          <Card className="border-purple-200 bg-gradient-to-r from-purple-50/50 to-indigo-50/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-600" />
                AI-Suggested Discussion Points
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.aiTalkingPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <MessageSquare className="h-3.5 w-3.5 text-purple-500 mt-1 shrink-0" />
                  <span className="text-slate-700">{point}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Trajectory Summary */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                Assessment Trajectory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.trajectory.map((t) => {
                  const latest = t.scores[t.scores.length - 1];
                  const previous = t.scores[t.scores.length - 2];
                  const delta = latest - previous;
                  return (
                    <div key={t.label} className="flex items-center gap-3">
                      <span className="text-xs font-medium w-32 text-slate-600">{t.label}</span>
                      <div className="flex items-center gap-1.5 flex-1">
                        {t.scores.map((s, i) => (
                          <span key={i} className="text-xs text-slate-400">
                            {i > 0 && '→ '}{s}%
                          </span>
                        ))}
                      </div>
                      <Badge variant="outline" className={delta >= 0 ? 'text-emerald-700 border-emerald-300' : 'text-red-700 border-red-300'}>
                        {delta >= 0 ? '+' : ''}{delta}%
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Growth Plan Status */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Target className="h-4 w-4 text-emerald-600" />
                Growth Plan Status ({advisee.planProgress}% complete)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={advisee.planProgress} className="h-2 mb-3" />
              <div className="space-y-2">
                {data.planItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    {item.status === 'completed' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    ) : item.status === 'in-progress' ? (
                      <div className="h-3.5 w-3.5 rounded-full border-2 border-blue-400 shrink-0" />
                    ) : (
                      <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-300 shrink-0" />
                    )}
                    <span className="flex-1 text-slate-700">{item.title}</span>
                    <span className="text-xs text-slate-400">{item.dueDate}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Risk Factors */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="border-emerald-200">
              <CardHeader className="pb-1">
                <CardTitle className="text-xs text-emerald-700">Strengths</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {data.strengths.map((s, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400 mt-0.5 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            {data.riskFactors.length > 0 && (
              <Card className="border-red-200">
                <CardHeader className="pb-1">
                  <CardTitle className="text-xs text-red-700">Risk Factors</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {data.riskFactors.map((r, i) => (
                      <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                        <AlertCircle className="h-3 w-3 text-red-400 mt-0.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* AI Recommendations */}
          <Card className="border-blue-200 bg-blue-50/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-600" />
                AI-Recommended Plan Adjustments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.aiRecommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-blue-500 font-bold mt-0.5">→</span>
                  <span className="text-slate-700">{rec}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Separator />

          <div className="flex justify-between">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4 mr-1.5" />
              Print Summary
            </Button>
            <SheetClose asChild>
              <Button size="sm">Done</Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
