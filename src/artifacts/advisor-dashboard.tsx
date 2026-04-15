import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AICompanionCard } from '@/components/AICompanionCard';
import { MeetingPrepModal } from '@/components/MeetingPrepModal';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Home,
  Users,
  Target,
  AlertCircle,
  TrendingUp,
  MessageSquare,
  Calendar,
  FileText,
  CheckCircle2,
  ClipboardList
} from 'lucide-react';

const advisees = [
  {
    id: 1,
    name: 'Liam O\'Brien',
    year: 'Year 4',
    recentScore: 87,
    planProgress: 58,
    activeMilestones: 5,
    status: 'on-track',
    lastContact: '3 days ago',
    concerns: []
  },
  {
    id: 2,
    name: 'Marcus Chen',
    year: 'Year 3',
    recentScore: 91,
    planProgress: 72,
    activeMilestones: 3,
    status: 'on-track',
    lastContact: '1 week ago',
    concerns: []
  },
  {
    id: 3,
    name: 'David Rodriguez',
    year: 'Year 2',
    recentScore: 68,
    planProgress: 34,
    activeMilestones: 7,
    status: 'at-risk',
    lastContact: '2 days ago',
    concerns: ['Low assessment scores', 'Struggling with pastoral sensitivity']
  },
  {
    id: 4,
    name: 'Sarah Kim',
    year: 'Year 4',
    recentScore: 79,
    planProgress: 65,
    activeMilestones: 4,
    status: 'needs-attention',
    lastContact: '5 days ago',
    concerns: ['Communication clarity needs work']
  }
];

const upcomingMilestones = [
  { advisee: 'Liam O\'Brien', milestone: 'Complete Christology deep-dive reading', dueDate: '2024-11-20', priority: 'medium' },
  { advisee: 'David Rodriguez', milestone: 'Pastoral care workshop attendance', dueDate: '2024-11-18', priority: 'high' },
  { advisee: 'Sarah Kim', milestone: 'Public speaking practice session', dueDate: '2024-11-22', priority: 'medium' }
];

export default function AdvisorDashboard() {
  const navigate = useNavigate();
  const [meetingPrepAdvisee, setMeetingPrepAdvisee] = useState<typeof advisees[0] | null>(null);
  const [meetingPrepOpen, setMeetingPrepOpen] = useState(false);

  const atRiskCount = advisees.filter(a => a.status === 'at-risk').length;
  const needsAttentionCount = advisees.filter(a => a.status === 'needs-attention').length;
  const onTrackCount = advisees.filter(a => a.status === 'on-track').length;

  const openMeetingPrep = (advisee: typeof advisees[0]) => {
    setMeetingPrepAdvisee(advisee);
    setMeetingPrepOpen(true);
  };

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
                <h1 className="text-2xl font-bold text-slate-900">Advisor Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome, Fr. Michael Torres</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Formation Advisor
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* AI Formation Companion */}
        <AICompanionCard
          greeting="Good morning, Fr. Torres. You have meetings with David Rodriguez and Liam this week."
          accentColor="from-green-50 via-emerald-50 to-teal-50"
          insights={[
            { text: 'David Rodriguez shows a pattern similar to 3 students last year who improved after switching from reading-based to practice-based interventions. His Content scores (72%) consistently exceed Communication (66%) — consider linguistic triage before continuing remediation.', type: 'insight' },
            { text: 'Liam\'s Christology reading is 60% complete with 3 days until due — he\'s on pace. His communication trajectory shows steady improvement (+4% per cycle).', type: 'action' },
            { text: 'Sarah Kim hasn\'t been contacted in 5 days — her communication clarity concern may benefit from a check-in this week.', type: 'action' },
          ]}
        />

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Advisees</CardDescription>
              <CardTitle className="text-3xl">{advisees.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Active students</p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-2">
              <CardDescription>On Track</CardDescription>
              <CardTitle className="text-3xl text-green-700">{onTrackCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-green-600">Meeting expectations</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader className="pb-2">
              <CardDescription>Needs Attention</CardDescription>
              <CardTitle className="text-3xl text-amber-700">{needsAttentionCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-amber-600">Require follow-up</p>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardHeader className="pb-2">
              <CardDescription>At Risk</CardDescription>
              <CardTitle className="text-3xl text-red-700">{atRiskCount}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-red-600">Urgent intervention needed</p>
            </CardContent>
          </Card>
        </div>

        {/* Priority Alerts */}
        {(atRiskCount > 0 || needsAttentionCount > 0) && (
          <Card className="mb-8 border-amber-200 bg-gradient-to-br from-white to-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                Priority Alerts
              </CardTitle>
              <CardDescription>Advisees requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {advisees.filter(a => a.status !== 'on-track').map((advisee) => (
                <div key={advisee.id} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <div className="flex items-center gap-4">
                    {advisee.status === 'at-risk' ? (
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-amber-600" />
                    )}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{advisee.name}</span>
                        <Badge variant="outline">{advisee.year}</Badge>
                      </div>
                      <p className="text-sm text-slate-600">{advisee.concerns.join(', ')}</p>
                    </div>
                  </div>
                  <Button size="sm">Review</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Main Content Tabs */}
        <Tabs defaultValue="advisees" className="space-y-6">
          <TabsList>
            <TabsTrigger value="advisees">
              <Users className="h-4 w-4 mr-2" />
              My Advisees
            </TabsTrigger>
            <TabsTrigger value="plans">
              <Target className="h-4 w-4 mr-2" />
              Growth Plans
            </TabsTrigger>
            <TabsTrigger value="milestones">
              <Calendar className="h-4 w-4 mr-2" />
              Upcoming Milestones
            </TabsTrigger>
          </TabsList>

          {/* Advisees Tab */}
          <TabsContent value="advisees" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">All Advisees</h2>
            </div>

            {advisees.map((advisee) => (
              <Card
                key={advisee.id}
                className={
                  advisee.status === 'at-risk'
                    ? 'border-l-4 border-l-red-500'
                    : advisee.status === 'needs-attention'
                    ? 'border-l-4 border-l-amber-500'
                    : ''
                }
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{advisee.name}</CardTitle>
                        <Badge variant="outline">{advisee.year}</Badge>
                        {advisee.status === 'at-risk' && (
                          <Badge variant="destructive" className="bg-red-100 text-red-800">
                            At Risk
                          </Badge>
                        )}
                        {advisee.status === 'needs-attention' && (
                          <Badge className="bg-amber-100 text-amber-800">
                            Needs Attention
                          </Badge>
                        )}
                        {advisee.status === 'on-track' && (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            On Track
                          </Badge>
                        )}
                      </div>
                      <CardDescription>Last contact: {advisee.lastContact}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Recent Assessment</p>
                      <p className="text-2xl font-bold">{advisee.recentScore}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Plan Progress</p>
                      <div className="flex items-center gap-2">
                        <Progress value={advisee.planProgress} className="flex-1 h-2" />
                        <span className="text-sm font-semibold">{advisee.planProgress}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-2">Active Milestones</p>
                      <p className="text-2xl font-bold">{advisee.activeMilestones}</p>
                    </div>
                  </div>

                  {advisee.concerns.length > 0 && (
                    <div className="mb-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <p className="text-sm font-medium text-amber-900 mb-1">Concerns:</p>
                      <ul className="list-disc list-inside text-sm text-amber-800">
                        {advisee.concerns.map((concern, idx) => (
                          <li key={idx}>{concern}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap">
                    <Button size="sm" onClick={() => openMeetingPrep(advisee)} className="bg-purple-600 hover:bg-purple-700 text-white">
                      <ClipboardList className="h-4 w-4 mr-2" />
                      Prepare Meeting
                    </Button>
                    <Button size="sm" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      View Profile
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate('/advisor-growth-plan')}
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Manage Plan
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Growth Plans Tab */}
          <TabsContent value="plans" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Active Growth Plans</h2>
              <Button>Generate New Plan</Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Plans Overview</CardTitle>
                <CardDescription>Summary of advisee development plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {advisees.map((advisee) => (
                    <div key={advisee.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold">{advisee.name}</span>
                          <Badge variant="secondary">{advisee.year}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={advisee.planProgress} className="flex-1 h-2 max-w-xs" />
                          <span className="text-sm font-medium">{advisee.planProgress}%</span>
                          <span className="text-xs text-slate-600">• {advisee.activeMilestones} milestones</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate('/advisor-growth-plan')}
                      >
                        View Plan
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Upcoming Milestones</h2>
              <p className="text-sm text-slate-600">{upcomingMilestones.length} due soon</p>
            </div>

            {upcomingMilestones.map((item, idx) => (
              <Card key={idx}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{item.advisee}</h3>
                        {item.priority === 'high' && (
                          <Badge variant="destructive" className="bg-red-100 text-red-800">
                            High Priority
                          </Badge>
                        )}
                      </div>
                      <p className="text-slate-700 mb-2">{item.milestone}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>Due: {new Date(item.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline">
                        Mark Complete
                      </Button>
                      <Button size="sm" variant="outline">
                        Reschedule
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Progress Trends
                </CardTitle>
                <CardDescription>Cohort milestone completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600">Timeline visualization would appear here</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Showing milestone completion trends over time
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Meeting Prep Modal */}
      <MeetingPrepModal
        advisee={meetingPrepAdvisee}
        open={meetingPrepOpen}
        onOpenChange={setMeetingPrepOpen}
      />
    </div>
  );
}
