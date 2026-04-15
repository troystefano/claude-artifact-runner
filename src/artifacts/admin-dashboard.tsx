import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Home,
  Users,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Settings,
  BarChart3,
  FileText,
  Zap,
  Database,
  UserPlus,
  Edit,
  Trash2,
  Download,
  Filter,
  Search
} from 'lucide-react';

// Mock aggregate data
const analyticsData = {
  students: {
    total: 124,
    active: 118,
    onTrack: 92,
    needsAttention: 26,
    averageScore: 84.3,
    benchmarkMet: 78
  },
  faculty: {
    total: 18,
    active: 17,
    averageWorkload: 6.8,
    assessmentsGraded: 342,
    avgResponseTime: '2.3 days'
  },
  assessments: {
    total: 486,
    completed: 412,
    inProgress: 58,
    pending: 16,
    averageCompletionRate: 89.2
  },
  system: {
    uptime: '99.8%',
    avgProcessingTime: '1.2s',
    storageUsed: '68%',
    activeIntegrations: 12
  }
};

const studentsData = [
  { id: 1, name: 'Liam O\'Brien', year: 4, advisor: 'Fr. Michael Torres', overallScore: 87, status: 'on-track', assessmentsCompleted: 3, slo1: 85, slo2: 92, slo3: 84 },
  { id: 2, name: 'Maria Garcia', year: 3, advisor: 'Dr. Sarah Martinez', overallScore: 91, status: 'on-track', assessmentsCompleted: 2, slo1: 92, slo2: 90, slo3: 91 },
  { id: 3, name: 'James Chen', year: 4, advisor: 'Fr. Michael Torres', overallScore: 78, status: 'needs-attention', assessmentsCompleted: 3, slo1: 74, slo2: 80, slo3: 80 },
  { id: 4, name: 'Aisha Williams', year: 3, advisor: 'Dr. Troy Stefano', overallScore: 88, status: 'on-track', assessmentsCompleted: 2, slo1: 88, slo2: 87, slo3: 89 },
  { id: 5, name: 'David Kim', year: 2, advisor: 'Dr. Sarah Martinez', overallScore: 82, status: 'on-track', assessmentsCompleted: 1, slo1: 81, slo2: 85, slo3: 80 }
];

const facultyData = [
  { id: 1, name: 'Fr. Michael Torres', role: 'Formation Advisor', students: 34, assessmentsGraded: 102, avgScore: 84.5, workload: 'Heavy' },
  { id: 2, name: 'Dr. Sarah Martinez', role: 'Theology Faculty', students: 28, assessmentsGraded: 84, avgScore: 86.2, workload: 'Moderate' },
  { id: 3, name: 'Dr. Troy Stefano', role: 'Moral Theology', students: 32, assessmentsGraded: 96, avgScore: 82.8, workload: 'Heavy' },
  { id: 4, name: 'Dr. Emily Rodriguez', role: 'Scripture Faculty', students: 30, assessmentsGraded: 60, avgScore: 85.1, workload: 'Light' }
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="hover:bg-slate-100">
                <Home className="h-6 w-6" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-1">System Administration</h1>
                <p className="text-lg text-slate-600">MATS Precision Learning Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-green-600 text-white px-4 py-2 text-base">
                <CheckCircle2 className="h-4 w-4 mr-1" />
                System Healthy
              </Badge>
              <Button variant="outline" className="border-2">
                <Download className="h-5 w-5 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats Dashboard */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Total Students
              </CardDescription>
              <CardTitle className="text-5xl font-bold text-blue-600">{analyticsData.students.total}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Active</span>
                  <span className="font-semibold">{analyticsData.students.active}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-700">On Track</span>
                  <span className="font-semibold text-green-700">{analyticsData.students.onTrack}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-amber-700">Needs Attention</span>
                  <span className="font-semibold text-amber-700">{analyticsData.students.needsAttention}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-purple-600" />
                Average Performance
              </CardDescription>
              <CardTitle className="text-5xl font-bold text-purple-600">{analyticsData.students.averageScore}%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Progress value={analyticsData.students.averageScore} className="h-3" />
                <p className="text-sm text-slate-600">
                  <strong>{analyticsData.students.benchmarkMet}%</strong> of students meeting benchmark (85%)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Assessments
              </CardDescription>
              <CardTitle className="text-5xl font-bold text-green-600">{analyticsData.assessments.total}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Completed</span>
                  <span className="font-semibold">{analyticsData.assessments.completed}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">In Progress</span>
                  <span className="font-semibold">{analyticsData.assessments.inProgress}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Pending</span>
                  <span className="font-semibold">{analyticsData.assessments.pending}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-200 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-amber-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-base font-medium flex items-center gap-2">
                <Database className="h-5 w-5 text-amber-600" />
                System Status
              </CardDescription>
              <CardTitle className="text-5xl font-bold text-amber-600">{analyticsData.system.uptime}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Avg Processing</span>
                  <span className="font-semibold">{analyticsData.system.avgProcessingTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Storage Used</span>
                  <span className="font-semibold">{analyticsData.system.storageUsed}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Integrations</span>
                  <span className="font-semibold">{analyticsData.system.activeIntegrations}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 h-14">
            <TabsTrigger value="overview" className="text-base">
              <BarChart3 className="h-5 w-5 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="students" className="text-base">
              <Users className="h-5 w-5 mr-2" />
              Students
            </TabsTrigger>
            <TabsTrigger value="faculty" className="text-base">
              <GraduationCap className="h-5 w-5 mr-2" />
              Faculty
            </TabsTrigger>
            <TabsTrigger value="system" className="text-base">
              <Settings className="h-5 w-5 mr-2" />
              System Config
            </TabsTrigger>
            <TabsTrigger value="triggers" className="text-base">
              <Zap className="h-5 w-5 mr-2" />
              Triggers
            </TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="overview" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Aggregate Analytics & Reporting</h2>

            {/* SLO Performance Distribution */}
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Student Learning Outcomes Distribution</CardTitle>
                <CardDescription className="text-base">Cohort performance across all three SLO dimensions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* SLO-1 */}
                  <div className="p-5 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-blue-900">SLO-1: Theological Content</h3>
                        <p className="text-sm text-blue-700">Average: 84.2% • Benchmark (85%): 68% of students</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-white p-4 rounded border-2 border-green-300">
                        <p className="text-xs text-slate-600">Excellent (90-100)</p>
                        <p className="text-3xl font-bold text-green-600">28</p>
                        <p className="text-xs text-slate-600 mt-1">22.6%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-blue-300">
                        <p className="text-xs text-slate-600">Good (85-89)</p>
                        <p className="text-3xl font-bold text-blue-600">56</p>
                        <p className="text-xs text-slate-600 mt-1">45.2%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-amber-300">
                        <p className="text-xs text-slate-600">Limited (75-84)</p>
                        <p className="text-3xl font-bold text-amber-600">32</p>
                        <p className="text-xs text-slate-600 mt-1">25.8%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-red-300">
                        <p className="text-xs text-slate-600">Below (60-74)</p>
                        <p className="text-3xl font-bold text-red-600">8</p>
                        <p className="text-xs text-slate-600 mt-1">6.5%</p>
                      </div>
                    </div>
                  </div>

                  {/* SLO-2 */}
                  <div className="p-5 bg-rose-50 rounded-lg border-2 border-rose-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-rose-900">SLO-2: Pastoral Sensitivity</h3>
                        <p className="text-sm text-rose-700">Average: 87.1% • Benchmark (85%): 82% of students</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-rose-600" />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-white p-4 rounded border-2 border-green-300">
                        <p className="text-xs text-slate-600">Excellent (90-100)</p>
                        <p className="text-3xl font-bold text-green-600">48</p>
                        <p className="text-xs text-slate-600 mt-1">38.7%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-blue-300">
                        <p className="text-xs text-slate-600">Good (85-89)</p>
                        <p className="text-3xl font-bold text-blue-600">54</p>
                        <p className="text-xs text-slate-600 mt-1">43.5%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-amber-300">
                        <p className="text-xs text-slate-600">Limited (75-84)</p>
                        <p className="text-3xl font-bold text-amber-600">18</p>
                        <p className="text-xs text-slate-600 mt-1">14.5%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-red-300">
                        <p className="text-xs text-slate-600">Below (60-74)</p>
                        <p className="text-3xl font-bold text-red-600">4</p>
                        <p className="text-xs text-slate-600 mt-1">3.2%</p>
                      </div>
                    </div>
                  </div>

                  {/* SLO-3 */}
                  <div className="p-5 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-purple-900">SLO-3: Communication</h3>
                        <p className="text-sm text-purple-700">Average: 82.8% • Benchmark (85%): 58% of students</p>
                      </div>
                      <AlertCircle className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-white p-4 rounded border-2 border-green-300">
                        <p className="text-xs text-slate-600">Excellent (90-100)</p>
                        <p className="text-3xl font-bold text-green-600">22</p>
                        <p className="text-xs text-slate-600 mt-1">17.7%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-blue-300">
                        <p className="text-xs text-slate-600">Good (85-89)</p>
                        <p className="text-3xl font-bold text-blue-600">50</p>
                        <p className="text-xs text-slate-600 mt-1">40.3%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-amber-300">
                        <p className="text-xs text-slate-600">Limited (75-84)</p>
                        <p className="text-3xl font-bold text-amber-600">44</p>
                        <p className="text-xs text-slate-600 mt-1">35.5%</p>
                      </div>
                      <div className="bg-white p-4 rounded border-2 border-red-300">
                        <p className="text-xs text-slate-600">Below (60-74)</p>
                        <p className="text-3xl font-bold text-red-600">8</p>
                        <p className="text-xs text-slate-600 mt-1">6.5%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Longitudinal Trends */}
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Cohort Performance Trends (2023-2024)</CardTitle>
                <CardDescription className="text-base">Year-over-year improvements across program</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border-2 border-green-300">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-base text-slate-700 mb-2">Average Overall Score</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-4xl font-bold text-slate-900">84.3%</span>
                        <div className="flex flex-col items-start">
                          <span className="text-sm text-green-700 font-semibold">+3.2%</span>
                          <span className="text-xs text-slate-600">vs 2023</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-base text-slate-700 mb-2">Benchmark Achievement</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-4xl font-bold text-slate-900">69%</span>
                        <div className="flex flex-col items-start">
                          <span className="text-sm text-green-700 font-semibold">+8%</span>
                          <span className="text-xs text-slate-600">vs 2023</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-base text-slate-700 mb-2">Remediation Success</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-4xl font-bold text-slate-900">78%</span>
                        <div className="flex flex-col items-start">
                          <span className="text-sm text-green-700 font-semibold">+12%</span>
                          <span className="text-xs text-slate-600">vs 2023</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Section Comparison */}
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Course Section Comparison</CardTitle>
                <CardDescription className="text-base">Performance disparities across course sections and instructors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2">
                        <th className="text-left py-3 px-3 font-semibold">Course</th>
                        <th className="text-left py-3 px-3 font-semibold">Section</th>
                        <th className="text-left py-3 px-3 font-semibold">Instructor</th>
                        <th className="text-center py-3 px-3 font-semibold">Avg Score</th>
                        <th className="text-center py-3 px-3 font-semibold">Benchmark Met</th>
                        <th className="text-center py-3 px-3 font-semibold">Disparity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { course: 'MTHY 500 - Systematics I', section: 'English', instructor: 'Dr. Chen', avg: 86, benchmarkMet: '78%', disparity: null },
                        { course: 'MTHY 500 - Systematics I', section: 'Spanish', instructor: 'Dr. Rodriguez', avg: 74, benchmarkMet: '54%', disparity: -12 },
                        { course: 'MTHY 541 - Moral Theology', section: 'A (MWF)', instructor: 'Dr. Stefano', avg: 82, benchmarkMet: '68%', disparity: null },
                        { course: 'MTHY 541 - Moral Theology', section: 'B (TTh)', instructor: 'Dr. Stefano', avg: 79, benchmarkMet: '62%', disparity: -3 },
                        { course: 'MBIB 621 - Old Testament', section: 'Single', instructor: 'Dr. Martinez', avg: 78, benchmarkMet: '55%', disparity: null },
                      ].map((row, i) => (
                        <tr key={i} className={`border-b ${row.disparity && Math.abs(row.disparity) >= 10 ? 'bg-red-50' : 'hover:bg-slate-50'}`}>
                          <td className="py-3 px-3 font-medium">{row.course}</td>
                          <td className="py-3 px-3">{row.section}</td>
                          <td className="py-3 px-3">{row.instructor}</td>
                          <td className="py-3 px-3 text-center">
                            <span className={`font-bold ${row.avg >= 85 ? 'text-emerald-600' : row.avg >= 80 ? 'text-blue-600' : 'text-amber-600'}`}>{row.avg}%</span>
                          </td>
                          <td className="py-3 px-3 text-center">{row.benchmarkMet}</td>
                          <td className="py-3 px-3 text-center">
                            {row.disparity !== null ? (
                              <Badge className={Math.abs(row.disparity) >= 10 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                                {row.disparity > 0 ? '+' : ''}{row.disparity}%
                              </Badge>
                            ) : (
                              <span className="text-xs text-slate-400">Reference</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                  <p className="text-sm text-red-800"><strong>Disparity Alert:</strong> Spanish-section Systematics I scores 12% lower than English section despite similar comprehension levels. Linguistic triage data suggests this is a pedagogy gap, not a student capability issue. Recommend faculty meeting with Dr. Rodriguez.</p>
                </div>
              </CardContent>
            </Card>

            {/* Curriculum Gaps & Intervention Effectiveness */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Curriculum Gap Detection</CardTitle>
                  <CardDescription>Concepts consistently challenging across cohorts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { concept: 'Communicatio Idiomatum', area: 'Christology', cohorts: '3 consecutive', severity: 'high', pct: '38%' },
                    { concept: 'Natural Law Theory Application', area: 'Moral Theology', cohorts: '2 consecutive', severity: 'medium', pct: '45%' },
                    { concept: 'Pneumatological Ecclesiology', area: 'Ecclesiology', cohorts: '2 consecutive', severity: 'medium', pct: '52%' },
                    { concept: 'OT Historical-Critical Method', area: 'Scripture', cohorts: '4 consecutive', severity: 'high', pct: '41%' },
                  ].map((gap, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50">
                      <div className={`w-2 h-8 rounded-full ${gap.severity === 'high' ? 'bg-red-400' : 'bg-amber-400'}`} />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{gap.concept}</div>
                        <div className="text-xs text-slate-500">{gap.area} · {gap.cohorts} cohorts</div>
                      </div>
                      <Badge variant="outline" className="text-xs">{gap.pct} mastery</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Intervention Effectiveness</CardTitle>
                  <CardDescription>Which remediation approaches produce best results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { type: 'Practice-Based Exercises', improvement: 19, n: 47, color: 'bg-emerald-500' },
                    { type: 'Peer Discussion Groups', improvement: 14, n: 32, color: 'bg-blue-500' },
                    { type: 'Faculty Consultation', improvement: 12, n: 28, color: 'bg-purple-500' },
                    { type: 'Reading Assignments', improvement: 8, n: 56, color: 'bg-amber-500' },
                    { type: 'Video Review', improvement: 6, n: 19, color: 'bg-slate-400' },
                  ].map((int, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{int.type}</span>
                        <span className="text-xs text-slate-500">n={int.n}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${int.color} rounded-full flex items-center justify-end pr-2`} style={{ width: `${(int.improvement / 20) * 100}%` }}>
                            <span className="text-xs font-bold text-white">+{int.improvement}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-slate-500 mt-2">Average improvement in assessment scores after completing each intervention type. Practice-based exercises show 2.4x the improvement of reading assignments.</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Students Management Tab */}
          <TabsContent value="students" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Student Management</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="pl-10 pr-4 py-2 border-2 border-slate-300 rounded-lg w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Add Student
                </Button>
              </div>
            </div>

            <Card className="border-2 shadow-lg">
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200">
                        <th className="text-left p-4 font-bold text-slate-900">Name</th>
                        <th className="text-left p-4 font-bold text-slate-900">Year</th>
                        <th className="text-left p-4 font-bold text-slate-900">Advisor</th>
                        <th className="text-center p-4 font-bold text-slate-900">Overall</th>
                        <th className="text-center p-4 font-bold text-slate-900">SLO-1</th>
                        <th className="text-center p-4 font-bold text-slate-900">SLO-2</th>
                        <th className="text-center p-4 font-bold text-slate-900">SLO-3</th>
                        <th className="text-center p-4 font-bold text-slate-900">Status</th>
                        <th className="text-right p-4 font-bold text-slate-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentsData.map((student) => (
                        <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4">
                            <p className="font-semibold text-slate-900">{student.name}</p>
                          </td>
                          <td className="p-4 text-slate-700">Year {student.year}</td>
                          <td className="p-4 text-slate-700">{student.advisor}</td>
                          <td className="p-4 text-center">
                            <span className="text-lg font-bold text-slate-900">{student.overallScore}%</span>
                          </td>
                          <td className="p-4 text-center">
                            <Badge className={student.slo1 >= 85 ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}>
                              {student.slo1}%
                            </Badge>
                          </td>
                          <td className="p-4 text-center">
                            <Badge className={student.slo2 >= 85 ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}>
                              {student.slo2}%
                            </Badge>
                          </td>
                          <td className="p-4 text-center">
                            <Badge className={student.slo3 >= 85 ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'}>
                              {student.slo3}%
                            </Badge>
                          </td>
                          <td className="p-4 text-center">
                            <Badge className={student.status === 'on-track' ? 'bg-green-600 text-white' : 'bg-amber-600 text-white'}>
                              {student.status === 'on-track' ? 'On Track' : 'Needs Attention'}
                            </Badge>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Faculty Management Tab */}
          <TabsContent value="faculty" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Faculty Management</h2>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <UserPlus className="h-5 w-5 mr-2" />
                Add Faculty
              </Button>
            </div>

            <Card className="border-2 shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {facultyData.map((faculty) => (
                    <div key={faculty.id} className="p-6 bg-gradient-to-r from-white to-slate-50 rounded-lg border-2 border-slate-200 hover:border-purple-300 transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                            <GraduationCap className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-slate-900">{faculty.name}</h3>
                            <p className="text-base text-slate-600">{faculty.role}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-4 gap-6 text-center">
                          <div>
                            <p className="text-xs text-slate-600">Students</p>
                            <p className="text-2xl font-bold text-blue-600">{faculty.students}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Graded</p>
                            <p className="text-2xl font-bold text-green-600">{faculty.assessmentsGraded}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Avg Score</p>
                            <p className="text-2xl font-bold text-purple-600">{faculty.avgScore}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600">Workload</p>
                            <Badge className={
                              faculty.workload === 'Heavy' ? 'bg-red-600 text-white' :
                              faculty.workload === 'Moderate' ? 'bg-amber-600 text-white' :
                              'bg-green-600 text-white'
                            }>
                              {faculty.workload}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Configuration Tab */}
          <TabsContent value="system" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">System Configuration & Settings</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-6 w-6 text-blue-600" />
                    Database Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-slate-900">Database Connection</p>
                      <p className="text-sm text-slate-600">PostgreSQL 15.2</p>
                    </div>
                    <Badge className="bg-green-600 text-white">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-slate-900">Storage Used</p>
                      <p className="text-sm text-slate-600">24.8 GB / 50 GB</p>
                    </div>
                    <Progress value={49.6} className="w-32 h-2" />
                  </div>
                  <Button variant="outline" className="w-full border-2">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Database
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-6 w-6 text-purple-600" />
                    API Integrations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {['OpenAI GPT-4', 'Anthropic Claude', 'AWS S3 Storage', 'SendGrid Email'].map((integration, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                        <p className="font-semibold text-slate-900">{integration}</p>
                        <Badge className="bg-green-600 text-white">Active</Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full border-2">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Integrations
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Benchmark Configuration */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Assessment Benchmark Configuration</CardTitle>
                <CardDescription>Set program-wide performance thresholds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-5 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <label className="text-sm font-semibold text-slate-900 block mb-2">SLO-1 Benchmark (%)</label>
                    <input type="number" defaultValue={85} className="w-full p-3 border-2 border-slate-300 rounded-lg text-lg font-bold" />
                    <p className="text-xs text-slate-600 mt-2">Theological Content Mastery</p>
                  </div>
                  <div className="p-5 bg-rose-50 rounded-lg border-2 border-rose-200">
                    <label className="text-sm font-semibold text-slate-900 block mb-2">SLO-2 Benchmark (%)</label>
                    <input type="number" defaultValue={85} className="w-full p-3 border-2 border-slate-300 rounded-lg text-lg font-bold" />
                    <p className="text-xs text-slate-600 mt-2">Pastoral Sensitivity</p>
                  </div>
                  <div className="p-5 bg-purple-50 rounded-lg border-2 border-purple-200">
                    <label className="text-sm font-semibold text-slate-900 block mb-2">SLO-3 Benchmark (%)</label>
                    <input type="number" defaultValue={85} className="w-full p-3 border-2 border-slate-300 rounded-lg text-lg font-bold" />
                    <p className="text-xs text-slate-600 mt-2">Communication Skills</p>
                  </div>
                </div>
                <Button className="mt-6 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Save Configuration
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Triggers & Automation Tab */}
          <TabsContent value="triggers" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Automated Triggers & Workflows</h2>

            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Assessment Triggers</CardTitle>
                <CardDescription>Automated actions based on assessment results</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Low SLO Score Alert', condition: 'When any SLO < 75%', action: 'Email advisor + Create intervention', status: 'Active' },
                  { name: 'Benchmark Achievement', condition: 'When all SLOs >= 85%', action: 'Send congratulations email', status: 'Active' },
                  { name: 'Growth Plan Auto-Generate', condition: 'When assessment completed', action: 'Create recommended interventions', status: 'Active' },
                  { name: 'Remediation Tracking', condition: 'When intervention assigned', action: 'Schedule follow-up assessment', status: 'Active' }
                ].map((trigger, idx) => (
                  <div key={idx} className="p-5 bg-gradient-to-r from-white to-blue-50 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Zap className="h-6 w-6 text-blue-600" />
                        <h3 className="font-bold text-lg text-slate-900">{trigger.name}</h3>
                      </div>
                      <Badge className="bg-green-600 text-white">{trigger.status}</Badge>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-slate-600 font-semibold mb-1">CONDITION:</p>
                        <p className="text-slate-700">{trigger.condition}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 font-semibold mb-1">ACTION:</p>
                        <p className="text-slate-700">{trigger.action}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600">
                        Disable
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Email Notifications</CardTitle>
                <CardDescription>Configure automated email communications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { recipient: 'Students', event: 'Assessment Available', enabled: true },
                    { recipient: 'Students', event: 'Results Published', enabled: true },
                    { recipient: 'Advisors', event: 'Student Needs Attention', enabled: true },
                    { recipient: 'Faculty', event: 'New Assessment Assigned', enabled: true },
                    { recipient: 'Administrators', event: 'System Alerts', enabled: true },
                    { recipient: 'All Users', event: 'Weekly Summary Report', enabled: false }
                  ].map((notification, idx) => (
                    <div key={idx} className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">{notification.recipient}</p>
                        <p className="text-sm text-slate-600">{notification.event}</p>
                      </div>
                      <Badge className={notification.enabled ? 'bg-green-600 text-white' : 'bg-slate-400 text-white'}>
                        {notification.enabled ? 'Enabled' : 'Disabled'}
                      </Badge>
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
