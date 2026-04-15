import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import {
  Home,
  Timer,
  Sparkles,
  Clock,
  Target,
  Play,
  Mic,
  MicOff,
  Send,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  RotateCcw,
  Award,
  Shield,
  TrendingUp,
  Gauge,
  Zap,
  FileText,
  Volume2
} from 'lucide-react';

type ExamPrompt = {
  id: number;
  question: string;
  speaker: string;
  context: string;
  audience: string;
  timeLimit: number; // seconds
  rubricDimensions: { name: string; weight: number }[];
  mvElements: {
    essential: string[];
    enriching: string[];
    exemplary: string[];
  };
};

type PromptResult = {
  promptId: number;
  response: string;
  timeUsed: number;
  evaluation: {
    overallScore: number;
    gateway: { passed: boolean; notes: string };
    dimensions: { name: string; score: number; feedback: string }[];
    elementsHit: { essential: number; enriching: number; exemplary: number };
    strengthHighlights: string[];
    growthAreas: string[];
    pastoralNote: string;
  };
};

const examConfig = {
  title: 'Christology Practice Oral Exam',
  description: 'Simulates the format and pressure of the Cura Animarum oral examination. Respond to each prompt within the time limit, as you would in a real pastoral or academic setting.',
  mode: 'Practice — AI Evaluator',
  totalPrompts: 3,
  difficulty: 'Configuration I',
  linkedAssessment: 'Christology Assessment (Oct 2024)',
  prepTip: 'Speak (or type) as if you are actually in the room. Address the audience described in each prompt. Precision and pastoral sensitivity both matter.'
};

const prompts: ExamPrompt[] = [
  {
    id: 1,
    question: 'A parishioner approaches you after Mass and says: "Father, my teenager told me Jesus was just a really good man who was \'adopted\' by God at his baptism. His religion teacher said something about adoptionism. Is there any truth to that?" How do you respond?',
    speaker: 'Dr. Sarah Chen',
    context: 'Systematic Theology Comprehensive',
    audience: 'Examining Board (Faculty)',
    timeLimit: 120,
    rubricDimensions: [
      { name: 'Doctrinal Precision', weight: 35 },
      { name: 'Communicative Clarity', weight: 30 },
      { name: 'Pastoral Readiness', weight: 35 }
    ],
    mvElements: {
      essential: [
        'Jesus is not an adopted son — he is the eternal, natural Son of God',
        'The Incarnation: the divine Son took on human nature, not a human person elevated to divinity',
        'Adoptionism was condemned as heretical'
      ],
      enriching: [
        'Connection to the baptism of Jesus (Matthew 3:17) — "This is my beloved Son" is revelation, not adoption',
        'Historical context of adoptionism (2nd-3rd century; Paul of Samosata)',
        'Distinction between Jesus\'s natural sonship and our adopted sonship (Romans 8:15)'
      ],
      exemplary: [
        'Practical guidance for the parent on how to discuss with the teenager',
        'Charitable interpretation of the religion teacher\'s intent',
        'Connection to the parishioner\'s own faith experience'
      ]
    }
  },
  {
    id: 2,
    question: 'Explain the significance of the Council of Chalcedon\'s Christological formula. Why were the four negative adverbs necessary, and what practical difference does this teaching make for the faith of ordinary Catholics?',
    speaker: 'Fr. Michael Torres',
    context: 'Formation Assessment',
    audience: 'Formation Advisor',
    timeLimit: 150,
    rubricDimensions: [
      { name: 'Doctrinal Precision', weight: 40 },
      { name: 'Historical Understanding', weight: 25 },
      { name: 'Pastoral Application', weight: 35 }
    ],
    mvElements: {
      essential: [
        'Chalcedon: one Person, two natures — divine and human',
        'Four adverbs: without confusion, change, division, separation',
        'Each adverb corrects a specific Christological error'
      ],
      enriching: [
        'The Alexandrian-Antiochene synthesis',
        'Specific heresies corrected (Eutychianism, Nestorianism)',
        'How Chalcedon built on Nicaea and Ephesus'
      ],
      exemplary: [
        'Concrete pastoral examples of why this matters for ordinary faith',
        'How these errors still surface in everyday religious language',
        'Connection to soteriology — why correct Christology matters for salvation'
      ]
    }
  },
  {
    id: 3,
    question: 'An RCIA candidate asks: "If Jesus is God, and God knows everything, why does Mark\'s Gospel say Jesus \'grew in wisdom\'? Was he faking?" Respond to the candidate directly.',
    speaker: 'Dr. Sarah Chen',
    context: 'Pastoral Communication Assessment',
    audience: 'RCIA Candidate (layperson)',
    timeLimit: 90,
    rubricDimensions: [
      { name: 'Doctrinal Precision', weight: 30 },
      { name: 'Communicative Clarity', weight: 35 },
      { name: 'Pastoral Readiness', weight: 35 }
    ],
    mvElements: {
      essential: [
        'Jesus genuinely grew in human knowledge — not pretending',
        'Two natures: divine omniscience and genuine human learning coexist',
        'The Incarnation means God really entered human experience'
      ],
      enriching: [
        'Reference to Luke 2:52 (grew in wisdom and stature)',
        'Distinction between nature-level properties and personal identity',
        'Anti-Apollinarian point: Jesus had a real human mind'
      ],
      exemplary: [
        'Connecting to why this makes Jesus\'s love more real, not less',
        'Analogy or image that makes two-natures teaching accessible',
        'Inviting the candidate into deeper wonder rather than closing the question'
      ]
    }
  }
];

// Pre-scripted AI evaluations for demo purposes
const demoEvaluations: Record<number, PromptResult['evaluation']> = {
  1: {
    overallScore: 82,
    gateway: { passed: true, notes: 'No doctrinal errors detected. Orthodoxy maintained throughout.' },
    dimensions: [
      { name: 'Doctrinal Precision', score: 85, feedback: 'Correctly identified adoptionism as heretical and distinguished between natural and adopted sonship. Could have been more precise about the Incarnation mechanism.' },
      { name: 'Communicative Clarity', score: 78, feedback: 'Good use of accessible language. The transition from the teenager\'s claim to the theological response was clear. Could tighten the opening.' },
      { name: 'Pastoral Readiness', score: 83, feedback: 'Addressed the parent\'s concern directly and with empathy. Good instinct to frame the religion teacher charitably. Strong pastoral landing.' }
    ],
    elementsHit: { essential: 3, enriching: 2, exemplary: 1 },
    strengthHighlights: [
      'Clear distinction between Jesus as eternal Son vs. adopted',
      'Charitable interpretation of the religion teacher',
      'Practical guidance for the parent-teenager conversation'
    ],
    growthAreas: [
      'Could connect more explicitly to the Incarnation (Logos taking on flesh)',
      'Historical context of adoptionism would strengthen the theological foundation',
      'Consider addressing the baptismal scene specifically since it\'s the scriptural basis for adoptionist claims'
    ],
    pastoralNote: 'Your instinct to address both the doctrinal question and the parent\'s practical concern (how to talk to the teenager) demonstrates growing pastoral maturity. This dual-track response — theology + accompaniment — is exactly what parish ministry requires.'
  },
  2: {
    overallScore: 76,
    gateway: { passed: true, notes: 'Orthodoxy maintained. No doctrinal errors.' },
    dimensions: [
      { name: 'Doctrinal Precision', score: 81, feedback: 'Solid articulation of the four adverbs and their function. The one-Person-two-natures formula was clearly stated.' },
      { name: 'Historical Understanding', score: 72, feedback: 'Mentioned the heresies but could have been more specific about Ephesus-to-Chalcedon development. The Alexandrian-Antiochene synthesis deserves more attention.' },
      { name: 'Pastoral Application', score: 74, feedback: 'The connection to ordinary faith was present but underdeveloped. Concrete examples of how these errors surface in parish life would strengthen this significantly.' }
    ],
    elementsHit: { essential: 3, enriching: 1, exemplary: 0 },
    strengthHighlights: [
      'Clear presentation of the four-adverb structure',
      'Good framing of each adverb as correcting a specific error',
      'Confident delivery within time constraints'
    ],
    growthAreas: [
      'Develop the "so what" — why should an ordinary Catholic care about Chalcedon?',
      'Add concrete examples: "When someone says X, that\'s the error Chalcedon corrects"',
      'The Alexandrian-Antiochene synthesis is the genius of Chalcedon — make it a feature, not a footnote'
    ],
    pastoralNote: 'Your doctrinal precision is strong and growing. The primary development area is the pastoral bridge — taking what you know and showing why it matters for someone sitting in a pew. This is the shift from seminary to ministry.'
  },
  3: {
    overallScore: 88,
    gateway: { passed: true, notes: 'Orthodoxy maintained. Excellent pastoral tone.' },
    dimensions: [
      { name: 'Doctrinal Precision', score: 84, feedback: 'Correctly affirmed genuine human growth in Christ without compromising divine omniscience. Two-natures framework clearly applied.' },
      { name: 'Communicative Clarity', score: 90, feedback: 'Outstanding register shift — language perfectly calibrated for an RCIA candidate. No jargon. Clear structure.' },
      { name: 'Pastoral Readiness', score: 91, feedback: 'Excellent. Addressed the "faking" concern with warmth and depth. Connected the doctrine to the candidate\'s own faith journey. Ended with invitation rather than conclusion.' }
    ],
    elementsHit: { essential: 3, enriching: 2, exemplary: 2 },
    strengthHighlights: [
      'Perfect register for an RCIA audience — accessible, warm, inviting',
      'The emphasis on "this makes Jesus\'s love more real, not less" is a powerful pastoral move',
      'Ended with wonder rather than closure — exactly right for someone new to the faith'
    ],
    growthAreas: [
      'Could reference the anti-Apollinarian tradition more explicitly for formation depth',
      'The analogy used was good — continue developing a repertoire of pastoral images'
    ],
    pastoralNote: 'This response shows significant growth in pastoral communication compared to your initial assessment. You naturally shifted to the RCIA candidate\'s register and connected doctrine to lived faith. This is the pastoral voice that your formation is developing — and it\'s clearly emerging.'
  }
};

type Phase = 'intro' | 'prep' | 'responding' | 'evaluation' | 'summary';

export default function AIOralExam() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentPromptIdx, setCurrentPromptIdx] = useState(0);
  const [response, setResponse] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [results, setResults] = useState<PromptResult[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [currentEval, setCurrentEval] = useState<PromptResult['evaluation'] | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentPrompt = prompts[currentPromptIdx];

  useEffect(() => {
    if (isTimerRunning && timeRemaining > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isTimerRunning, timeRemaining]);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startPrompt = () => {
    setTimeRemaining(currentPrompt.timeLimit);
    setIsTimerRunning(true);
    setResponse('');
    setPhase('responding');
  };

  const submitResponse = () => {
    setIsTimerRunning(false);
    setIsEvaluating(true);
    setPhase('evaluation');

    const timeUsed = currentPrompt.timeLimit - timeRemaining;

    // Simulate evaluation delay
    setTimeout(() => {
      const evaluation = demoEvaluations[currentPrompt.id];
      const result: PromptResult = {
        promptId: currentPrompt.id,
        response,
        timeUsed,
        evaluation
      };
      setResults(prev => [...prev, result]);
      setCurrentEval(evaluation);
      setIsEvaluating(false);
    }, 2500);
  };

  const nextPrompt = () => {
    if (currentPromptIdx + 1 < prompts.length) {
      setCurrentPromptIdx(prev => prev + 1);
      setPhase('prep');
      setCurrentEval(null);
      setResponse('');
    } else {
      setPhase('summary');
    }
  };

  const timerPercent = currentPrompt ? (timeRemaining / currentPrompt.timeLimit) * 100 : 100;
  const timerColor = timerPercent > 50 ? 'text-emerald-600' : timerPercent > 20 ? 'text-amber-600' : 'text-red-600';

  // Summary calculations
  const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + r.evaluation.overallScore, 0) / results.length) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-growth-plan')}>
                <Home className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Mic className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Simulated Oral Exam</h1>
                  <p className="text-sm text-slate-600">Christology — Practice Mode</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {phase === 'responding' && (
                <Badge className={`text-lg px-4 py-2 font-mono ${
                  timerPercent > 50 ? 'bg-emerald-100 text-emerald-800' :
                  timerPercent > 20 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800 animate-pulse'
                }`}>
                  <Timer className="h-4 w-4 mr-2" />
                  {formatTimer(timeRemaining)}
                </Badge>
              )}
              <Badge className="bg-amber-100 text-amber-800 border-amber-300 px-3 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Evaluated
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* INTRO */}
        {phase === 'intro' && (
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 shadow-xl">
              <CardContent className="pt-10 pb-10">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Gauge className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">{examConfig.title}</h2>
                  <p className="text-slate-600">{examConfig.mode}</p>
                </div>

                <div className="bg-white rounded-xl p-6 mb-6 border">
                  <p className="text-slate-700 leading-relaxed mb-4">{examConfig.description}</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-2xl font-bold text-amber-600">{examConfig.totalPrompts}</div>
                      <p className="text-xs text-amber-700">Prompts</p>
                    </div>
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-2xl font-bold text-amber-600">{prompts.reduce((s, p) => s + p.timeLimit, 0) / 60} min</div>
                      <p className="text-xs text-amber-700">Total Time</p>
                    </div>
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-2xl font-bold text-amber-600">3</div>
                      <p className="text-xs text-amber-700">Dimensions</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    <Zap className="h-4 w-4 inline mr-1" />
                    <strong>Prep Tip:</strong> {examConfig.prepTip}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 mb-8">
                  <p className="text-sm font-semibold text-slate-700 mb-3">Exam Prompts Preview</p>
                  {prompts.map((p, idx) => (
                    <div key={p.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                      <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-sm font-bold text-amber-700">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-700">{p.context}</p>
                        <p className="text-xs text-slate-500">Audience: {p.audience} • {p.timeLimit}s limit</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <Button
                    size="lg"
                    onClick={() => setPhase('prep')}
                    className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-lg px-10 py-6 h-auto shadow-lg"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Begin Practice Exam
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* PREP */}
        {phase === 'prep' && (
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-sm">
                    Prompt {currentPromptIdx + 1} of {prompts.length}
                  </Badge>
                  <Badge className="bg-amber-100 text-amber-800">
                    <Clock className="h-3 w-3 mr-1" />
                    {currentPrompt.timeLimit}s time limit
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Examiner</p>
                  <p className="text-sm text-slate-700">{currentPrompt.speaker} — {currentPrompt.context}</p>
                </div>

                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 mb-6">
                  <p className="text-lg text-slate-800 leading-relaxed">{currentPrompt.question}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Audience</p>
                    <p className="text-sm text-slate-700">{currentPrompt.audience}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Evaluation Dimensions</p>
                    {currentPrompt.rubricDimensions.map((d, i) => (
                      <p key={i} className="text-xs text-slate-600">{d.name} ({d.weight}%)</p>
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-slate-500 mb-4">When ready, click below. The timer starts immediately.</p>
                  <Button
                    size="lg"
                    onClick={startPrompt}
                    className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 px-8 py-4 h-auto"
                  >
                    <Timer className="h-5 w-5 mr-2" />
                    Start Timer & Respond
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* RESPONDING */}
        {phase === 'responding' && (
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8">
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge variant="outline" className="mb-2">Prompt {currentPromptIdx + 1}</Badge>
                      <p className="text-sm text-slate-600">{currentPrompt.speaker} — {currentPrompt.audience}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                    <p className="text-slate-800 leading-relaxed">{currentPrompt.question}</p>
                  </div>

                  {/* Timer Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-600">Time Remaining</span>
                      <span className={`text-lg font-mono font-bold ${timerColor}`}>{formatTimer(timeRemaining)}</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          timerPercent > 50 ? 'bg-emerald-500' : timerPercent > 20 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${timerPercent}%` }}
                      />
                    </div>
                  </div>

                  <Textarea
                    placeholder="Type your response here as if you were speaking it aloud. Address the audience described in the prompt..."
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    rows={12}
                    className="text-base leading-relaxed resize-none mb-4"
                    autoFocus
                  />

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      {response.split(/\s+/).filter(Boolean).length} words
                    </p>
                    <Button
                      onClick={submitResponse}
                      disabled={!response.trim()}
                      className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 px-6"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Submit Response
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="col-span-4 space-y-4">
              <Card className="border-2">
                <CardContent className="pt-4">
                  <p className="text-sm font-semibold text-slate-700 mb-3">MVA Elements</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-red-600 mb-1">Essential (must include)</p>
                      {currentPrompt.mvElements.essential.map((e, i) => (
                        <p key={i} className="text-xs text-slate-600 py-0.5">• {e}</p>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-amber-600 mb-1">Enriching</p>
                      {currentPrompt.mvElements.enriching.map((e, i) => (
                        <p key={i} className="text-xs text-slate-500 py-0.5">• {e}</p>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-600 mb-1">Exemplary</p>
                      {currentPrompt.mvElements.exemplary.map((e, i) => (
                        <p key={i} className="text-xs text-slate-500 py-0.5">• {e}</p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardContent className="pt-4">
                  <p className="text-xs text-blue-800">
                    <Volume2 className="h-3 w-3 inline mr-1" />
                    <strong>Tip:</strong> In practice mode, you type your response. In the full assessment, you\'d record a video response. The AI evaluates the content and communication quality similarly in both modes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* EVALUATION */}
        {phase === 'evaluation' && (
          <div className="max-w-3xl mx-auto">
            {isEvaluating ? (
              <Card className="border-2 shadow-xl">
                <CardContent className="pt-16 pb-16">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
                      <Sparkles className="h-10 w-10 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Evaluating Your Response...</h3>
                    <p className="text-slate-600">AI is analyzing doctrinal precision, pastoral sensitivity, and communication clarity.</p>
                    <div className="mt-6 max-w-xs mx-auto">
                      <Progress value={65} className="h-2 animate-pulse" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : currentEval && (
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">Prompt {currentPromptIdx + 1} Evaluation</CardTitle>
                    <div className={`text-3xl font-bold ${
                      currentEval.overallScore >= 80 ? 'text-emerald-600' :
                      currentEval.overallScore >= 65 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {currentEval.overallScore}%
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Gateway */}
                  <div className={`p-4 rounded-lg border-2 ${
                    currentEval.gateway.passed ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className={`h-4 w-4 ${currentEval.gateway.passed ? 'text-emerald-600' : 'text-red-600'}`} />
                      <span className={`text-sm font-semibold ${currentEval.gateway.passed ? 'text-emerald-800' : 'text-red-800'}`}>
                        Gateway: {currentEval.gateway.passed ? 'PASS' : 'FAIL'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{currentEval.gateway.notes}</p>
                  </div>

                  {/* Dimensions */}
                  <div className="space-y-4">
                    {currentEval.dimensions.map((dim, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-700">{dim.name}</span>
                          <span className={`text-sm font-bold ${
                            dim.score >= 80 ? 'text-emerald-600' : dim.score >= 65 ? 'text-amber-600' : 'text-red-600'
                          }`}>{dim.score}%</span>
                        </div>
                        <Progress value={dim.score} className="h-2 mb-1" />
                        <p className="text-xs text-slate-600">{dim.feedback}</p>
                      </div>
                    ))}
                  </div>

                  {/* MVA Coverage */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200 text-center">
                      <div className="text-xl font-bold text-red-600">{currentEval.elementsHit.essential}/{currentPrompt.mvElements.essential.length}</div>
                      <p className="text-xs text-red-700">Essential</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-center">
                      <div className="text-xl font-bold text-amber-600">{currentEval.elementsHit.enriching}/{currentPrompt.mvElements.enriching.length}</div>
                      <p className="text-xs text-amber-700">Enriching</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 text-center">
                      <div className="text-xl font-bold text-blue-600">{currentEval.elementsHit.exemplary}/{currentPrompt.mvElements.exemplary.length}</div>
                      <p className="text-xs text-blue-700">Exemplary</p>
                    </div>
                  </div>

                  {/* Strengths & Growth */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <p className="text-sm font-semibold text-emerald-800 mb-2">
                        <CheckCircle2 className="h-4 w-4 inline mr-1" />
                        Strengths
                      </p>
                      {currentEval.strengthHighlights.map((s, i) => (
                        <p key={i} className="text-xs text-emerald-700 py-0.5">• {s}</p>
                      ))}
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm font-semibold text-amber-800 mb-2">
                        <TrendingUp className="h-4 w-4 inline mr-1" />
                        Growth Areas
                      </p>
                      {currentEval.growthAreas.map((g, i) => (
                        <p key={i} className="text-xs text-amber-700 py-0.5">• {g}</p>
                      ))}
                    </div>
                  </div>

                  {/* Pastoral Note */}
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-indigo-800 mb-1">
                      <FileText className="h-4 w-4 inline mr-1" />
                      Formative Note
                    </p>
                    <p className="text-sm text-indigo-700 leading-relaxed">{currentEval.pastoralNote}</p>
                  </div>

                  <div className="text-center pt-4">
                    <Button
                      size="lg"
                      onClick={nextPrompt}
                      className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 px-8"
                    >
                      {currentPromptIdx + 1 < prompts.length ? (
                        <>Next Prompt <ChevronRight className="h-4 w-4 ml-1" /></>
                      ) : (
                        <>View Summary <Award className="h-4 w-4 ml-1" /></>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* SUMMARY */}
        {phase === 'summary' && (
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 shadow-xl">
              <CardContent className="pt-10 pb-10">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Award className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">Practice Exam Complete</h2>
                  <p className="text-lg text-slate-600">{results.length} prompts evaluated</p>
                </div>

                {/* Overall Score */}
                <div className="relative w-40 h-40 mx-auto mb-8">
                  <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                    <circle cx="60" cy="60" r="52" stroke="url(#examGrad)" strokeWidth="8" fill="none"
                      strokeDasharray={`${avgScore * 3.27} ${327 - avgScore * 3.27}`}
                      strokeLinecap="round" />
                    <defs>
                      <linearGradient id="examGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#ea580c" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-slate-900">{avgScore}%</span>
                    <span className="text-sm text-slate-500">Average</span>
                  </div>
                </div>

                {/* Per-prompt breakdown */}
                <div className="space-y-3 mb-8">
                  {results.map((result, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded-xl border">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-sm font-bold text-amber-700">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">{prompts[idx].context}</p>
                        <p className="text-xs text-slate-500">{prompts[idx].audience}</p>
                      </div>
                      <div className={`text-xl font-bold ${
                        result.evaluation.overallScore >= 80 ? 'text-emerald-600' :
                        result.evaluation.overallScore >= 65 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {result.evaluation.overallScore}%
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dimension Averages */}
                <div className="bg-white rounded-xl p-4 border mb-8">
                  <p className="text-sm font-semibold text-slate-700 mb-3">Dimension Averages</p>
                  {['Doctrinal Precision', 'Communicative Clarity', 'Pastoral Readiness'].map(dimName => {
                    const dimScores = results.flatMap(r => r.evaluation.dimensions.filter(d => d.name === dimName).map(d => d.score));
                    const avg = dimScores.length > 0 ? Math.round(dimScores.reduce((a, b) => a + b, 0) / dimScores.length) : 0;
                    return (
                      <div key={dimName} className="mb-3 last:mb-0">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">{dimName}</span>
                          <span className="font-semibold">{avg}%</span>
                        </div>
                        <Progress value={avg} className="h-2" />
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-3 justify-center">
                  <Button variant="outline" onClick={() => navigate('/student-growth-plan')}>
                    <Home className="h-4 w-4 mr-2" />
                    Back to Growth Plan
                  </Button>
                  <Button
                    className="bg-gradient-to-r from-amber-600 to-orange-600"
                    onClick={() => {
                      setPhase('intro');
                      setCurrentPromptIdx(0);
                      setResults([]);
                      setCurrentEval(null);
                      setResponse('');
                    }}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retake Exam
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
