import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AICompanionCard } from '@/components/AICompanionCard';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ClipboardList,
  FileText,
  TrendingUp,
  Target,
  Home,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  PlayCircle,
  Trophy,
  Sparkles
} from 'lucide-react';
import { useAssessments } from '@/hooks/useAssessment';

// Mock data for reports (will connect to API in next phase)
const recentReports = [
  {
    id: 1,
    title: 'Ecclesiology Assessment',
    date: '2024-10-28',
    overallScore: 87,
    dimensions: {
      content: 85,
      pastoral: 92,
      linguistic: 84
    }
  },
  {
    id: 2,
    title: 'Moral Theology - Ethics',
    date: '2024-10-15',
    overallScore: 91,
    dimensions: {
      content: 89,
      pastoral: 95,
      linguistic: 89
    }
  }
];

const growthPlan = {
  activeInterventions: 3,
  completedMilestones: 7,
  totalMilestones: 12,
  nextMilestone: 'Complete Christology deep-dive reading',
  progress: 58
};

export default function StudentDashboard() {
  const navigate = useNavigate();

  // Fetch real assessments from API
  const { data: assessments, isLoading, isError } = useAssessments();

  // Transform API data to match existing UI structure, deduplicating by title
  // (backend has duplicate seed entries with same title but different IDs)
  const liveAssessments = (assessments || [])
    .filter((assessment, index, self) =>
      index === self.findIndex(a => a.title === assessment.title)
    )
    .map(assessment => {
      // settings may come as a JSON string from the API
      const settings = typeof assessment.settings === 'string'
        ? JSON.parse(assessment.settings)
        : assessment.settings;
      return {
        id: assessment.id,
        title: assessment.title,
        dueDate: '2024-11-20',
        progress: 0,
        type: settings?.requireVideo ? 'Video + Objective' : 'Objective',
        status: 'pending' as const
      };
    });

  // Fallback assessment for demo when backend is unavailable
  const fallbackAssessments = liveAssessments.length === 0 ? [{
    id: 'cmhnvys490000g5v65g5lioqr',
    title: 'MTHY 515: Trinity and Christology - Midterm Assessment',
    dueDate: '2024-11-20',
    progress: 0,
    type: 'Video + Objective',
    status: 'pending' as const
  }] : [];

  const pendingAssessments = liveAssessments.length > 0 ? liveAssessments : fallbackAssessments;

  if (isLoading && !isError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Loading Dashboard...</h2>
          <Progress value={33} className="w-64" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="hover:bg-slate-100">
                <Home className="h-6 w-6" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-1">Student Dashboard</h1>
                <p className="text-lg text-slate-600">Welcome back, Liam O'Brien</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant="outline" className="bg-blue-600 text-white border-blue-700 px-4 py-2 text-base">
                Configuration II
              </Badge>
              <span className="text-xs text-slate-500">Year 4 · Stage benchmark: 80%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* AI Formation Companion */}
        <AICompanionCard
          greeting="Good evening, Liam. Your Christology reading is due in 3 days and you're 60% through — you're on pace."
          insights={[
            { text: 'Your communication scores have been climbing steadily (+4% this cycle). Consider recording a practice video this week to maintain momentum.', type: 'action' },
            { text: 'Students who completed the Christology deep-dive improved their scores by an average of 12% on the next assessment.', type: 'insight' },
            { text: 'You\'ve met 2 of 3 SLO benchmarks — you\'re closer to meeting all three than you might think. SLO-3 is at 84%, just 1% from the stage benchmark.', type: 'encouragement' },
          ]}
        />

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium">Pending Assessments</CardDescription>
              <CardTitle className="text-5xl font-bold text-blue-600">{pendingAssessments.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 font-medium">Due soon: 1 assessment</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium">Overall Progress</CardDescription>
              <CardTitle className="text-5xl font-bold text-green-600">87%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={87} className="h-3 bg-green-100" />
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium">Active Interventions</CardDescription>
              <CardTitle className="text-5xl font-bold text-purple-600">{growthPlan.activeInterventions}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 font-medium">In growth plan</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-amber-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium">Milestones</CardDescription>
              <CardTitle className="text-5xl font-bold text-amber-600">
                {growthPlan.completedMilestones}/{growthPlan.totalMilestones}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={growthPlan.progress} className="h-3 bg-amber-100" />
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="assessments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 h-14">
            <TabsTrigger value="assessments" className="text-base">
              <ClipboardList className="h-5 w-5 mr-2" />
              Assessments
            </TabsTrigger>
            <TabsTrigger value="practice" className="text-base">
              <PlayCircle className="h-5 w-5 mr-2" />
              Practice
            </TabsTrigger>
            <TabsTrigger value="reports" className="text-base">
              <FileText className="h-5 w-5 mr-2" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="growth" className="text-base">
              <Target className="h-5 w-5 mr-2" />
              Growth Plan
            </TabsTrigger>
            <TabsTrigger value="progress" className="text-base">
              <TrendingUp className="h-5 w-5 mr-2" />
              Progress
            </TabsTrigger>
          </TabsList>

          {/* Assessments Tab */}
          <TabsContent value="assessments" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Your Assessments</h2>
            </div>

            {pendingAssessments.map((assessment) => (
              <Card key={assessment.id} className="border-2 shadow-lg hover:shadow-xl transition-all hover:border-blue-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-slate-900 mb-2">{assessment.title}</CardTitle>
                      <div className="mt-2 flex items-center gap-4 text-muted-foreground">
                        <span className="flex items-center gap-2 text-base">
                          <Clock className="h-5 w-5" />
                          Due: {new Date(assessment.dueDate).toLocaleDateString()}
                        </span>
                        <Badge variant="secondary" className="text-sm px-3 py-1">{assessment.type}</Badge>
                      </div>
                    </div>
                    {assessment.status === 'in-progress' ? (
                      <Badge className="bg-amber-500 text-white border-amber-600 px-3 py-1 text-sm">
                        In Progress
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="px-3 py-1 text-sm">Pending</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {assessment.progress > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-base font-medium text-slate-700">Progress</span>
                        <span className="text-base font-bold text-slate-900">{assessment.progress}%</span>
                      </div>
                      <Progress value={assessment.progress} className="h-3" />
                    </div>
                  )}
                  <Button
                    className="w-full h-12 text-base bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                    onClick={() => navigate('/student-assessment-live')}
                  >
                    {assessment.progress > 0 ? 'Continue Assessment' : 'Start Assessment'}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Practice Tab */}
          <TabsContent value="practice" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Practice Mode</h2>
            <Card className="border-2 border-emerald-200 bg-gradient-to-r from-emerald-50/50 to-teal-50/30">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center">
                    <PlayCircle className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-emerald-900">Build Confidence Before Your Assessment</h3>
                    <p className="text-sm text-emerald-700">Practice pastoral scenarios and knowledge checks with immediate feedback — no grades recorded.</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-5">
                  <div className="text-center p-3 bg-white rounded-lg border border-emerald-200">
                    <div className="text-2xl font-bold text-emerald-700">7</div>
                    <div className="text-xs text-slate-500">Sessions completed</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border border-emerald-200">
                    <div className="text-2xl font-bold text-emerald-700">82%</div>
                    <div className="text-xs text-slate-500">Practice accuracy</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border border-emerald-200">
                    <div className="text-2xl font-bold text-emerald-700">+12%</div>
                    <div className="text-xs text-slate-500">Improvement from practice</div>
                  </div>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-lg py-6" onClick={() => navigate('/student-practice')}>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Start Practice Session
                </Button>
              </CardContent>
            </Card>

            <h3 className="text-lg font-semibold text-slate-800 mt-6">Available Practice Topics</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { topic: 'Christology', questions: 12, lastPracticed: '2 days ago', accuracy: '85%' },
                { topic: 'Moral Theology', questions: 8, lastPracticed: '1 week ago', accuracy: '71%' },
                { topic: 'Ecclesiology', questions: 10, lastPracticed: '3 days ago', accuracy: '88%' },
                { topic: 'Pastoral Scenarios', questions: 15, lastPracticed: 'Never', accuracy: '—' },
              ].map((t) => (
                <Card key={t.topic} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/student-practice')}>
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{t.topic}</h4>
                      <Badge variant="outline">{t.questions} questions</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>Last: {t.lastPracticed}</span>
                      <span>Accuracy: {t.accuracy}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Assessment Reports</h2>

            {recentReports.map((report) => (
              <Card key={report.id} className="border-2 shadow-lg hover:shadow-xl transition-all hover:border-green-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-slate-900 mb-2">{report.title}</CardTitle>
                      <CardDescription className="text-base">
                        Completed: {new Date(report.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg mb-2">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-white">{report.overallScore}%</div>
                        </div>
                      </div>
                      <Badge className="bg-green-600 text-white border-green-700 px-3 py-1">
                        <CheckCircle2 className="h-4 w-4 mr-1" />
                        Completed
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                      <p className="text-sm font-medium text-slate-700 mb-2">Content Mastery</p>
                      <p className="text-3xl font-bold text-blue-600">{report.dimensions.content}%</p>
                    </div>
                    <div className="text-center p-4 bg-rose-50 rounded-lg border-2 border-rose-200">
                      <p className="text-sm font-medium text-slate-700 mb-2">Pastoral Sensitivity</p>
                      <p className="text-3xl font-bold text-rose-600">{report.dimensions.pastoral}%</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                      <p className="text-sm font-medium text-slate-700 mb-2">Communication</p>
                      <p className="text-3xl font-bold text-purple-600">{report.dimensions.linguistic}%</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full h-12 text-base border-2 hover:bg-slate-50"
                    onClick={() => navigate('/student-report')}
                  >
                    View Full Report
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Growth Plan Tab */}
          <TabsContent value="growth" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Your Growth Plan</h2>

            <Card className="border-2 border-purple-200 shadow-lg bg-gradient-to-br from-purple-50 via-white to-blue-50">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-slate-900">Current Formation Progress</CardTitle>
                <CardDescription className="text-base">
                  {growthPlan.completedMilestones} of {growthPlan.totalMilestones} milestones completed
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Progress value={growthPlan.progress} className="h-4" />

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-5 bg-blue-100 rounded-lg border-2 border-blue-300 shadow-md">
                    <Target className="h-7 w-7 text-blue-700 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-bold text-base text-slate-900 mb-1">Next Milestone</p>
                      <p className="text-base text-slate-700">{growthPlan.nextMilestone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-amber-100 rounded-lg border-2 border-amber-300 shadow-md">
                    <AlertCircle className="h-7 w-7 text-amber-700 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-bold text-base text-slate-900 mb-1">Active Interventions</p>
                      <p className="text-base text-slate-700">
                        {growthPlan.activeInterventions} interventions in progress
                      </p>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-12 text-base mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" onClick={() => navigate('/student-growth-plan')}>
                  View Full Growth Plan
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Longitudinal Progress</h2>
            <p className="text-base text-slate-600">
              Track your growth across all assessments, including scaffolding of previous learning, new objectives, and remediation efforts.
            </p>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-slate-700">Total Assessments</CardTitle>
                  <div className="text-5xl font-bold text-green-600">3</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">Completed since Year 3</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-slate-700">Overall Trend</CardTitle>
                  <div className="text-5xl font-bold text-blue-600 flex items-center gap-2">
                    <TrendingUp className="h-10 w-10" />
                    +5%
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">Improvement over time</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-slate-700">Remediated Areas</CardTitle>
                  <div className="text-5xl font-bold text-purple-600">2</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">Successfully improved</p>
                </CardContent>
              </Card>
            </div>

            {/* Multi-Dimensional Growth Over Time */}
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">SLO Dimension Trends</CardTitle>
                <CardDescription className="text-base">Your performance on each Student Learning Outcome across assessments</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Visual Timeline */}
                <div className="space-y-8">
                  {/* SLO-1: Theological Content */}
                  <div className="p-5 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-blue-900">SLO-1: Theological Content</h3>
                        <p className="text-sm text-blue-700">Knowledge and understanding of Church teaching</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                        <p className="text-xs text-slate-600 mb-1">Oct 2023</p>
                        <p className="text-3xl font-bold text-blue-600">78%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #1</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                        <p className="text-xs text-slate-600 mb-1">Apr 2024</p>
                        <p className="text-3xl font-bold text-blue-600">82%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #2</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-blue-400 shadow-md">
                        <p className="text-xs text-slate-600 mb-1">Oct 2024</p>
                        <p className="text-3xl font-bold text-blue-600">85%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #3 (Current)</p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start gap-3">
                        <div className="shrink-0">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900 mb-1">Growth Analysis</p>
                          <p className="text-slate-700">
                            <strong>+7% improvement</strong> since first assessment. Addressed moral theology gaps through targeted interventions.
                            New content this cycle: Pneumatology, advanced ecclesiology. Successfully retained 92% of scaffolded content from previous assessments.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLO-2: Pastoral Sensitivity */}
                  <div className="p-5 bg-rose-50 rounded-lg border-2 border-rose-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-rose-900">SLO-2: Pastoral Sensitivity</h3>
                        <p className="text-sm text-rose-700">Connecting theology with pastoral situations</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-rose-600" />
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-white p-4 rounded-lg border-2 border-rose-300">
                        <p className="text-xs text-slate-600 mb-1">Oct 2023</p>
                        <p className="text-3xl font-bold text-rose-600">85%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #1</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-rose-300">
                        <p className="text-xs text-slate-600 mb-1">Apr 2024</p>
                        <p className="text-3xl font-bold text-rose-600">88%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #2</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-rose-400 shadow-md">
                        <p className="text-xs text-slate-600 mb-1">Oct 2024</p>
                        <p className="text-3xl font-bold text-rose-600">92%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #3 (Current)</p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start gap-3">
                        <div className="shrink-0">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900 mb-1">Growth Analysis</p>
                          <p className="text-slate-700">
                            <strong>+7% improvement</strong> demonstrating consistent excellence. Advanced pastoral scenarios this cycle included
                            crisis counseling and youth catechesis. Enhanced integration of pastoral practicum experiences with theological knowledge.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLO-3: Communication */}
                  <div className="p-5 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-purple-900">SLO-3: Communication</h3>
                        <p className="text-sm text-purple-700">Effective presentation and linguistic skills</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                        <p className="text-xs text-slate-600 mb-1">Oct 2023</p>
                        <p className="text-3xl font-bold text-purple-600">80%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #1</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
                        <p className="text-xs text-slate-600 mb-1">Apr 2024</p>
                        <p className="text-3xl font-bold text-purple-600">82%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #2</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2 border-purple-400 shadow-md">
                        <p className="text-xs text-slate-600 mb-1">Oct 2024</p>
                        <p className="text-3xl font-bold text-purple-600">84%</p>
                        <p className="text-xs text-slate-600 mt-1">Assessment #3 (Current)</p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                      <div className="flex items-start gap-3">
                        <div className="shrink-0">
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900 mb-1">Growth Analysis</p>
                          <p className="text-slate-700">
                            <strong>+4% improvement</strong> approaching benchmark (85%). Ongoing interventions addressing pacing and eye contact
                            showing measurable progress. New assessment criteria this cycle: advanced rhetorical analysis, contextual adaptation.
                            Remediation focus: conciseness in written responses.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Programmatic Benchmarks Alignment */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">Alignment with Programmatic Learning Objectives</CardTitle>
                <CardDescription className="text-base">How your progress maps to MATS program competencies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-5 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-300">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900">Program Benchmark: 85% Across All SLOs</h3>
                        <p className="text-sm text-slate-600">Required for graduation</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-white rounded border-2 border-blue-200">
                        <p className="text-xs text-slate-600">SLO-1</p>
                        <p className="text-2xl font-bold text-blue-600">85%</p>
                        <p className="text-xs text-green-700 font-semibold">✓ Met</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded border-2 border-rose-200">
                        <p className="text-xs text-slate-600">SLO-2</p>
                        <p className="text-2xl font-bold text-rose-600">92%</p>
                        <p className="text-xs text-green-700 font-semibold">✓ Exceeded</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded border-2 border-purple-200">
                        <p className="text-xs text-slate-600">SLO-3</p>
                        <p className="text-2xl font-bold text-purple-600">84%</p>
                        <p className="text-xs text-amber-700 font-semibold">◷ Approaching</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-700">
                      You have met or exceeded benchmarks in 2 of 3 SLOs. Communication skills are approaching the benchmark with steady improvement trajectory.
                      Current growth plan focuses on achieving 85%+ in SLO-3 by next assessment cycle.
                    </p>
                  </div>

                  {/* Assessment Evolution */}
                  <div className="p-5 bg-slate-50 rounded-lg border-2 border-slate-300">
                    <h3 className="font-bold text-lg text-slate-900 mb-3 flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-600" />
                      Assessment Methodology Evolution
                    </h3>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div className="flex items-start gap-3">
                        <Badge className="bg-blue-100 text-blue-800">Scaffolding</Badge>
                        <p>Each assessment includes 60% content from previous learning cycles to ensure retention and integration.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="bg-green-100 text-green-800">New Learning</Badge>
                        <p>25% of each assessment evaluates newly introduced course content and theological areas since last cycle.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="bg-amber-100 text-amber-800">Remediation</Badge>
                        <p>15% targets areas identified for growth in previous assessments, allowing measurement of intervention effectiveness.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
