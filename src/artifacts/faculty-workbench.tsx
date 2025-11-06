import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Home,
  Plus,
  Trash2,
  Wand2,
  Save,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

type Criterion = {
  id: number;
  name: string;
  weight: number;
  description: string;
};

const mockCriteria: Criterion[] = [
  {
    id: 1,
    name: 'Theological Accuracy',
    weight: 35,
    description: 'Demonstrates sound understanding of Church teaching and theological concepts'
  },
  {
    id: 2,
    name: 'Pastoral Sensitivity',
    weight: 30,
    description: 'Shows appropriate pastoral awareness and empathy in response'
  },
  {
    id: 3,
    name: 'Communication Clarity',
    weight: 20,
    description: 'Expresses ideas clearly and coherently'
  },
  {
    id: 4,
    name: 'Scriptural Integration',
    weight: 15,
    description: 'Appropriate use of Scripture to support theological points'
  }
];

const sampleResponses = [
  { id: 1, student: 'Sample A', text: 'Christ\'s suffering demonstrates...', aiScore: 85, manualScore: null },
  { id: 2, student: 'Sample B', text: 'The Incarnation means that...', aiScore: 78, manualScore: 80 },
  { id: 3, student: 'Sample C', text: 'In addressing suffering...', aiScore: 92, manualScore: 90 }
];

export default function FacultyWorkbench() {
  const navigate = useNavigate();
  const [criteria, setCriteria] = useState<Criterion[]>(mockCriteria);
  const [feedbackTone, setFeedbackTone] = useState([50]);
  const [strictness, setStrictness] = useState([60]);
  const [agreement, setAgreement] = useState(94);

  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const isWeightValid = totalWeight === 100;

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
                <h1 className="text-2xl font-bold text-slate-900">AI Workbench</h1>
                <p className="text-sm text-slate-600">Configure rubrics and calibrate AI evaluation</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className={isWeightValid ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}>
                {isWeightValid ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Weights Valid
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Total: {totalWeight}%
                  </>
                )}
              </Badge>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="rubric" className="space-y-6">
          <TabsList>
            <TabsTrigger value="rubric">Rubric Builder</TabsTrigger>
            <TabsTrigger value="calibration">Calibration & Samples</TabsTrigger>
            <TabsTrigger value="settings">Evaluation Settings</TabsTrigger>
          </TabsList>

          {/* Rubric Builder Tab */}
          <TabsContent value="rubric" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assessment Criteria</CardTitle>
                <CardDescription>
                  Define and weight the criteria for AI evaluation. Total weight must equal 100%.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {criteria.map((criterion, idx) => (
                  <div key={criterion.id} className="p-4 border rounded-lg bg-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <Input
                            value={criterion.name}
                            onChange={(e) => {
                              const newCriteria = [...criteria];
                              newCriteria[idx].name = e.target.value;
                              setCriteria(newCriteria);
                            }}
                            className="font-semibold"
                            placeholder="Criterion name"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => setCriteria(criteria.filter((_, i) => i !== idx))}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <Textarea
                          value={criterion.description}
                          onChange={(e) => {
                            const newCriteria = [...criteria];
                            newCriteria[idx].description = e.target.value;
                            setCriteria(newCriteria);
                          }}
                          placeholder="Description and expectations for this criterion"
                          rows={2}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Weight</Label>
                        <span className="text-2xl font-bold text-purple-600">{criterion.weight}%</span>
                      </div>
                      <Slider
                        value={[criterion.weight]}
                        onValueChange={(value) => {
                          const newCriteria = [...criteria];
                          newCriteria[idx].weight = value[0];
                          setCriteria(newCriteria);
                        }}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <Button variant="outline" size="sm">
                        <Wand2 className="h-4 w-4 mr-2" />
                        AI Enhance Description
                      </Button>
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setCriteria([
                      ...criteria,
                      {
                        id: Math.max(...criteria.map(c => c.id)) + 1,
                        name: 'New Criterion',
                        weight: 0,
                        description: ''
                      }
                    ]);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Criterion
                </Button>

                <div className="p-4 bg-slate-50 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Total Weight:</span>
                    <span className={`text-2xl font-bold ${isWeightValid ? 'text-green-600' : 'text-red-600'}`}>
                      {totalWeight}%
                    </span>
                  </div>
                  {!isWeightValid && (
                    <p className="text-sm text-amber-700">
                      ⚠️ Adjust weights to total exactly 100% before saving
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calibration Tab */}
          <TabsContent value="calibration" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Calibration Status</CardTitle>
                  <CardDescription>AI agreement with your manual evaluations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-green-600 mb-2">{agreement}%</div>
                      <p className="text-sm text-slate-600">Agreement Rate</p>
                    </div>
                    <Separator />
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Samples evaluated:</span>
                        <span className="font-medium">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Mean score difference:</span>
                        <span className="font-medium">±2.3 points</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Last calibration:</span>
                        <span className="font-medium">2 days ago</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4">
                      Run New Calibration
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sample Manager</CardTitle>
                  <CardDescription>Upload sample responses for calibration</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="h-32 border-2 border-dashed rounded-lg flex items-center justify-center bg-slate-50">
                      <div className="text-center">
                        <Plus className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">Click to upload sample</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Import from Past Assessments
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Sample Responses</CardTitle>
                <CardDescription>Compare AI scores with your manual evaluations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleResponses.map((sample) => (
                    <div key={sample.id} className="p-4 border rounded-lg bg-white">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{sample.student}</h4>
                            {sample.manualScore && (
                              <Badge variant="secondary" className="text-xs">
                                Calibrated
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 italic">"{sample.text}..."</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <p className="text-xs text-slate-600 mb-1">AI Score</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-slate-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${sample.aiScore}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold">{sample.aiScore}%</span>
                          </div>
                        </div>
                        {sample.manualScore ? (
                          <div className="flex-1">
                            <p className="text-xs text-slate-600 mb-1">Your Score</p>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-slate-200 rounded-full h-2">
                                <div
                                  className="bg-purple-600 h-2 rounded-full"
                                  style={{ width: `${sample.manualScore}%` }}
                                />
                              </div>
                              <span className="text-sm font-bold">{sample.manualScore}%</span>
                            </div>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline">
                            Score Manually
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Evaluation Tone & Style</CardTitle>
                <CardDescription>Customize how AI generates feedback for students</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-3">
                  <Label>Feedback Tone</Label>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-600 w-24">Encouraging</span>
                    <Slider
                      value={feedbackTone}
                      onValueChange={setFeedbackTone}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm text-slate-600 w-24 text-right">Direct</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Current: {feedbackTone[0] < 40 ? 'Encouraging & supportive' : feedbackTone[0] < 70 ? 'Balanced' : 'Direct & concise'}
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label>Evaluation Strictness</Label>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-600 w-24">Lenient</span>
                    <Slider
                      value={strictness}
                      onValueChange={setStrictness}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm text-slate-600 w-24 text-right">Strict</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Current: {strictness[0] < 40 ? 'More lenient on minor errors' : strictness[0] < 70 ? 'Balanced approach' : 'Strict evaluation standards'}
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label>Audience Context</Label>
                  <p className="text-sm text-slate-600 mb-2">
                    AI will adjust feedback complexity based on student audience
                  </p>
                  <div className="space-y-2">
                    {['Year 1-2 Seminarians (Formation)', 'Year 3-4 Seminarians (Advanced)', 'Deacon Formation', 'Lay Ministry Training'].map((audience) => (
                      <div key={audience} className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border">
                        <input type="checkbox" defaultChecked={audience.includes('Year')} />
                        <span className="text-sm">{audience}</span>
                      </div>
                    ))}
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
