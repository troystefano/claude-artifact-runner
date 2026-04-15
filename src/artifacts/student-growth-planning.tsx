import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Home,
  Calendar,
  Clock,
  Target,
  BookOpen,
  Users,
  AlertCircle,
  Lightbulb,
  Plus,
  X,
  Check,
  TrendingUp,
  Filter,
  List,
  CalendarDays,
  Save,
  Send,
  Sparkles,
  ExternalLink
} from 'lucide-react';

// Mock intervention catalog
const interventionCatalog = [
  {
    id: 'int_001',
    type: 'required',
    title: 'Christology Deep-Dive Reading',
    category: 'Theological Development',
    duration: 4,
    hoursPerWeek: 3.5,
    totalHours: 14,
    description: 'Read chapters 5-8 of "The Person of Christ" by Donald Macleod. Focus on the Chalcedonian definition and its implications.',
    addresses: ['Christological Foundations (62%)', 'Theological Articulation (Low)'],
    assignedBy: 'Fr. Michael Torres',
    materials: '"The Person of Christ" by Donald Macleod',
    format: 'Reading'
  },
  {
    id: 'int_002',
    type: 'required',
    title: 'Moral Theology Review Session',
    category: 'Theological Development',
    duration: 1,
    hoursPerWeek: 1.5,
    totalHours: 1.5,
    description: 'Group session covering foundations of moral theology, particularly areas identified in assessment results.',
    addresses: ['Moral Foundations (71%)', 'Ethical Reasoning'],
    assignedBy: 'Dr. Troy Stefano',
    materials: 'Handouts provided',
    format: 'Group Session'
  },
  {
    id: 'int_003',
    type: 'recommended',
    title: 'Patristic Christology Seminar',
    category: 'Theological Development',
    duration: 2,
    hoursPerWeek: 2,
    totalHours: 4,
    description: 'Group session exploring Nicaea and Chalcedon with focus on Antiochene and Alexandrian Fathers.',
    addresses: ['Historical Context (58%)', 'Ecumenical Councils'],
    assignedBy: 'Dr. Troy Stefano',
    materials: 'Council documents and patristic texts',
    format: 'Group Session'
  },
  {
    id: 'int_004',
    type: 'recommended',
    title: 'Pastoral Communication Practice',
    category: 'Pastoral Formation',
    duration: 4,
    hoursPerWeek: 2,
    totalHours: 8,
    description: 'Weekly sessions focusing on age-appropriate communication for youth catechesis.',
    addresses: ['Communication Skills', 'Audience Adaptation'],
    assignedBy: 'Fr. Michael Torres',
    materials: 'Practice scenarios and feedback forms',
    format: 'Practice Sessions'
  },
  {
    id: 'int_005',
    type: 'recommended',
    title: 'Scripture & Christology Integration',
    category: 'Theological Development',
    duration: 3,
    hoursPerWeek: 2.5,
    totalHours: 7.5,
    description: 'Explore how Old and New Testament Christological themes inform systematic theology.',
    addresses: ['Biblical Foundations', 'Scriptural Theology'],
    assignedBy: 'Fr. Michael Torres',
    materials: 'Selected biblical passages and commentaries',
    format: 'Reading + Reflection'
  },
  {
    id: 'int_006',
    type: 'optional',
    title: 'Incarnation Theology Reading',
    category: 'Theological Development',
    duration: 1,
    hoursPerWeek: 3,
    totalHours: 3,
    description: 'Deep dive into the mystery of the Incarnation, supplementary enrichment.',
    addresses: ['Incarnational Theology', 'Systematic Understanding'],
    assignedBy: 'Optional enrichment',
    materials: 'Selected readings',
    format: 'Reading'
  },
  {
    id: 'int_007',
    type: 'optional',
    title: 'Orthodox Christology Perspectives',
    category: 'Theological Development',
    duration: 1,
    hoursPerWeek: 2,
    totalHours: 2,
    description: 'Explore Eastern Orthodox approaches to Christology for ecumenical understanding.',
    addresses: ['Ecumenical Understanding', 'Comparative Theology'],
    assignedBy: 'Optional enrichment',
    materials: 'Video lectures and readings',
    format: 'Self-Paced'
  },
  {
    id: 'int_008',
    type: 'optional',
    title: 'Conciliar Documents Study',
    category: 'Theological Development',
    duration: 2,
    hoursPerWeek: 2,
    totalHours: 4,
    description: 'Study primary sources from Nicaea, Ephesus, and Chalcedon.',
    addresses: ['Primary Sources', 'Historical Theology'],
    assignedBy: 'Optional enrichment',
    materials: 'Council documents (Latin/Greek with translations)',
    format: 'Reading'
  },
  // ── AI-Native Learning Supports ──
  {
    id: 'int_ai_001',
    type: 'recommended',
    title: 'AI Conversational Review: Hypostatic Union',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 0.5,
    totalHours: 0.5,
    description: 'Socratic dialogue with an AI tutor that probes your understanding of the hypostatic union and coaches pastoral articulation through adaptive follow-up questions.',
    addresses: ['Pastoral Readiness (70%)', 'Communicative Clarity (65%)'],
    assignedBy: 'AI Learning System',
    materials: 'Interactive AI dialogue',
    format: 'AI Conversational',
    route: '/ai-conversational-review'
  },
  {
    id: 'int_ai_002',
    type: 'recommended',
    title: 'Adaptive Flashcards: Christology',
    category: 'AI-Powered Learning',
    duration: 2,
    hoursPerWeek: 1,
    totalHours: 2,
    description: 'Spaced repetition flashcard deck covering Chalcedonian Christology, heresies, councils, and pastoral articulation — adapts to your confidence level.',
    addresses: ['Christological Foundations (62%)', 'Historical Context (58%)'],
    assignedBy: 'AI Learning System',
    materials: 'AI-generated flashcard deck',
    format: 'AI Spaced Repetition',
    route: '/ai-flashcards'
  },
  {
    id: 'int_ai_003',
    type: 'recommended',
    title: 'Audio Briefing: Hypostatic Union Deep Dive',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 0.25,
    totalHours: 0.25,
    description: 'AI-generated audio review synthesizing Chalcedonian Christology with pastoral articulation coaching — listen during commute or prayer walk.',
    addresses: ['Doctrinal Precision (78%)', 'Pastoral Articulation (65%)'],
    assignedBy: 'AI Learning System',
    materials: 'AI-generated audio (8 min)',
    format: 'AI Audio Briefing',
    route: '/ai-audio-briefing'
  },
  {
    id: 'int_ai_004',
    type: 'recommended',
    title: 'Interactive Case Study: The Parking Lot Question',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 0.5,
    totalHours: 0.5,
    description: 'Branching pastoral scenario where a parishioner asks about the Incarnation. Navigate the conversation with real-time AI feedback on doctrinal precision and pastoral sensitivity.',
    addresses: ['Pastoral Readiness (70%)', 'Audience Adaptation'],
    assignedBy: 'AI Learning System',
    materials: 'Interactive branching scenario',
    format: 'AI Case Study',
    route: '/ai-case-study'
  },
  {
    id: 'int_ai_005',
    type: 'optional',
    title: 'Concept Map Explorer: Christological Doctrines',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 0.5,
    totalHours: 0.5,
    description: 'Interactive visual knowledge graph showing how doctrines, councils, heresies, and concepts interconnect — with assessment scores overlaid to highlight your gaps.',
    addresses: ['Historical Context (58%)', 'Doctrinal Integration'],
    assignedBy: 'AI Learning System',
    materials: 'Interactive concept map',
    format: 'AI Visual Explorer',
    route: '/ai-concept-map'
  },
  {
    id: 'int_ai_006',
    type: 'optional',
    title: 'Simulated Oral Exam: Christology Practice',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 0.5,
    totalHours: 0.5,
    description: 'Timed practice exam simulating the Cura Animarum format with AI evaluation against faculty-calibrated rubrics — builds exam confidence under realistic pressure.',
    addresses: ['All Christology Dimensions', 'Exam Readiness'],
    assignedBy: 'AI Learning System',
    materials: 'Timed AI-evaluated prompts',
    format: 'AI Oral Exam Sim',
    route: '/ai-oral-exam'
  },
  {
    id: 'int_ai_007',
    type: 'recommended',
    title: 'Voice Pastoral Encounter: Practice Teaching',
    category: 'AI-Powered Learning',
    duration: 1,
    hoursPerWeek: 1,
    totalHours: 1,
    description: 'Live voice conversation with AI-simulated audience members across 8 pastoral scenarios. Practice explaining theology to specific audiences — parish groups, campus ministry, RCIA — and receive formative assessment on doctrinal accuracy, pastoral sensitivity, and audience adaptation.',
    addresses: ['Pastoral Readiness (70%)', 'Communicative Clarity (65%)', 'Audience Adaptation'],
    assignedBy: 'AI Learning System',
    materials: 'Real-time voice AI with 8 scenario options',
    format: 'AI Voice Encounter',
    route: '/ai-pastoral-encounter'
  }
];

export default function StudentGrowthPlanning() {
  const navigate = useNavigate();
  const [selectedInterventions, setSelectedInterventions] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'required' | 'recommended' | 'optional' | 'ai-powered'>('all');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addToCart = (interventionId: string) => {
    if (!selectedInterventions.includes(interventionId)) {
      setSelectedInterventions([...selectedInterventions, interventionId]);
    }
  };

  const removeFromCart = (interventionId: string) => {
    setSelectedInterventions(selectedInterventions.filter(id => id !== interventionId));
  };

  const handleSubmitForApproval = () => {
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/student-growth-plan');
    }, 1500);
  };

  const filteredInterventions = filterType === 'all'
    ? interventionCatalog
    : filterType === 'ai-powered'
      ? interventionCatalog.filter(i => i.category === 'AI-Powered Learning')
      : interventionCatalog.filter(i => i.type === filterType);

  const selectedInterventionData = interventionCatalog.filter(i =>
    selectedInterventions.includes(i.id)
  );

  // Calculate workload
  const totalHours = selectedInterventionData.reduce((sum, i) => sum + i.totalHours, 0);
  const totalWeeks = Math.max(...selectedInterventionData.map(i => i.duration), 0);
  const avgWeeklyHours = totalWeeks > 0 ? totalHours / totalWeeks : 0;

  const requiredCount = selectedInterventionData.filter(i => i.type === 'required').length;
  const recommendedCount = selectedInterventionData.filter(i => i.type === 'recommended').length;
  const optionalCount = selectedInterventionData.filter(i => i.type === 'optional').length;

  // Calculate workload balance score
  const getWorkloadLevel = (hours: number) => {
    if (hours < 4) return { level: 'Light', color: 'text-green-600', bgColor: 'bg-green-100', progress: 30 };
    if (hours < 6) return { level: 'Moderate', color: 'text-blue-600', bgColor: 'bg-blue-100', progress: 60 };
    if (hours < 8) return { level: 'Heavy', color: 'text-amber-600', bgColor: 'bg-amber-100', progress: 85 };
    return { level: 'Overload', color: 'text-red-600', bgColor: 'bg-red-100', progress: 100 };
  };

  const workloadLevel = getWorkloadLevel(avgWeeklyHours);

  const getTypeIcon = (type: string) => {
    if (type === 'required') return '🔴';
    if (type === 'recommended') return '🟡';
    return '⚪';
  };

  const getTypeColor = (type: string, category?: string) => {
    if (category === 'AI-Powered Learning') return { bg: 'bg-gradient-to-br from-indigo-50 to-purple-50', border: 'border-indigo-300', text: 'text-indigo-700', badge: 'bg-gradient-to-r from-indigo-600 to-purple-600' };
    if (type === 'required') return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', badge: 'bg-red-600' };
    if (type === 'recommended') return { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-700', badge: 'bg-amber-600' };
    return { bg: 'bg-slate-50', border: 'border-slate-300', text: 'text-slate-700', badge: 'bg-slate-600' };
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
                <h1 className="text-4xl font-bold text-slate-900 mb-1">Growth Planning Session</h1>
                <p className="text-lg text-slate-600">Based on: Christology Assessment (October 2024)</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-2" onClick={() => navigate('/student-growth-plan')}>
                <Save className="h-5 w-5 mr-2" />
                Save Draft
              </Button>
              <Button
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                onClick={handleSubmitForApproval}
                disabled={isSubmitting || selectedInterventions.length === 0}
              >
                {isSubmitting ? (
                  <>
                    <Clock className="h-5 w-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Submit for Approval
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel: Intervention Catalog */}
          <div className="col-span-5 space-y-4">
            <Card className="border-2 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold flex items-center gap-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      Intervention Catalog
                    </CardTitle>
                    <CardDescription className="text-base mt-1">
                      Select activities to build your formation plan
                    </CardDescription>
                  </div>
                  <Filter className="h-5 w-5 text-slate-400" />
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <Button
                    variant={filterType === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('all')}
                    className="text-sm"
                  >
                    All ({interventionCatalog.length})
                  </Button>
                  <Button
                    variant={filterType === 'required' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('required')}
                    className="text-sm"
                  >
                    🔴 Required ({interventionCatalog.filter(i => i.type === 'required').length})
                  </Button>
                  <Button
                    variant={filterType === 'recommended' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('recommended')}
                    className="text-sm"
                  >
                    🟡 Recommended ({interventionCatalog.filter(i => i.type === 'recommended').length})
                  </Button>
                  <Button
                    variant={filterType === 'optional' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('optional')}
                    className="text-sm"
                  >
                    ⚪ Optional ({interventionCatalog.filter(i => i.type === 'optional' && i.category !== 'AI-Powered Learning').length})
                  </Button>
                  <Button
                    variant={filterType === 'ai-powered' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('ai-powered')}
                    className="text-sm bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 hover:from-indigo-100 hover:to-purple-100"
                  >
                    <Sparkles className="h-3 w-3 mr-1" />
                    AI-Powered ({interventionCatalog.filter(i => i.category === 'AI-Powered Learning').length})
                  </Button>
                </div>

                {/* Intervention Cards */}
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {filteredInterventions.map((intervention) => {
                    const isAI = intervention.category === 'AI-Powered Learning';
                    const typeColors = getTypeColor(intervention.type, intervention.category);
                    const isAdded = selectedInterventions.includes(intervention.id);

                    return (
                      <Card key={intervention.id} className={`border-2 ${typeColors.border} ${typeColors.bg} ${isAdded ? 'opacity-60' : ''}`}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <Badge className={`${typeColors.badge} text-white text-xs px-2 py-1`}>
                              {isAI ? <><Sparkles className="h-3 w-3 mr-1 inline" />AI-POWERED</> : <>{getTypeIcon(intervention.type)} {intervention.type.toUpperCase()}</>}
                            </Badge>
                            {isAdded && (
                              <Badge className="bg-green-600 text-white text-xs">
                                <Check className="h-3 w-3 mr-1" />
                                Added
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-lg font-bold mt-2">{intervention.title}</CardTitle>
                          <CardDescription className="text-sm mt-1">
                            <div className="flex items-center gap-3 text-slate-600">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {intervention.duration} weeks
                              </span>
                              <span>•</span>
                              <span>{intervention.hoursPerWeek} hrs/week</span>
                            </div>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-slate-700">{intervention.description}</p>

                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-slate-600">📊 Addresses:</p>
                            {intervention.addresses.map((area, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs mr-1">
                                {area}
                              </Badge>
                            ))}
                          </div>

                          <div className="pt-2 border-t">
                            <p className="text-xs text-slate-600">
                              <Users className="h-3 w-3 inline mr-1" />
                              {intervention.assignedBy}
                            </p>
                          </div>

                          <div className={`flex gap-2 ${isAI ? 'flex-col' : ''}`}>
                            {isAI && (intervention as any).route && (
                              <Button
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                                onClick={() => navigate((intervention as any).route)}
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Try Now
                              </Button>
                            )}
                            <Button
                              className="w-full"
                              variant={isAdded ? 'secondary' : isAI ? 'outline' : 'default'}
                              onClick={() => isAdded ? removeFromCart(intervention.id) : addToCart(intervention.id)}
                              disabled={isAdded && intervention.type === 'required'}
                            >
                              {isAdded ? (
                                <>
                                  <X className="h-4 w-4 mr-2" />
                                  Remove from Plan
                                </>
                              ) : (
                                <>
                                  <Plus className="h-4 w-4 mr-2" />
                                  Add to Plan
                                </>
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel: Planning Workspace */}
          <div className="col-span-7 space-y-6">
            {/* Plan Summary */}
            <Card className="border-2 border-purple-300 bg-gradient-to-br from-purple-50 via-white to-blue-50 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Your Formation Plan</h2>
                    <p className="text-lg text-slate-600 mt-1">
                      {selectedInterventions.length} interventions | {totalWeeks} weeks | {totalHours.toFixed(1)} total hours
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${workloadLevel.color}`}>{avgWeeklyHours.toFixed(1)} hrs/week</div>
                    <Badge className={`${workloadLevel.bgColor} ${workloadLevel.color} border-0 px-3 py-1`}>
                      {workloadLevel.level}
                    </Badge>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                    <div className="text-3xl font-bold text-red-600">{requiredCount}</div>
                    <p className="text-sm text-red-700 mt-1">Required</p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200">
                    <div className="text-3xl font-bold text-amber-600">{recommendedCount}</div>
                    <p className="text-sm text-amber-700 mt-1">Recommended</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
                    <div className="text-3xl font-bold text-slate-600">{optionalCount}</div>
                    <p className="text-sm text-slate-700 mt-1">Optional</p>
                  </div>
                </div>

                {/* Workload Bar */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Weekly Workload</span>
                    <span className="text-sm text-slate-600">{avgWeeklyHours.toFixed(1)} / 8 hrs</span>
                  </div>
                  <Progress value={workloadLevel.progress} className="h-3" />
                </div>
              </CardContent>
            </Card>

            {/* Planning Assistant */}
            <Card className="border-2 border-blue-300 bg-blue-50 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-blue-600" />
                  Planning Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedInterventions.length === 0 && (
                  <div className="flex items-start gap-3 p-4 bg-blue-100 rounded-lg border-2 border-blue-300">
                    <AlertCircle className="h-5 w-5 text-blue-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-blue-900">Getting Started</p>
                      <p className="text-sm text-blue-800 mt-1">
                        Begin by adding required interventions, then explore recommended options to build a balanced plan.
                      </p>
                    </div>
                  </div>
                )}

                {requiredCount < 2 && selectedInterventions.length > 0 && (
                  <div className="flex items-start gap-3 p-4 bg-red-100 rounded-lg border-2 border-red-300">
                    <AlertCircle className="h-5 w-5 text-red-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-900">Missing Required Interventions</p>
                      <p className="text-sm text-red-800 mt-1">
                        You must include all {interventionCatalog.filter(i => i.type === 'required').length} required interventions before submitting.
                      </p>
                    </div>
                  </div>
                )}

                {avgWeeklyHours > 7 && (
                  <div className="flex items-start gap-3 p-4 bg-amber-100 rounded-lg border-2 border-amber-300">
                    <AlertCircle className="h-5 w-5 text-amber-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900">Workload Concern</p>
                      <p className="text-sm text-amber-800 mt-1">
                        Your weekly commitment is high. Consider spreading interventions over more weeks or removing optional items.
                      </p>
                    </div>
                  </div>
                )}

                {requiredCount === 2 && avgWeeklyHours >= 4 && avgWeeklyHours <= 6 && (
                  <div className="flex items-start gap-3 p-4 bg-green-100 rounded-lg border-2 border-green-300">
                    <Check className="h-5 w-5 text-green-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900">Well-Balanced Plan</p>
                      <p className="text-sm text-green-800 mt-1">
                        Your plan looks excellent! You have all required interventions with a sustainable workload.
                      </p>
                    </div>
                  </div>
                )}

                {selectedInterventions.length > 0 && recommendedCount === 0 && (
                  <div className="flex items-start gap-3 p-4 bg-blue-100 rounded-lg border-2 border-blue-300">
                    <TrendingUp className="h-5 w-5 text-blue-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-blue-900">Opportunity for Growth</p>
                      <p className="text-sm text-blue-800 mt-1">
                        Consider adding recommended interventions to accelerate your formation. Your workload can accommodate {(6 - avgWeeklyHours).toFixed(1)} more hours per week.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Selected Interventions List */}
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-bold">Your Selected Interventions</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4 mr-2" />
                      List
                    </Button>
                    <Button
                      variant={viewMode === 'calendar' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('calendar')}
                    >
                      <CalendarDays className="h-4 w-4 mr-2" />
                      Calendar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {selectedInterventions.length === 0 ? (
                  <div className="text-center py-12">
                    <Target className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-lg font-medium text-slate-600">No interventions selected yet</p>
                    <p className="text-sm text-slate-500 mt-2">
                      Add interventions from the catalog to begin building your plan
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {viewMode === 'list' ? (
                      <>
                        {selectedInterventionData.map((intervention) => {
                          const isAI = intervention.category === 'AI-Powered Learning';
                          const typeColors = getTypeColor(intervention.type, intervention.category);
                          return (
                            <div key={intervention.id} className={`p-5 rounded-lg border-2 ${typeColors.border} ${typeColors.bg}`}>
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge className={`${typeColors.badge} text-white text-xs`}>
                                      {isAI ? <><Sparkles className="h-3 w-3 mr-1 inline" />AI-POWERED</> : <>{getTypeIcon(intervention.type)} {intervention.type.toUpperCase()}</>}
                                    </Badge>
                                    <Badge variant="outline" className="text-xs">
                                      {intervention.format}
                                    </Badge>
                                  </div>
                                  <h3 className="text-lg font-bold text-slate-900">{intervention.title}</h3>
                                  <p className="text-sm text-slate-600 mt-1">
                                    {intervention.duration} weeks • {intervention.hoursPerWeek} hrs/week • {intervention.totalHours} total hrs
                                  </p>
                                </div>
                                <div className="flex items-center gap-1">
                                  {isAI && (intervention as any).route && (
                                    <Button
                                      size="sm"
                                      onClick={() => navigate((intervention as any).route)}
                                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs"
                                    >
                                      <ExternalLink className="h-3 w-3 mr-1" />
                                      Launch
                                    </Button>
                                  )}
                                  {intervention.type !== 'required' && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeFromCart(intervention.id)}
                                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                              <Progress value={0} className="h-2" />
                            </div>
                          );
                        })}
                      </>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-6 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
                          <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                          <p className="text-center text-slate-600 font-medium">Calendar View</p>
                          <p className="text-center text-sm text-slate-500 mt-1">
                            Drag and drop scheduling coming soon. For now, interventions will be automatically scheduled.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
