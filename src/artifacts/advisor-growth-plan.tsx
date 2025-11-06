import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Home,
  Target,
  CheckCircle2,
  Circle,
  Calendar,
  FileText,
  Edit2,
  Plus,
  Save,
  Send
} from 'lucide-react';

const interventions = [
  {
    id: 1,
    title: 'Complete Christology deep-dive reading',
    description: 'Read selected chapters from Weinandy\'s "Jesus the Christ" focusing on Incarnation theology',
    dueDate: '2024-11-20',
    status: 'in-progress',
    priority: 'high',
    category: 'Theological Development'
  },
  {
    id: 2,
    title: 'Pastoral care workshop attendance',
    description: 'Attend workshop on crisis counseling with Fr. Rodriguez',
    dueDate: '2024-11-25',
    status: 'pending',
    priority: 'high',
    category: 'Pastoral Formation'
  },
  {
    id: 3,
    title: 'Practice theological articulation',
    description: 'Weekly 15-minute practice sessions with peer feedback',
    dueDate: '2024-12-01',
    status: 'in-progress',
    priority: 'medium',
    category: 'Communication Skills'
  },
  {
    id: 4,
    title: 'Review Ecclesiology assessment feedback',
    description: 'Meet with Dr. Chen to discuss areas for improvement',
    dueDate: '2024-11-15',
    status: 'completed',
    priority: 'medium',
    category: 'Academic Review'
  }
];

const milestones = [
  { id: 1, title: 'Complete Q1 theological assessments', target: 'Nov 2024', progress: 100, completed: true },
  { id: 2, title: 'Pastoral care competency demonstration', target: 'Dec 2024', progress: 60, completed: false },
  { id: 3, title: 'Public preaching evaluation', target: 'Jan 2025', progress: 30, completed: false },
  { id: 4, title: 'Formation review meeting', target: 'Feb 2025', progress: 0, completed: false }
];

export default function AdvisorGrowthPlan() {
  const navigate = useNavigate();
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [newNote, setNewNote] = useState('');

  const completedCount = interventions.filter(i => i.status === 'completed').length;
  const totalCount = interventions.length;
  const overallProgress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/advisor-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Growth Plan Management</h1>
                <p className="text-sm text-slate-600">Liam O'Brien - Year 4 Seminarian</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Plan
              </Button>
              <Button>
                <Send className="h-4 w-4 mr-2" />
                Share with Student
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="mb-8 bg-gradient-to-br from-white to-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Overall Plan Progress</h2>
                <p className="text-slate-600">
                  {completedCount} of {totalCount} interventions completed
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-green-600">{overallProgress}%</div>
                <Badge className="bg-green-100 text-green-800 mt-2">On Track</Badge>
              </div>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="interventions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="interventions">
              <Target className="h-4 w-4 mr-2" />
              Interventions
            </TabsTrigger>
            <TabsTrigger value="milestones">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Milestones
            </TabsTrigger>
            <TabsTrigger value="timeline">
              <Calendar className="h-4 w-4 mr-2" />
              Timeline
            </TabsTrigger>
            <TabsTrigger value="notes">
              <FileText className="h-4 w-4 mr-2" />
              Notes
            </TabsTrigger>
          </TabsList>

          {/* Interventions Tab */}
          <TabsContent value="interventions" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Active Interventions</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Intervention
              </Button>
            </div>

            {/* Group by category */}
            {['Theological Development', 'Pastoral Formation', 'Communication Skills', 'Academic Review'].map((category) => {
              const categoryInterventions = interventions.filter(i => i.category === category);
              if (categoryInterventions.length === 0) return null;

              return (
                <div key={category} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">{category}</h3>
                  {categoryInterventions.map((intervention) => (
                    <Card key={intervention.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <Checkbox
                            checked={intervention.status === 'completed'}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <h3 className={`font-semibold mb-1 ${intervention.status === 'completed' ? 'line-through text-slate-500' : ''}`}>
                                  {intervention.title}
                                </h3>
                                <p className="text-sm text-slate-600 mb-3">{intervention.description}</p>
                                <div className="flex items-center gap-3 text-sm">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600">
                                      Due: {new Date(intervention.dueDate).toLocaleDateString()}
                                    </span>
                                  </div>
                                  {intervention.priority === 'high' && (
                                    <Badge variant="destructive" className="bg-red-100 text-red-800">
                                      High Priority
                                    </Badge>
                                  )}
                                  {intervention.status === 'completed' ? (
                                    <Badge className="bg-green-100 text-green-800">
                                      <CheckCircle2 className="h-3 w-3 mr-1" />
                                      Completed
                                    </Badge>
                                  ) : intervention.status === 'in-progress' ? (
                                    <Badge className="bg-blue-100 text-blue-800">
                                      In Progress
                                    </Badge>
                                  ) : (
                                    <Badge variant="outline">Pending</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2 pt-3">
                              <Button size="sm" variant="outline">
                                Edit
                              </Button>
                              {intervention.status !== 'completed' && (
                                <Button size="sm" variant="outline">
                                  Mark Complete
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                Add Note
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              );
            })}
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Formation Milestones</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Milestone
              </Button>
            </div>

            {milestones.map((milestone) => (
              <Card key={milestone.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    {milestone.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-600 mt-1" />
                    ) : (
                      <Circle className="h-6 w-6 text-slate-400 mt-1" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className={`font-semibold mb-1 ${milestone.completed ? 'text-green-700' : ''}`}>
                            {milestone.title}
                          </h3>
                          <p className="text-sm text-slate-600">Target: {milestone.target}</p>
                        </div>
                        {milestone.completed ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Achieved
                          </Badge>
                        ) : (
                          <Badge variant="outline">In Progress</Badge>
                        )}
                      </div>
                      {!milestone.completed && (
                        <>
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-slate-600">Progress</span>
                              <span className="text-sm font-semibold">{milestone.progress}%</span>
                            </div>
                            <Progress value={milestone.progress} className="h-2" />
                          </div>
                          <Button size="sm" variant="outline">
                            Update Progress
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Formation Timeline</CardTitle>
                <CardDescription>
                  Chronological view of interventions and milestones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 flex items-center justify-center bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                  <div className="text-center">
                    <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600">Interactive timeline would appear here</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Showing interventions and milestones in chronological order
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Advisor Notes</h2>
              {!showNoteEditor && (
                <Button onClick={() => setShowNoteEditor(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Note
                </Button>
              )}
            </div>

            {showNoteEditor && (
              <Card className="border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg">New Note</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Enter your note here..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <Button>
                      <Save className="h-4 w-4 mr-2" />
                      Save Note
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowNoteEditor(false);
                        setNewNote('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="pb-4 border-b">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Nov 5, 2024</span>
                      <Badge variant="secondary">Meeting</Badge>
                    </div>
                    <p className="text-sm text-slate-700">
                      Met with Liam to discuss his Christology assessment performance. He showed strong engagement
                      and is motivated to improve his pastoral sensitivity scores. Agreed on weekly practice sessions.
                    </p>
                  </div>

                  <div className="pb-4 border-b">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Oct 28, 2024</span>
                      <Badge variant="secondary">Assessment Review</Badge>
                    </div>
                    <p className="text-sm text-slate-700">
                      Reviewed Ecclesiology assessment results. Liam demonstrated excellent theological understanding
                      (87% overall). Continue to encourage integration of pastoral awareness in responses.
                    </p>
                  </div>

                  <div className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Oct 15, 2024</span>
                      <Badge variant="secondary">Plan Update</Badge>
                    </div>
                    <p className="text-sm text-slate-700">
                      Updated growth plan to include additional communication skills development based on recent
                      feedback. Added weekly practice sessions with peer feedback component.
                    </p>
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
