import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Home, Globe, ArrowRight, CheckCircle2, AlertCircle,
  Brain, BookOpen, MessageSquare, Languages, Sparkles, TrendingUp
} from 'lucide-react';

type TriagePhase = 'offer' | 'assessment' | 'results';

// Mock data for Miguel's scenario
const miguelProfile = {
  name: 'Miguel Hernández',
  year: 'Configuration I',
  primaryLanguage: 'Spanish',
  englishScore: 58,
  stageBenchmark: 75,
};

const spanishQuestions = [
  {
    id: 1,
    question: '¿Cómo explicaría la doctrina de la Santísima Trinidad a un feligrés que pregunta después de la Misa?',
    options: [
      'Dios tiene tres personalidades diferentes que usa en distintas situaciones',
      'El Padre, el Hijo y el Espíritu Santo son tres Personas distintas que comparten una misma naturaleza divina — un solo Dios en tres Personas, unidas en amor eterno',
      'La Trinidad es un misterio que no podemos entender, así que es mejor no intentar explicarlo',
      'Jesús se convirtió en Dios después de su bautismo en el Jordán',
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: '¿Cuál es la relación entre las dos naturalezas de Cristo según el Concilio de Calcedonia?',
    options: [
      'La naturaleza divina absorbió la naturaleza humana',
      'Cristo tiene dos naturalezas — divina y humana — unidas en una sola Persona, sin confusión, sin cambio, sin división, sin separación',
      'Cristo alternaba entre su naturaleza divina y humana según la situación',
      'La naturaleza humana fue reemplazada por la divina en la Resurrección',
    ],
    correctAnswer: 1,
  },
];

const comparativeResults = {
  english: {
    overall: 58,
    content: 62,
    pastoral: 55,
    communication: 48,
  },
  native: {
    overall: 91,
    content: 94,
    pastoral: 90,
    communication: 88,
  },
  diagnosis: 'linguistic' as const,
  diagnosisExplanation: 'Miguel demonstrates deep theological understanding in Spanish (91%) but struggles to express the same knowledge in English under time pressure (58%). This is a linguistic gap, not a conceptual gap.',
  interventionPath: [
    'Theological English vocabulary building — specialized vocabulary for doctrinal expression',
    'Graduated-pressure practice — start with extended time in English, gradually reduce',
    'Bilingual conversation partnership — pair with English-dominant peer for weekly theology discussions',
    'Regular reassessment to track English articulation improvement',
  ],
};

export default function LinguisticTriage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<TriagePhase>('offer');
  const [spanishAnswers, setSpanishAnswers] = useState<Record<number, number>>({});
  const [currentQ, setCurrentQ] = useState(0);

  // Phase 1: Triage Offer
  if (phase === 'offer') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50/30 to-indigo-50/30">
        <div className="bg-white border-b">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold">Assessment Review</h1>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-8">
          <Card className="border-2 border-blue-200 shadow-lg">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                <Languages className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">We'd Like to Understand You Better</CardTitle>
              <CardDescription className="text-base mt-2 max-w-xl mx-auto">
                Your score on the Trinitarian Theology assessment was <strong>{miguelProfile.englishScore}%</strong>, below the {miguelProfile.year} benchmark of <strong>{miguelProfile.stageBenchmark}%</strong>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-900 leading-relaxed">
                  Since your primary language is <strong>{miguelProfile.primaryLanguage}</strong>, we want to make sure we understand whether this score reflects your theological knowledge or the challenge of expressing that knowledge in English under time pressure.
                </p>
                <p className="text-sm text-blue-900 leading-relaxed mt-3">
                  <strong>This is not about your English ability being a problem.</strong> Bilingual ministry is a tremendous gift. We want to ensure your growth plan targets the right area — so you receive the support that actually helps.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-lg border-2 border-blue-200">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{miguelProfile.englishScore}%</div>
                    <div className="text-sm text-slate-500">English Assessment</div>
                    <Badge className="mt-2 bg-amber-100 text-amber-800">Below Benchmark</Badge>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border-2 border-slate-200 border-dashed">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-slate-300">?</div>
                    <div className="text-sm text-slate-500">Spanish Assessment</div>
                    <Badge variant="outline" className="mt-2">Not yet taken</Badge>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <h3 className="font-semibold text-emerald-900 mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  How This Helps You
                </h3>
                <ul className="space-y-1.5 text-sm text-emerald-800">
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" /> If your Spanish score is high: Your growth plan focuses on English expression skills — not theology remediation</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" /> If both scores are low: Your growth plan targets theological understanding directly</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" /> Either way: Your bilingual capability is recognized as a ministerial strength</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 py-6 text-base bg-blue-600 hover:bg-blue-700" onClick={() => setPhase('assessment')}>
                  <Globe className="h-5 w-5 mr-2" />
                  Take Assessment in Spanish
                </Button>
                <Button variant="outline" className="py-6" onClick={() => navigate('/student-dashboard')}>
                  Not Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Phase 2: Native Language Assessment
  if (phase === 'assessment') {
    const q = spanishQuestions[currentQ];
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50/30 to-orange-50/30">
        <div className="bg-white border-b">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setPhase('offer')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Evaluación en Español</h1>
                <p className="text-sm text-slate-500">Linguistic Triage Assessment</p>
              </div>
            </div>
            <Badge className="bg-amber-100 text-amber-800 border-amber-200 px-3 py-1.5">
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              Español
            </Badge>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-8">
          <Progress value={((currentQ + 1) / spanishQuestions.length) * 100} className="mb-6 h-2" />

          <Card className="border-2">
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-2">Pregunta {currentQ + 1} de {spanishQuestions.length}</Badge>
              <CardTitle className="text-lg leading-relaxed">{q.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {q.options.map((option, i) => (
                  <div
                    key={i}
                    onClick={() => setSpanishAnswers(prev => ({ ...prev, [q.id]: i }))}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      spanishAnswers[q.id] === i
                        ? 'border-blue-400 bg-blue-50'
                        : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/30'
                    }`}
                  >
                    <p className="text-sm">{option}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                {currentQ < spanishQuestions.length - 1 ? (
                  <Button
                    onClick={() => setCurrentQ(prev => prev + 1)}
                    disabled={spanishAnswers[q.id] === undefined}
                  >
                    Siguiente <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => setPhase('results')}
                    disabled={spanishAnswers[q.id] === undefined}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    Ver Resultados <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Phase 3: Comparative Diagnostic Results
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/30 to-teal-50/30">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')}>
            <Home className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Comparative Diagnostic Report</h1>
            <p className="text-sm text-slate-500">{miguelProfile.name} — Linguistic Triage Results</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Score Comparison */}
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">English vs. Spanish Assessment Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="text-center p-6 bg-red-50 rounded-xl border-2 border-red-200">
                <Globe className="h-6 w-6 mx-auto mb-2 text-red-600" />
                <div className="text-sm text-slate-500 mb-1">English Assessment</div>
                <div className="text-5xl font-bold text-red-600">{comparativeResults.english.overall}%</div>
                <Badge className="mt-2 bg-red-100 text-red-800">Below Benchmark ({miguelProfile.stageBenchmark}%)</Badge>
              </div>
              <div className="text-center p-6 bg-emerald-50 rounded-xl border-2 border-emerald-200">
                <Globe className="h-6 w-6 mx-auto mb-2 text-emerald-600" />
                <div className="text-sm text-slate-500 mb-1">Spanish Assessment</div>
                <div className="text-5xl font-bold text-emerald-600">{comparativeResults.native.overall}%</div>
                <Badge className="mt-2 bg-emerald-100 text-emerald-800">Exceeds Benchmark</Badge>
              </div>
            </div>

            {/* Dimension Comparison */}
            <div className="space-y-3">
              {[
                { label: 'Content Mastery', en: comparativeResults.english.content, es: comparativeResults.native.content },
                { label: 'Pastoral Sensitivity', en: comparativeResults.english.pastoral, es: comparativeResults.native.pastoral },
                { label: 'Communication', en: comparativeResults.english.communication, es: comparativeResults.native.communication },
              ].map((dim) => (
                <div key={dim.label} className="flex items-center gap-3 p-3 bg-white border rounded-lg">
                  <span className="text-sm font-medium w-40">{dim.label}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-xs text-slate-400 w-8">EN</span>
                    <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-400 rounded-full" style={{ width: `${dim.en}%` }} />
                    </div>
                    <span className="text-xs font-bold w-10 text-red-600">{dim.en}%</span>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-xs text-slate-400 w-8">ES</span>
                    <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${dim.es}%` }} />
                    </div>
                    <span className="text-xs font-bold w-10 text-emerald-600">{dim.es}%</span>
                  </div>
                  <Badge variant="outline" className="text-xs">+{dim.es - dim.en}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Diagnosis */}
        <Card className="border-2 border-blue-300 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">Diagnosis: Linguistic Gap</CardTitle>
                <CardDescription className="text-blue-700">Not a conceptual gap — Miguel understands the theology deeply</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">{comparativeResults.diagnosisExplanation}</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="text-left py-2 px-3">English Score</th>
                    <th className="text-left py-2 px-3">Native Score</th>
                    <th className="text-left py-2 px-3">Diagnosis</th>
                    <th className="text-left py-2 px-3">Intervention Path</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-blue-50 border-t font-medium">
                    <td className="py-2 px-3 text-red-600">{comparativeResults.english.overall}% (Low)</td>
                    <td className="py-2 px-3 text-emerald-600">{comparativeResults.native.overall}% (High)</td>
                    <td className="py-2 px-3"><Badge className="bg-blue-100 text-blue-800">Linguistic Gap</Badge></td>
                    <td className="py-2 px-3">Language support, theological English vocabulary</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Intervention Path */}
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              Recommended Growth Plan
            </CardTitle>
            <CardDescription>Targeted to linguistic development — not theology remediation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {comparativeResults.interventionPath.map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</div>
                  <p className="text-sm text-emerald-900 pt-1">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-start gap-2">
                <Sparkles className="h-5 w-5 text-purple-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-purple-900">Your bilingual capability is a strength</p>
                  <p className="text-sm text-purple-800 mt-1">You will serve diverse parishes effectively in both English and Spanish. This growth plan builds your English theological expression while recognizing your deep understanding.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <Button variant="outline" onClick={() => navigate('/student-dashboard')}>
            Back to Dashboard
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => navigate('/student-growth-planning')}>
            Plan My Growth <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
