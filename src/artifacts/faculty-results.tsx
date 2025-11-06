import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Home,
  Search,
  Filter,
  Download,
  Edit2,
  Eye,
  BarChart3,
  AlertTriangle,
  TrendingUp,
  Users
} from 'lucide-react';

const students = [
  { id: 1, name: 'Liam O\'Brien', score: 87, status: 'reviewed', pastoral: 92, content: 85, linguistic: 84, flagged: false },
  { id: 2, name: 'Marcus Chen', score: 91, status: 'reviewed', pastoral: 88, content: 95, linguistic: 89, flagged: false },
  { id: 3, name: 'Sarah Kim', score: 79, status: 'pending', pastoral: 82, content: 78, linguistic: 77, flagged: false },
  { id: 4, name: 'David Rodriguez', score: 68, status: 'pending', pastoral: 65, content: 72, linguistic: 66, flagged: true },
  { id: 5, name: 'Emily Walsh', score: 94, status: 'reviewed', pastoral: 96, content: 92, linguistic: 94, flagged: false }
];

const cohortStats = {
  average: 82,
  median: 85,
  highest: 94,
  lowest: 68,
  stdDev: 9.2
};

export default function FacultyResults() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(s => {
    const matchesFilter = filter === 'all' ||
      (filter === 'pending' && s.status === 'pending') ||
      (filter === 'flagged' && s.flagged);
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/faculty-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Assessment Results</h1>
                <p className="text-sm text-slate-600">Christology - Incarnation & Redemption</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                15 Submissions
              </Badge>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList>
            <TabsTrigger value="students">
              <Users className="h-4 w-4 mr-2" />
              Student Results
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="h-4 w-4 mr-2" />
              Cohort Analytics
            </TabsTrigger>
          </TabsList>

          {/* Student Results Tab */}
          <TabsContent value="students" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search students..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger className="w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Students</SelectItem>
                      <SelectItem value="pending">Pending Review</SelectItem>
                      <SelectItem value="flagged">Flagged</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Student List */}
            <div className="space-y-3">
              {filteredStudents.map((student) => (
                <Card key={student.id} className={student.flagged ? 'border-l-4 border-l-amber-500' : ''}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-semibold">{student.name}</h3>
                          {student.status === 'pending' ? (
                            <Badge variant="outline" className="bg-amber-50 text-amber-700">
                              Pending Review
                            </Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-800">
                              Reviewed
                            </Badge>
                          )}
                          {student.flagged && (
                            <Badge variant="destructive" className="bg-amber-100 text-amber-800 border-amber-200">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              At Risk
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-slate-600 mb-1">Overall</p>
                            <p className="text-2xl font-bold">{student.score}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600 mb-1">Content</p>
                            <p className="text-lg font-semibold text-blue-600">{student.content}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600 mb-1">Pastoral</p>
                            <p className="text-lg font-semibold text-rose-600">{student.pastoral}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-600 mb-1">Communication</p>
                            <p className="text-lg font-semibold text-purple-600">{student.linguistic}%</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-2" />
                            View Report
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit2 className="h-4 w-4 mr-2" />
                            Override Score
                          </Button>
                          {student.flagged && (
                            <Button size="sm" variant="outline">
                              Contact Advisor
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className={`text-4xl font-bold ${student.score >= 85 ? 'text-green-600' : student.score >= 70 ? 'text-blue-600' : 'text-amber-600'}`}>
                          {student.score}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">Score</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Average Score</CardDescription>
                  <CardTitle className="text-3xl">{cohortStats.average}%</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-500">Cohort performance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Median Score</CardDescription>
                  <CardTitle className="text-3xl">{cohortStats.median}%</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-500">Middle value</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Range</CardDescription>
                  <CardTitle className="text-3xl">{cohortStats.lowest}-{cohortStats.highest}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-500">Lowest to highest</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Std. Deviation</CardDescription>
                  <CardTitle className="text-3xl">{cohortStats.stdDev}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-500">Score spread</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
                <CardDescription>Cohort performance breakdown across scoring ranges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600">Distribution histogram would appear here</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Showing frequency of scores in ranges
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dimension Analysis</CardTitle>
                <CardDescription>Average scores across evaluation dimensions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Content Mastery', avg: 85, color: 'bg-blue-600' },
                    { name: 'Pastoral Sensitivity', avg: 88, color: 'bg-rose-600' },
                    { name: 'Communication', avg: 81, color: 'bg-purple-600' }
                  ].map((dim) => (
                    <div key={dim.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{dim.name}</span>
                        <span className="text-lg font-bold">{dim.avg}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div
                          className={`${dim.color} h-3 rounded-full transition-all`}
                          style={{ width: `${dim.avg}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Insights & Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="font-medium text-green-900 mb-1">✓ Strong Performance</p>
                  <p className="text-sm text-green-800">
                    Overall cohort demonstrates excellent pastoral sensitivity (avg 88%)
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="font-medium text-blue-900 mb-1">📊 Opportunity</p>
                  <p className="text-sm text-blue-800">
                    Communication scores show room for growth (avg 81%) - consider additional practice sessions
                  </p>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="font-medium text-amber-900 mb-1">⚠️ Attention Needed</p>
                  <p className="text-sm text-amber-800">
                    1 student scoring below 70% - recommend advisor consultation for intervention
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
