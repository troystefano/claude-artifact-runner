import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Home, RefreshCw, CheckCircle2, XCircle, Lightbulb, ArrowRight,
  PlayCircle, Trophy, BookOpen, Sparkles, Mic, MicOff, Square
} from 'lucide-react';

const practiceQuestions = [
  {
    id: 1,
    topic: 'Christology',
    course: 'MTHY 515',
    question: 'How would you explain the hypostatic union to a college student questioning their faith?',
    type: 'pastoral' as const,
    options: [
      'Christ has two separate persons — one divine and one human — working together',
      'In Jesus, the fullness of God dwells in a real human life — He is truly God and truly human in one person, not split or confused',
      'Jesus was a human who became divine at His baptism',
      'The divine nature replaced the human nature at the Incarnation',
    ],
    correctAnswer: 1,
    feedback: {
      correct: 'Excellent! This captures the Chalcedonian definition accessibly — two natures (divine and human) united in one person "without confusion, without change, without division, without separation." Your pastoral framing connects theology to the listener\'s real question.',
      incorrect: 'The Chalcedonian definition teaches that Christ has two complete natures — divine and human — united in one person. The key is "without confusion, without change, without division, without separation." Try to express this in language a college student would understand.',
    },
    hint: 'Think about the Council of Chalcedon (451 AD) — two natures, one person. How would you make this meaningful, not just technically correct?',
  },
  {
    id: 2,
    topic: 'Moral Theology',
    course: 'MTHY 541',
    question: 'A parishioner asks: "If God is merciful, why does the Church say some things are always wrong?" How do you respond?',
    type: 'pastoral' as const,
    options: [
      'The Church has rules that everyone must follow without question',
      'God\'s mercy and moral truth aren\'t in conflict — mercy doesn\'t mean anything goes. The moral law protects human dignity, which is itself an act of God\'s love for us',
      'That\'s a complex theological question better addressed by a theologian',
      'The Church is slowly evolving its moral teaching to be more merciful',
    ],
    correctAnswer: 1,
    feedback: {
      correct: 'Beautifully pastoral. You connected mercy with moral truth through the bridge of human dignity — showing that moral norms flow from God\'s love, not despite it. This is how Veritatis Splendor approaches the relationship.',
      incorrect: 'The best pastoral response connects God\'s mercy with moral truth — they\'re not in opposition. Moral norms protect human dignity, which is itself an expression of divine love. Try to help the parishioner see that the moral law serves their flourishing.',
    },
    hint: 'Think about how Veritatis Splendor frames the relationship between mercy and truth. The moral law isn\'t opposed to mercy — it flows from love.',
  },
  {
    id: 3,
    topic: 'Ecclesiology',
    course: 'MTHY 545',
    question: 'Which model of the Church best describes its role as a sign and instrument of communion with God?',
    type: 'objective' as const,
    options: [
      'Institution — the Church as a hierarchical organization',
      'Mystical Communion — the Church as the Body of Christ united by the Spirit',
      'Sacrament — the Church as a visible sign of invisible grace and unity',
      'Herald — the Church as proclaimer of the Word',
    ],
    correctAnswer: 2,
    feedback: {
      correct: 'Correct! Lumen Gentium §1 describes the Church as "a sacrament — a sign and instrument of communion with God and of the unity of the entire human race." This sacramental ecclesiology is central to Vatican II.',
      incorrect: 'While all models have truth, the sacramental model specifically captures the Church as "sign and instrument." Lumen Gentium §1 uses this language directly. The Church doesn\'t just proclaim or govern — it makes visible the invisible communion with God.',
    },
    hint: 'Look at the specific language: "sign and instrument." Which model uses sacramental language?',
  },
];

// ── Speech-to-text hook (reuses the same Web Speech API pattern from VideoAssessment) ──
function useSpeechTranscription() {
  const recognitionRef = useRef<any>(null);
  const [isListening, setIsListening] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setIsSupported(!!SR);
  }, []);

  const start = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;

    // Stop any existing session
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    let accumulatedFinal = '';

    recognition.onresult = (event: any) => {
      let currentInterim = '';
      for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          if (i < event.resultIndex) continue;
          accumulatedFinal += transcript + ' ';
        } else {
          currentInterim += transcript;
        }
      }
      setFinalTranscript(accumulatedFinal);
      setInterimTranscript(currentInterim);
    };

    recognition.onerror = (event: any) => {
      console.error('[PRACTICE TRANSCRIPT] Error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      // Auto-restart if still supposed to be listening (browser sometimes stops on silence)
      if (recognitionRef.current) {
        try {
          recognition.start();
        } catch {
          setIsListening(false);
        }
      }
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  }, []);

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null; // Prevent auto-restart
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  const reset = useCallback(() => {
    stop();
    setFinalTranscript('');
    setInterimTranscript('');
  }, [stop]);

  return { isListening, finalTranscript, interimTranscript, isSupported, start, stop, reset };
}

// ── Answer state types ──
type McAnswerState = { mode: 'mc'; selected: number | null; submitted: boolean; correct: boolean };
type VoiceAnswerState = {
  mode: 'voice';
  transcript: string;
  submitted: boolean;
  correct: boolean;
  matchedOption: number | null;
};
type AnswerState = McAnswerState | VoiceAnswerState;

// Simple keyword matching to find the closest option to a spoken transcript
function matchTranscriptToOption(transcript: string, options: string[]): number | null {
  if (!transcript.trim()) return null;

  const normalised = transcript.toLowerCase().trim();
  const scores = options.map((opt, i) => {
    const words = opt.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const hits = words.filter(w => normalised.includes(w)).length;
    return { index: i, score: words.length > 0 ? hits / words.length : 0 };
  });

  scores.sort((a, b) => b.score - a.score);
  // Require at least 20% keyword overlap to count as a match
  if (scores[0] && scores[0].score >= 0.2) return scores[0].index;
  return null;
}

export default function StudentPractice() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [sessionsCompleted] = useState(7);

  const speech = useSpeechTranscription();

  const q = practiceQuestions[currentQuestion];
  const answer = answers[q.id];
  const isVoice = answer?.mode === 'voice';
  const isMc = !answer || answer.mode === 'mc';

  // Derive totals from all answered questions
  const totalAnswered = Object.values(answers).filter(a => a.submitted).length;
  const totalCorrect = Object.values(answers).filter(a => a.correct).length;

  // Default to MC state if no answer yet
  const mcAnswer: McAnswerState = isMc
    ? (answer as McAnswerState) ?? { mode: 'mc', selected: null, submitted: false, correct: false }
    : { mode: 'mc', selected: null, submitted: false, correct: false };
  const voiceAnswer: VoiceAnswerState | null = isVoice ? (answer as VoiceAnswerState) : null;

  // Reset speech when question changes
  useEffect(() => {
    speech.reset();
  }, [currentQuestion]);

  // ── MC handlers ──
  const handleSelect = (value: string) => {
    if (mcAnswer.submitted) return;
    setAnswers(prev => ({
      ...prev,
      [q.id]: { mode: 'mc', selected: parseInt(value), submitted: false, correct: false }
    }));
  };

  const handleMcSubmit = () => {
    if (mcAnswer.selected === null) return;
    const correct = mcAnswer.selected === q.correctAnswer;
    setAnswers(prev => ({
      ...prev,
      [q.id]: { ...mcAnswer, submitted: true, correct }
    }));
    setShowHint(false);
  };

  // ── Voice handlers ──
  const handleStartListening = () => {
    speech.reset();
    speech.start();
    // Mark this question as voice mode
    setAnswers(prev => ({
      ...prev,
      [q.id]: { mode: 'voice', transcript: '', submitted: false, correct: false, matchedOption: null }
    }));
  };

  const handleStopAndSubmitVoice = () => {
    speech.stop();
    const transcript = (speech.finalTranscript + speech.interimTranscript).trim();
    const matched = matchTranscriptToOption(transcript, q.options);
    const correct = matched === q.correctAnswer;
    setAnswers(prev => ({
      ...prev,
      [q.id]: { mode: 'voice', transcript, submitted: true, correct, matchedOption: matched }
    }));
    setShowHint(false);
  };

  // ── Shared handlers ──
  const handleRetry = () => {
    speech.reset();
    setAnswers(prev => {
      const copy = { ...prev };
      delete copy[q.id];
      return copy;
    });
    setShowHint(false);
  };

  const handleNext = () => {
    if (currentQuestion < practiceQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setShowHint(false);
    }
  };

  const isSubmitted = answer?.submitted ?? false;
  const isCorrect = answer?.correct ?? false;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/30 to-teal-50/30">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Practice Mode</h1>
                <p className="text-sm text-slate-600">Build confidence — no grades recorded</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 px-3 py-1">
                <Trophy className="h-3.5 w-3.5 mr-1.5" />
                {sessionsCompleted} sessions completed
              </Badge>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1">
                {totalCorrect}/{totalAnswered} this session
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Encouragement Banner */}
        <Card className="mb-6 border-emerald-200/60 bg-gradient-to-r from-emerald-50/50 to-teal-50/50">
          <CardContent className="pt-4 pb-3 px-5">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" />
              <p className="text-sm text-emerald-800">
                <strong>This is your space to grow.</strong> Practice as many times as you want — every attempt builds the pastoral articulation skills that matter for ministry. No scores are recorded.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm text-slate-500">Question {currentQuestion + 1} of {practiceQuestions.length}</span>
          <Progress value={((currentQuestion + 1) / practiceQuestions.length) * 100} className="flex-1 h-2" />
        </div>

        {/* Question Card */}
        <Card className="mb-6 border-2">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{q.topic}</Badge>
              <Badge variant="outline">{q.course}</Badge>
              <Badge variant="outline" className={q.type === 'pastoral' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-blue-50 text-blue-700 border-blue-200'}>
                {q.type === 'pastoral' ? 'Pastoral Scenario' : 'Knowledge Check'}
              </Badge>
            </div>
            <CardTitle className="text-lg leading-relaxed">{q.question}</CardTitle>
          </CardHeader>
          <CardContent>

            {/* ── Voice Answer Mode ── */}
            {(isVoice || speech.isListening) && (
              <div className="space-y-4">
                {/* Live transcription display */}
                <div className="relative min-h-[120px] p-4 rounded-lg border-2 border-blue-300 bg-blue-50/30">
                  <div className="flex items-center gap-2 mb-3">
                    {speech.isListening && (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        Listening...
                      </span>
                    )}
                    {voiceAnswer?.submitted && (
                      <span className="text-xs font-medium text-slate-500">Your spoken response:</span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">
                    {speech.finalTranscript}
                    {speech.interimTranscript && (
                      <span className="text-slate-400">{speech.interimTranscript}</span>
                    )}
                    {!speech.finalTranscript && !speech.interimTranscript && speech.isListening && (
                      <span className="text-slate-400 italic">Speak your answer aloud...</span>
                    )}
                    {voiceAnswer?.submitted && voiceAnswer.transcript && (
                      <span>"{voiceAnswer.transcript}"</span>
                    )}
                  </p>
                </div>

                {/* Voice controls */}
                {!isSubmitted && (
                  <div className="flex items-center gap-3">
                    {speech.isListening ? (
                      <Button
                        onClick={handleStopAndSubmitVoice}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <Square className="h-4 w-4 mr-2" />
                        Stop & Submit
                      </Button>
                    ) : (
                      <Button variant="outline" onClick={handleStartListening}>
                        <Mic className="h-4 w-4 mr-2" />
                        Re-record
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRetry}
                      className="text-slate-500"
                    >
                      Switch to multiple choice
                    </Button>
                  </div>
                )}

                {/* Matched option highlight */}
                {voiceAnswer?.submitted && (
                  <div className="space-y-3 mt-2">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                      Best match from your response:
                    </p>
                    {q.options.map((option, i) => {
                      const isMatched = voiceAnswer.matchedOption === i;
                      const isCorrectOption = i === q.correctAnswer;
                      let cls = 'border-2 rounded-lg p-4 transition-all';
                      if (isCorrectOption) cls += ' border-emerald-400 bg-emerald-50';
                      else if (isMatched && !voiceAnswer.correct) cls += ' border-red-300 bg-red-50';
                      else cls += ' border-slate-200 opacity-60';

                      return (
                        <div key={i} className={cls}>
                          <div className="flex items-start gap-3">
                            <span className="text-sm leading-relaxed flex-1">{option}</span>
                            {isCorrectOption && <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />}
                            {isMatched && !voiceAnswer.correct && <XCircle className="h-5 w-5 text-red-400 shrink-0" />}
                            {isMatched && <Badge variant="outline" className="text-xs shrink-0">Your match</Badge>}
                          </div>
                        </div>
                      );
                    })}
                    {voiceAnswer.matchedOption === null && (
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-sm text-amber-800">
                          We couldn't confidently match your response to one of the options. Try speaking more of the key terms, or switch to multiple choice.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── Multiple Choice Mode ── */}
            {isMc && !speech.isListening && (
              <>
                {/* Speak button — shown before any selection, as the primary CTA for pastoral questions */}
                {!isSubmitted && mcAnswer.selected === null && speech.isSupported && (
                  <div className="mb-4">
                    <Button
                      onClick={handleStartListening}
                      variant="outline"
                      className="w-full py-6 border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-50/50 text-blue-700"
                    >
                      <Mic className="h-5 w-5 mr-2" />
                      Speak Your Answer
                      <span className="ml-2 text-xs text-blue-500 font-normal">(or choose below)</span>
                    </Button>
                  </div>
                )}

                <RadioGroup
                  value={mcAnswer.selected !== null ? String(mcAnswer.selected) : undefined}
                  onValueChange={handleSelect}
                  className="space-y-3"
                >
                  {q.options.map((option, i) => {
                    let optionClass = 'border-2 rounded-lg p-4 transition-all cursor-pointer';
                    if (mcAnswer.submitted) {
                      if (i === q.correctAnswer) optionClass += ' border-emerald-400 bg-emerald-50';
                      else if (i === mcAnswer.selected && !mcAnswer.correct) optionClass += ' border-red-300 bg-red-50';
                      else optionClass += ' border-slate-200 opacity-60';
                    } else if (mcAnswer.selected === i) {
                      optionClass += ' border-blue-400 bg-blue-50';
                    } else {
                      optionClass += ' border-slate-200 hover:border-blue-300 hover:bg-blue-50/30';
                    }

                    return (
                      <div key={i} className={optionClass}>
                        <div className="flex items-start gap-3">
                          <RadioGroupItem value={String(i)} id={`opt-${i}`} disabled={mcAnswer.submitted} className="mt-0.5" />
                          <Label htmlFor={`opt-${i}`} className="text-sm leading-relaxed cursor-pointer flex-1">
                            {option}
                          </Label>
                          {mcAnswer.submitted && i === q.correctAnswer && (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                          )}
                          {mcAnswer.submitted && i === mcAnswer.selected && !mcAnswer.correct && (
                            <XCircle className="h-5 w-5 text-red-400 shrink-0" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </RadioGroup>
              </>
            )}

            {/* Hint */}
            {!isSubmitted && !speech.isListening && (
              <div className="mt-4">
                {!showHint ? (
                  <Button variant="ghost" size="sm" onClick={() => setShowHint(true)} className="text-amber-700">
                    <Lightbulb className="h-4 w-4 mr-1.5" />
                    Show Hint
                  </Button>
                ) : (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                      <p className="text-sm text-amber-800">{q.hint}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Feedback */}
            {isSubmitted && (
              <div className={`mt-4 p-4 rounded-lg border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`}>
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
                  ) : (
                    <BookOpen className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <p className="font-semibold text-sm mb-1">{isCorrect ? 'Well done!' : 'Keep growing'}</p>
                    <p className="text-sm leading-relaxed">{isCorrect ? q.feedback.correct : q.feedback.incorrect}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div>
            {isSubmitted && !isCorrect && (
              <Button variant="outline" onClick={handleRetry}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            )}
          </div>
          <div className="flex gap-3">
            {!isSubmitted && !speech.isListening ? (
              <Button onClick={handleMcSubmit} disabled={mcAnswer.selected === null}>
                Check Answer
              </Button>
            ) : isSubmitted && currentQuestion < practiceQuestions.length - 1 ? (
              <Button onClick={handleNext}>
                Next Question
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : isSubmitted ? (
              <Button onClick={() => navigate('/student-dashboard')} className="bg-emerald-600 hover:bg-emerald-700">
                <Trophy className="h-4 w-4 mr-2" />
                Session Complete — Back to Dashboard
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
