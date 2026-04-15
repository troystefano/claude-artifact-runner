import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Home,
  Target,
  CheckCircle2,
  Clock,
  BookOpen,
  Users,
  TrendingUp,
  Calendar,
  FileText,
  Edit,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const growthPlanData = {
  student: {
    name: 'Liam O\'Brien',
    year: 'Year 4 Seminarian',
    advisor: 'Fr. Michael Torres'
  },
  overallProgress: 58,
  completedMilestones: 7,
  totalMilestones: 12,
  interventions: [
    {
      id: 1,
      title: 'Complete Christology deep-dive reading',
      category: 'Theological Development',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-11-20',
      description: 'Read chapters 5-8 of "The Person of Christ" by Donald Macleod. Focus on the Chalcedonian definition and its implications.',
      assignedBy: 'Fr. Michael Torres',
      progress: 60
    },
    {
      id: 2,
      title: 'Attend Moral Theology review session',
      category: 'Theological Development',
      status: 'pending',
      priority: 'high',
      dueDate: '2024-11-18',
      description: 'Group session covering foundations of moral theology, particularly areas identified in assessment results.',
      assignedBy: 'Dr. Troy Stefano',
      progress: 0
    },
    {
      id: 3,
      title: 'Practice pastoral responses with mentor',
      category: 'Pastoral Formation',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-11-25',
      description: 'Weekly sessions focusing on age-appropriate communication for youth catechesis.',
      assignedBy: 'Fr. Michael Torres',
      progress: 40
    },
    {
      id: 4,
      title: 'Submit reflection paper on Incarnation',
      category: 'Academic Review',
      status: 'completed',
      priority: 'medium',
      dueDate: '2024-11-10',
      description: '2-3 page reflection integrating assessment feedback with personal insights.',
      assignedBy: 'Fr. Michael Torres',
      progress: 100
    },
    {
      id: 5,
      title: 'AI Conversational Review: Hypostatic Union',
      category: 'AI-Powered Learning',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-11-22',
      description: 'Socratic dialogue with AI tutor probing understanding of the hypostatic union and coaching pastoral articulation.',
      assignedBy: 'AI Learning System',
      progress: 30,
      route: '/ai-conversational-review'
    },
    {
      id: 6,
      title: 'Adaptive Flashcards: Christology',
      category: 'AI-Powered Learning',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-12-01',
      description: 'Spaced repetition flashcards covering Chalcedonian Christology, heresies, councils, and pastoral articulation.',
      assignedBy: 'AI Learning System',
      progress: 45,
      route: '/ai-flashcards'
    },
    {
      id: 7,
      title: 'Audio Briefing: Hypostatic Union Deep Dive',
      category: 'AI-Powered Learning',
      status: 'pending',
      priority: 'low',
      dueDate: '2024-11-30',
      description: 'AI-generated audio review of Chalcedonian Christology with pastoral articulation coaching (8 min).',
      assignedBy: 'AI Learning System',
      progress: 0,
      route: '/ai-audio-briefing'
    },
    {
      id: 8,
      title: 'Interactive Case Study: Parking Lot Question',
      category: 'AI-Powered Learning',
      status: 'pending',
      priority: 'medium',
      dueDate: '2024-11-28',
      description: 'Branching pastoral scenario — navigate a parishioner\'s question about the Incarnation with AI feedback.',
      assignedBy: 'AI Learning System',
      progress: 0,
      route: '/ai-case-study'
    },
    {
      id: 9,
      title: 'Voice Pastoral Encounter: Practice Teaching',
      category: 'AI-Powered Learning',
      status: 'pending',
      priority: 'high',
      dueDate: '2024-12-05',
      description: 'Live voice conversation with AI audience members across 8 topics — practice teaching theology to parish groups, campus ministry, and RCIA with real-time formative assessment.',
      assignedBy: 'AI Learning System',
      progress: 0,
      route: '/ai-pastoral-encounter'
    }
  ],
  milestones: [
    {
      id: 1,
      title: 'Complete Scriptural Theology remediation',
      targetDate: '2024-11-30',
      status: 'in-progress',
      progress: 75
    },
    {
      id: 2,
      title: 'Demonstrate improved moral theology knowledge',
      targetDate: '2024-12-15',
      status: 'pending',
      progress: 30
    },
    {
      id: 3,
      title: 'Complete pastoral communication training',
      targetDate: '2024-12-20',
      status: 'pending',
      progress: 20
    }
  ],
  upcomingMeetings: [
    {
      id: 1,
      title: 'Formation Advisor Check-in',
      date: '2024-11-16',
      time: '2:00 PM',
      type: 'One-on-one'
    },
    {
      id: 2,
      title: 'Moral Theology Review Session',
      date: '2024-11-18',
      time: '3:30 PM',
      type: 'Group Session'
    }
  ]
};

export default function StudentGrowthPlan() {
  const navigate = useNavigate();

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Theological Development':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Pastoral Formation':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'Communication Skills':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Academic Review':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'AI-Powered Learning':
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-600';
      case 'in-progress':
        return 'bg-blue-600';
      case 'pending':
        return 'bg-slate-400';
      default:
        return 'bg-slate-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')} className="hover:bg-slate-100">
                <Home className="h-6 w-6" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-2">My Growth Plan</h1>
                <p className="text-lg text-slate-600">Personalized formation roadmap • <span className="text-green-600 font-semibold">Approved</span></p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-600">Formation Advisor</p>
                <p className="text-lg font-semibold text-slate-900">{growthPlanData.student.advisor}</p>
              </div>
              <Button
                onClick={() => navigate('/student-growth-planning')}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 h-auto"
              >
                <Edit className="h-5 w-5 mr-2" />
                Edit Plan
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overall Progress Card */}
        <Card className="mb-8 border-2 border-blue-300 bg-gradient-to-br from-blue-50 via-white to-purple-50 shadow-xl">
          <CardContent className="pt-8 pb-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-8">
                <div className="relative">
                  <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-blue-200">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-white">{growthPlanData.overallProgress}%</div>
                      <div className="text-sm text-white/90 mt-1">Complete</div>
                    </div>
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-xl">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-3">Formation Progress</h2>
                  <p className="text-xl text-slate-700 mb-4">
                    {growthPlanData.completedMilestones} of {growthPlanData.totalMilestones} milestones completed
                  </p>
                  <div className="flex items-center gap-4">
                    <Badge className="bg-blue-600 text-white px-4 py-2 text-base">
                      {growthPlanData.interventions.filter(i => i.status === 'in-progress').length} Active Interventions
                    </Badge>
                    <Badge className="bg-green-600 text-white px-4 py-2 text-base">
                      On Track
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="interventions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-14">
            <TabsTrigger value="interventions" className="text-base">
              <BookOpen className="h-5 w-5 mr-2" />
              Interventions
            </TabsTrigger>
            <TabsTrigger value="milestones" className="text-base">
              <Target className="h-5 w-5 mr-2" />
              Milestones
            </TabsTrigger>
            <TabsTrigger value="meetings" className="text-base">
              <Calendar className="h-5 w-5 mr-2" />
              Upcoming Meetings
            </TabsTrigger>
          </TabsList>

          {/* Interventions Tab */}
          <TabsContent value="interventions" className="space-y-4">
            {['in-progress', 'pending', 'completed'].map((statusFilter) => {
              const filtered = growthPlanData.interventions.filter(i => i.status === statusFilter);
              if (filtered.length === 0) return null;

              return (
                <div key={statusFilter}>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 capitalize">
                    {statusFilter === 'in-progress' ? 'In Progress' : statusFilter}
                  </h3>
                  <div className="space-y-4">
                    {filtered.map((intervention) => (
                      <Card key={intervention.id} className={`border-2 hover:shadow-lg transition-all ${intervention.category === 'AI-Powered Learning' ? 'border-indigo-200 bg-gradient-to-r from-indigo-50/50 to-purple-50/50' : ''}`}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <CardTitle className="text-xl">{intervention.title}</CardTitle>
                                {intervention.category === 'AI-Powered Learning' && (
                                  <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0">
                                    <Sparkles className="h-3 w-3 mr-1" />
                                    AI
                                  </Badge>
                                )}
                                {intervention.priority === 'high' && (
                                  <Badge className="bg-red-100 text-red-800 border-red-300">High Priority</Badge>
                                )}
                              </div>
                              <CardDescription className="text-base">
                                {intervention.description}
                              </CardDescription>
                            </div>
                            {(intervention as any).route && (
                              <Button
                                size="sm"
                                onClick={() => navigate((intervention as any).route)}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white ml-4"
                              >
                                <ExternalLink className="h-4 w-4 mr-1" />
                                Launch
                              </Button>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex items-center gap-4 flex-wrap">
                              <Badge className={getCategoryColor(intervention.category)} variant="outline">
                                {intervention.category === 'AI-Powered Learning' ? <><Sparkles className="h-3 w-3 mr-1 inline" />{intervention.category}</> : intervention.category}
                              </Badge>
                              <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="h-4 w-4" />
                                <span className="text-sm">Due: {new Date(intervention.dueDate).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4" />
                                <span className="text-sm">Assigned by: {intervention.assignedBy}</span>
                              </div>
                            </div>

                            {intervention.status !== 'completed' && (
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-slate-700">Progress</span>
                                  <span className="text-sm font-bold text-slate-900">{intervention.progress}%</span>
                                </div>
                                <Progress value={intervention.progress} className="h-3" />
                              </div>
                            )}

                            {intervention.status === 'completed' && (
                              <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                                <CheckCircle2 className="h-5 w-5" />
                                <span className="font-semibold">Completed</span>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones" className="space-y-4">
            {growthPlanData.milestones.map((milestone, idx) => (
              <Card key={milestone.id} className="border-2 hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 ${getStatusColor(milestone.status)} rounded-full flex items-center justify-center shadow-lg`}>
                        <span className="text-2xl font-bold text-white">{idx + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{milestone.title}</h3>
                      <div className="flex items-center gap-4 text-slate-600 mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">Target: {new Date(milestone.targetDate).toLocaleDateString()}</span>
                        </div>
                        <Badge variant="outline" className={milestone.status === 'completed' ? 'bg-green-100 border-green-300' : ''}>
                          {milestone.status === 'in-progress' ? 'In Progress' : milestone.status}
                        </Badge>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">Progress</span>
                          <span className="text-sm font-bold text-slate-900">{milestone.progress}%</span>
                        </div>
                        <Progress value={milestone.progress} className="h-3" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Meetings Tab */}
          <TabsContent value="meetings" className="space-y-4">
            {growthPlanData.upcomingMeetings.map((meeting) => (
              <Card key={meeting.id} className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-white hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Calendar className="h-10 w-10 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">{meeting.title}</h3>
                        <div className="flex items-center gap-4 text-slate-600">
                          <span className="text-base font-medium">{new Date(meeting.date).toLocaleDateString()}</span>
                          <span className="text-base">{meeting.time}</span>
                          <Badge variant="outline" className="bg-purple-100">{meeting.type}</Badge>
                        </div>
                      </div>
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      <Calendar className="h-4 w-4 mr-2" />
                      Add to Calendar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="border-2 border-dashed border-slate-300">
              <CardContent className="pt-6 text-center">
                <p className="text-slate-600 mb-4">Need to schedule a meeting with your advisor?</p>
                <Button variant="outline" size="lg">
                  <Calendar className="h-5 w-5 mr-2" />
                  Schedule New Meeting
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Back Button */}
        <Card className="mt-8 border-2 border-slate-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Questions about your growth plan?</h3>
                <p className="text-slate-600">Contact your formation advisor for guidance.</p>
              </div>
              <Button onClick={() => navigate('/student-dashboard')} size="lg">
                <Home className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
