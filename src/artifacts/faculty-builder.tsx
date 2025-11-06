import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Home,
  Plus,
  Video,
  FileText,
  Settings,
  Save,
  Eye,
  Trash2,
  Upload
} from 'lucide-react';

type QuestionType = 'objective' | 'video';

const mockQuestions = [
  {
    id: 1,
    type: 'objective' as QuestionType,
    question: 'Which council defined the Chalcedonian formula?',
    options: ['Council of Nicaea', 'Council of Chalcedon', 'Council of Ephesus', 'Council of Constantinople'],
    correctAnswer: 1
  },
  {
    id: 2,
    type: 'video' as QuestionType,
    question: 'Explain the theological significance of the Incarnation to a parishioner',
    timeLimit: 180,
    audience: 'Parish Ministry Context'
  }
];

export default function FacultyBuilder() {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState('context');
  const [questions, setQuestions] = useState(mockQuestions);
  const [assessmentTitle, setAssessmentTitle] = useState('Christology - Incarnation & Redemption');
  const [cohort, setCohort] = useState('year-4');
  const [dueDate, setDueDate] = useState('2024-11-15');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/faculty-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Assessment Builder</h1>
                <p className="text-sm text-slate-600">Create new assessment</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button>
                Publish Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Indicator */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 ${currentTab === 'context' ? 'text-purple-600' : 'text-green-600'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentTab === 'context' ? 'bg-purple-100' : 'bg-green-100'}`}>
                  1
                </div>
                <span className="text-sm font-medium">Context</span>
              </div>
              <div className="flex-1 h-px bg-slate-200" />
              <div className={`flex items-center gap-2 ${currentTab === 'questions' ? 'text-purple-600' : currentTab === 'rubric' ? 'text-green-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentTab === 'questions' ? 'bg-purple-100' : currentTab === 'rubric' ? 'bg-green-100' : 'bg-slate-100'}`}>
                  2
                </div>
                <span className="text-sm font-medium">Questions</span>
              </div>
              <div className="flex-1 h-px bg-slate-200" />
              <div className={`flex items-center gap-2 ${currentTab === 'rubric' ? 'text-purple-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentTab === 'rubric' ? 'bg-purple-100' : 'bg-slate-100'}`}>
                  3
                </div>
                <span className="text-sm font-medium">Rubric</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
          <TabsList className="hidden">
            <TabsTrigger value="context">Context</TabsTrigger>
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="rubric">Rubric</TabsTrigger>
          </TabsList>

          {/* Context Tab */}
          <TabsContent value="context" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assessment Details</CardTitle>
                <CardDescription>Define the basic information for this assessment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Assessment Title</Label>
                  <Input
                    id="title"
                    value={assessmentTitle}
                    onChange={(e) => setAssessmentTitle(e.target.value)}
                    placeholder="e.g., Christology - Incarnation & Redemption"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="cohort">Target Cohort</Label>
                    <Select value={cohort} onValueChange={setCohort}>
                      <SelectTrigger id="cohort">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="year-1">Year 1 Seminarians</SelectItem>
                        <SelectItem value="year-2">Year 2 Seminarians</SelectItem>
                        <SelectItem value="year-3">Year 3 Seminarians</SelectItem>
                        <SelectItem value="year-4">Year 4 Seminarians</SelectItem>
                        <SelectItem value="deacons">Deacon Formation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide context and instructions for students..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Theological Standards</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Christology</Badge>
                    <Badge>Systematic Theology</Badge>
                    <Badge>Pastoral Application</Badge>
                    <Button variant="outline" size="sm">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Standard
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setCurrentTab('questions')}>
                Continue to Questions
              </Button>
            </div>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Assessment Questions</h2>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Import from Bank
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Question
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {questions.map((q, idx) => (
                <Card key={q.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-slate-500">Q{idx + 1}</span>
                        {q.type === 'objective' ? (
                          <Badge variant="secondary">
                            <FileText className="h-3 w-3 mr-1" />
                            Objective
                          </Badge>
                        ) : (
                          <Badge className="bg-purple-100 text-purple-800">
                            <Video className="h-3 w-3 mr-1" />
                            Video Response
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium mb-3">{q.question}</p>
                    {q.type === 'objective' && 'options' in q && (
                      <div className="space-y-2">
                        {q.options.map((option, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                            <span className="text-sm font-mono text-slate-500">{String.fromCharCode(65 + i)}.</span>
                            <span className="text-sm">{option}</span>
                            {i === q.correctAnswer && (
                              <Badge className="ml-auto bg-green-100 text-green-800 text-xs">
                                Correct
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {q.type === 'video' && 'timeLimit' in q && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span>Time limit: {Math.floor(q.timeLimit / 60)}:{(q.timeLimit % 60).toString().padStart(2, '0')}</span>
                          <span>•</span>
                          <span>Audience: {q.audience}</span>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
                          <p className="text-sm text-slate-600 text-center">
                            Faculty prompt video would be recorded here
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentTab('context')}>
                Back
              </Button>
              <Button onClick={() => setCurrentTab('rubric')}>
                Continue to Rubric
              </Button>
            </div>
          </TabsContent>

          {/* Rubric Tab */}
          <TabsContent value="rubric" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Evaluation Rubric</CardTitle>
                    <CardDescription>Configure AI evaluation criteria or select existing rubric</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => navigate('/faculty-workbench')}>
                    <Settings className="h-4 w-4 mr-2" />
                    Open AI Workbench
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Select Rubric Template</Label>
                  <Select defaultValue="custom">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="custom">Christology Standard Rubric</SelectItem>
                      <SelectItem value="pastoral">Pastoral Response Template</SelectItem>
                      <SelectItem value="systematic">Systematic Theology Template</SelectItem>
                      <SelectItem value="new">Create New Rubric</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-6 bg-slate-50 rounded-lg border">
                  <h3 className="font-semibold mb-4">Selected Rubric Criteria</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Theological Accuracy', weight: 35 },
                      { name: 'Pastoral Sensitivity', weight: 30 },
                      { name: 'Communication Clarity', weight: 20 },
                      { name: 'Scriptural Integration', weight: 15 }
                    ].map((criterion) => (
                      <div key={criterion.name} className="flex items-center justify-between p-3 bg-white rounded border">
                        <span className="font-medium">{criterion.name}</span>
                        <Badge variant="secondary">{criterion.weight}%</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Evaluation Settings</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                      <span className="text-sm">Enable linguistic triage for ESL students</span>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                      <span className="text-sm">Require faculty review before releasing results</span>
                      <input type="checkbox" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                      <span className="text-sm">Generate growth plan suggestions</span>
                      <input type="checkbox" defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentTab('questions')}>
                Back
              </Button>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
                <Button onClick={() => navigate('/faculty-dashboard')}>
                  Publish Assessment
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
