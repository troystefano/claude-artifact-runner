import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AICompanionCard } from '@/components/AICompanionCard';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Home,
  Plus,
  Users,
  FileText,
  Settings,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
  BarChart3
} from 'lucide-react';

const mockAssessments = [
  {
    id: 1,
    title: 'Christology - Incarnation & Redemption',
    cohort: 'Year 4 Seminarians',
    dueDate: '2024-11-15',
    status: 'active',
    submitted: 12,
    total: 15,
    pending: 3
  },
  {
    id: 2,
    title: 'Ecclesiology - Models of Church',
    cohort: 'Year 3 Seminarians',
    dueDate: '2024-10-28',
    status: 'completed',
    submitted: 18,
    total: 18,
    pending: 0
  }
];

const atRiskStudents = [
  {
    id: 1,
    name: 'Student A',
    year: 'Year 3',
    concern: 'Low pastoral sensitivity scores (2 assessments)',
    lastScore: 68
  },
  {
    id: 2,
    name: 'Student B',
    year: 'Year 4',
    concern: 'Struggling with linguistic clarity',
    lastScore: 71
  },
  {
    id: 3,
    name: 'Student C',
    year: 'Year 2',
    concern: 'Theological depth needs development',
    lastScore: 74
  }
];

const recentActivity = [
  { type: 'submission', student: 'Liam O\'Brien', assessment: 'Christology Assessment', time: '2 hours ago' },
  { type: 'submission', student: 'Marcus Chen', assessment: 'Christology Assessment', time: '5 hours ago' },
  { type: 'review', student: 'Sarah Kim', assessment: 'Ecclesiology Assessment', time: '1 day ago' }
];

export default function FacultyDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Faculty Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome, Dr. Sarah Chen</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              Systematic Theology Professor
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* AI Formation Companion */}
        <AICompanionCard
          greeting="Good morning, Dr. Chen. You have 3 submissions awaiting review for the Christology assessment."
          accentColor="from-purple-50 via-indigo-50 to-blue-50"
          insights={[
            { text: 'David Rodriguez\'s scores show a consistent pattern: Content (72%) significantly exceeds Communication (66%) across 3 assessments — this may indicate a linguistic rather than conceptual gap. Consider reviewing native language data before scoring.', type: 'insight' },
            { text: '35% of Configuration I students are struggling with the person/nature distinction in Trinitarian theology — concentrated among students who used the older textbook.', type: 'insight' },
            { text: 'Your AI agreement rate is 94% — your rubric calibration is among the strongest in the department.', type: 'encouragement' },
          ]}
        />

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Quick Action</p>
                  <h3 className="text-xl font-bold mb-2">Create Assessment</h3>
                  <Button onClick={() => navigate('/faculty-builder')}>
                    <Plus className="h-4 w-4 mr-2" />
                    Get Started
                  </Button>
                </div>
                <FileText className="h-12 w-12 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Review</p>
                  <h3 className="text-xl font-bold mb-2">Student Results</h3>
                  <Button onClick={() => navigate('/faculty-results')}>
                    <Users className="h-4 w-4 mr-2" />
                    View Results
                  </Button>
                </div>
                <CheckCircle2 className="h-12 w-12 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-amber-200 bg-gradient-to-br from-white to-amber-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Configure</p>
                  <h3 className="text-xl font-bold mb-2">AI Workbench</h3>
                  <Button onClick={() => navigate('/faculty-workbench')}>
                    <Settings className="h-4 w-4 mr-2" />
                    Open Workbench
                  </Button>
                </div>
                <Settings className="h-12 w-12 text-amber-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Active Assessments</CardDescription>
              <CardTitle className="text-3xl">
                {mockAssessments.filter(a => a.status === 'active').length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">In progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Reviews</CardDescription>
              <CardTitle className="text-3xl">
                {mockAssessments.reduce((acc, a) => acc + a.pending, 0)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Submissions awaiting review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>At-Risk Students</CardDescription>
              <CardTitle className="text-3xl text-amber-600">{atRiskStudents.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Require attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>AI Agreement Rate</CardDescription>
              <CardTitle className="text-3xl text-green-600">94%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">With your evaluations</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="assessments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="assessments">
              <FileText className="h-4 w-4 mr-2" />
              Assessments
            </TabsTrigger>
            <TabsTrigger value="at-risk">
              <AlertCircle className="h-4 w-4 mr-2" />
              At-Risk Students
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Assessments Tab */}
          <TabsContent value="assessments" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Your Assessments</h2>
              <Button onClick={() => navigate('/faculty-builder')}>
                <Plus className="h-4 w-4 mr-2" />
                Create New
              </Button>
            </div>

            {mockAssessments.map((assessment) => (
              <Card key={assessment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{assessment.title}</CardTitle>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge variant="secondary">{assessment.cohort}</Badge>
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Due: {new Date(assessment.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {assessment.status === 'active' ? (
                      <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                        Active
                      </Badge>
                    ) : (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        Submissions: {assessment.submitted}/{assessment.total}
                      </span>
                      <span className="font-medium">
                        {Math.round((assessment.submitted / assessment.total) * 100)}% complete
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${(assessment.submitted / assessment.total) * 100}%` }}
                      />
                    </div>
                    {assessment.pending > 0 && (
                      <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                        <AlertCircle className="h-4 w-4" />
                        <span>{assessment.pending} submissions ready for review</span>
                      </div>
                    )}
                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" className="flex-1">
                        Edit Assessment
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => navigate('/faculty-results')}
                      >
                        View Results
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* At-Risk Students Tab */}
          <TabsContent value="at-risk" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Students Requiring Attention</h2>
              <p className="text-sm text-slate-600">{atRiskStudents.length} flagged by AI analysis</p>
            </div>

            {atRiskStudents.map((student) => (
              <Card key={student.id} className="border-l-4 border-l-amber-500">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{student.name}</h3>
                        <Badge variant="outline">{student.year}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{student.concern}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-600">Last assessment score:</span>
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                          {student.lastScore}%
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        Contact Advisor
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-4">
            <h2 className="text-xl font-semibold">Teaching Analytics & Insights</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Rubric Effectiveness</CardTitle>
                  <CardDescription>AI calibration and agreement rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600">Agreement with AI</span>
                        <span className="text-lg font-bold text-green-600">94%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600">Overrides</span>
                        <span className="text-lg font-bold">6%</span>
                      </div>
                      <p className="text-xs text-slate-500">Most common: pastoral sensitivity adjustments</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cohort Performance Trends</CardTitle>
                  <CardDescription>Year 4 Seminarians - Last 3 assessments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-center justify-center bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                    <div className="text-center">
                      <TrendingUp className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Trend chart would appear here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest submissions and reviews</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {activity.type === 'submission' ? (
                          <CheckCircle2 className="h-5 w-5 text-blue-600" />
                        ) : (
                          <FileText className="h-5 w-5 text-green-600" />
                        )}
                        <div>
                          <p className="text-sm font-medium">
                            {activity.student} - {activity.assessment}
                          </p>
                          <p className="text-xs text-slate-500">{activity.time}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
