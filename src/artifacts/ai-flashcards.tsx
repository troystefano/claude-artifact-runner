import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Home,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Brain,
  Sparkles,
  Clock,
  Target,
  ThumbsUp,
  Flame,
  BookOpen,
  Zap,
  Eye,
  EyeOff,
  TrendingUp,
  Award,
  AlertTriangle,
  Check,
  X,
  Lightbulb
} from 'lucide-react';

type Confidence = 'again' | 'hard' | 'good' | 'easy';

type FlashCard = {
  id: number;
  front: string;
  back: string;
  category: string;
  difficulty: 'foundational' | 'intermediate' | 'advanced';
  source: string;
  relatedAssessmentArea: string;
  hint?: string;
  mnemonicAid?: string;
  pastResult?: Confidence;
  interval: number; // days until next review
  streak: number;
};

const flashcardDeck: FlashCard[] = [
  {
    id: 1,
    front: 'What are the four negative adverbs of the Chalcedonian Definition, and what error does each guard against?',
    back: '**Without confusion** (ἀσυγχύτως) — guards against Eutychianism (mixing the natures into one)\n\n**Without change** (ἀτρέπτως) — guards against the divine nature being altered by the union\n\n**Without division** (ἀδιαιρέτως) — guards against Nestorianism (separating Christ into two persons)\n\n**Without separation** (ἀχωρίστως) — guards against any notion that the natures can come apart after the union',
    category: 'Chalcedonian Definition',
    difficulty: 'foundational',
    source: 'Council of Chalcedon (451 AD)',
    relatedAssessmentArea: 'Christological Foundations (62%)',
    hint: 'Think of them as four "fences" — two protect unity, two protect distinction.',
    mnemonicAid: 'The CCDS fence: Confusion, Change, Division, Separation — each blocked by "without."',
    pastResult: 'good',
    interval: 3,
    streak: 2
  },
  {
    id: 2,
    front: 'What is the *communicatio idiomatum* and why is it theologically important?',
    back: 'The **communication of idioms** (communicatio idiomatum) is the principle that properties of either nature in Christ can be attributed to the single Person of the Logos.\n\nThus we can say:\n• "God suffered on the cross" (human property → divine Person)\n• "The man Jesus created the universe" (divine property → human Person)\n\n**Why it matters:** It safeguards the unity of Christ\'s Person. Without it, we would have to speak of "the divine nature did X" and "the human nature did Y" — which leads to Nestorianism (two subjects, two persons). The *communicatio* ensures that there is ONE "He" who acts in both natures.',
    category: 'Hypostatic Union',
    difficulty: 'intermediate',
    source: 'Patristic Theology / Council of Ephesus (431 AD)',
    relatedAssessmentArea: 'Christological Foundations (62%)',
    hint: 'It\'s about predication — what can we truly say about the one Person of Christ?',
    pastResult: 'hard',
    interval: 1,
    streak: 0
  },
  {
    id: 3,
    front: 'Define *enhypostasis* and explain how it answers the question: "If Christ\'s human nature has no human person, is his humanity incomplete?"',
    back: '**Enhypostasis** (ἐνυπόστασις) teaches that Christ\'s human nature does not exist on its own (*anhypostasis*) but subsists *in* the Person (hypostasis) of the Logos.\n\n**The answer to the objection:**\nChrist\'s humanity is not incomplete — it lacks nothing that belongs to human nature (body, rational soul, will, emotions). What it "lacks" is a separate human *person* — but personhood is not a component of nature. Rather, a nature is always personalized *in* some hypostasis.\n\nIn Christ\'s case, the human nature is personalized in the divine hypostasis of the Son. This actually *elevates* his humanity rather than diminishing it — his human nature is sustained by a divine Person.',
    category: 'Hypostatic Union',
    difficulty: 'advanced',
    source: 'Leontius of Byzantium / John of Damascus',
    relatedAssessmentArea: 'Doctrinal Precision (78%)',
    hint: 'Distinguish between nature (what something is) and person/hypostasis (who someone is).',
    pastResult: undefined,
    interval: 0,
    streak: 0
  },
  {
    id: 4,
    front: 'A parishioner asks: "If Jesus is God, how could he not know when the end of the world would come?" (cf. Mark 13:32). How would you respond pastorally?',
    back: '**Pastoral response approach:**\n\nJesus truly has two complete natures. In his human nature, he had a genuine human intellect that grew and learned (Luke 2:52). The "not knowing" is real — not pretend — because his human mind genuinely operated within human limits.\n\n**Key theological points:**\n• Jesus\'s human knowledge was real but limited — he wasn\'t "pretending" not to know\n• This doesn\'t diminish his divinity — the divine nature remained omniscient\n• The one Person chose to live his human life authentically, not using divine knowledge as a "cheat sheet"\n• This actually makes the Incarnation *more* meaningful: God truly entered our condition\n\n**Pastoral landing:** "Jesus loved us enough to experience our limitations from the inside — including the humility of not knowing everything. That\'s how real the Incarnation is."',
    category: 'Pastoral Articulation',
    difficulty: 'intermediate',
    source: 'Christology / Pastoral Theology',
    relatedAssessmentArea: 'Pastoral Readiness (70%)',
    hint: 'The key is that "not knowing" is a property of the human nature, not a deficiency of the Person.',
    mnemonicAid: 'Two minds, one Person — the human mind is real, not a costume.',
    pastResult: undefined,
    interval: 0,
    streak: 0
  },
  {
    id: 5,
    front: 'What is Apollinarianism and why was it condemned?',
    back: '**Apollinarianism** (Apollinaris of Laodicea, c. 310–390):\n\nTaught that in the Incarnation, the divine Logos replaced the human rational soul (νοῦς/nous) in Christ. Christ had a human body and animal soul, but his mind was purely divine.\n\n**Why condemned** (Council of Constantinople I, 381 AD):\n• **Soteriological argument** (Gregory of Nazianzus): "What is not assumed is not healed" (τὸ ἀπρόσληπτον ἀθεράπευτον). If Christ didn\'t have a human mind, then the human mind is not redeemed.\n• It makes Christ less than fully human — a divine mind in a human "suit"\n• It undermines the reality of Christ\'s human experience: his temptations, growth, and suffering would be theatrical\n\n**Key quote:** "If anyone has put their trust in him as a man without a human mind, they are themselves mindless and unworthy of salvation." — Gregory of Nazianzus, *Ep. 101*',
    category: 'Christological Heresies',
    difficulty: 'foundational',
    source: 'Council of Constantinople I (381 AD)',
    relatedAssessmentArea: 'Historical Context (58%)',
    hint: 'The "replacement model" — divine Logos swapped in for the human mind.',
    pastResult: 'good',
    interval: 7,
    streak: 3
  },
  {
    id: 6,
    front: 'Explain the difference between Antiochene and Alexandrian Christological approaches. Which councils corrected excesses from each?',
    back: '**Alexandrian school** (Cyril, Athanasius):\n• Emphasis on **unity** of Christ\'s Person\n• Starting point: "The Word became flesh" (John 1:14)\n• Strength: Preserves the soteriological unity — it is God who saves\n• Risk when taken too far: Monophysitism (one nature absorbs the other)\n• **Corrected at Chalcedon (451)** — which insisted on "two natures"\n\n**Antiochene school** (Theodore of Mopsuestia, Nestorius):\n• Emphasis on **distinction** between the natures\n• Starting point: The historical, human Jesus of the Gospels\n• Strength: Preserves the reality of Christ\'s human experience\n• Risk when taken too far: Nestorianism (two persons loosely joined)\n• **Corrected at Ephesus (431)** — which affirmed *Theotokos* and personal unity\n\n**Chalcedon\'s genius:** Synthesized both — full distinction of natures (Antiochene concern) with full unity of Person (Alexandrian concern).',
    category: 'Historical Christology',
    difficulty: 'intermediate',
    source: 'Patristic Christology',
    relatedAssessmentArea: 'Historical Context (58%)',
    pastResult: 'hard',
    interval: 1,
    streak: 0
  },
  {
    id: 7,
    front: 'Why does the Church call Mary "Theotokos" (God-bearer) rather than "Christotokos" (Christ-bearer)? What Christological principle is at stake?',
    back: '**The title *Theotokos*** was affirmed at the **Council of Ephesus (431 AD)** against Nestorius, who preferred *Christotokos*.\n\n**What\'s at stake is the unity of Christ\'s Person:**\n• Mary did not give birth to a nature — she gave birth to a *Person*\n• The Person born of Mary is the eternal Son of God (the Logos)\n• Therefore, Mary is rightly called "God-bearer" — not because she created the divine nature, but because the Person she bore is God\n\n**Why "Christotokos" fails:**\n• It implies that "Christ" is a composite of two subjects — a divine one and a human one\n• It suggests Mary bore only the "human part" — which is Nestorianism\n• It fractures the unity of the one Person into a divine subject + human subject\n\n**Pastoral significance:** *Theotokos* is not primarily a Marian doctrine — it\'s a Christological one. It tells us that Jesus is not a man who was "adopted" by God, but the eternal God who became man.',
    category: 'Christological Dogma',
    difficulty: 'foundational',
    source: 'Council of Ephesus (431 AD)',
    relatedAssessmentArea: 'Christological Foundations (62%)',
    hint: 'The question is really about WHO was born — a nature or a Person?',
    pastResult: 'easy',
    interval: 14,
    streak: 4
  },
  {
    id: 8,
    front: 'What is the significance of Christ having two wills (dyothelitism), and how would you explain this to an RCIA candidate?',
    back: '**Dyothelitism** — affirmed at the **Third Council of Constantinople (681 AD)** against Monothelitism.\n\n**Theological significance:**\n• Christ has a **divine will** and a **human will** — because will belongs to nature, not person\n• His human will always freely chose to align with the divine will (Gethsemane: "Not my will but yours")\n• This preserves the fullness of Christ\'s humanity — a human nature without a human will is incomplete\n• Soteriologically: Christ\'s human will choosing God heals our wills that turn from God\n\n**For an RCIA candidate:**\n"Think about the Garden of Gethsemane — Jesus said, \'Father, not my will but yours be done.\' That \'my will\' is his real human will, feeling the real human fear of suffering. And his choosing to say \'yes\' to the Father anyway is what saves us. He didn\'t override his humanity — he perfected it by freely choosing love. That\'s what our salvation looks like: a fully human \'yes\' to God, spoken by God-made-man."',
    category: 'Advanced Christology',
    difficulty: 'advanced',
    source: 'Third Council of Constantinople (681 AD)',
    relatedAssessmentArea: 'Doctrinal Precision (78%)',
    pastResult: undefined,
    interval: 0,
    streak: 0
  }
];

type CardState = 'front' | 'back';
type SessionStats = {
  reviewed: number;
  again: number;
  hard: number;
  good: number;
  easy: number;
};

export default function AIFlashcards() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardState, setCardState] = useState<CardState>('front');
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState<SessionStats>({ reviewed: 0, again: 0, hard: 0, good: 0, easy: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);
  const [flipAnimation, setFlipAnimation] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'none' | 'left' | 'right'>('none');
  const [reviewQueue, setReviewQueue] = useState<number[]>(flashcardDeck.map((_, i) => i));

  const currentCard = flashcardDeck[reviewQueue[currentIndex]];
  const totalInSession = reviewQueue.length;

  const flipCard = () => {
    setFlipAnimation(true);
    setTimeout(() => {
      setCardState(prev => prev === 'front' ? 'back' : 'front');
      setFlipAnimation(false);
    }, 150);
  };

  const rateCard = (confidence: Confidence) => {
    setStats(prev => ({
      ...prev,
      reviewed: prev.reviewed + 1,
      [confidence]: prev[confidence] + 1
    }));

    // If 'again', add to end of queue for re-review
    if (confidence === 'again') {
      setReviewQueue(prev => [...prev, prev[currentIndex]]);
    }

    setSlideDirection('left');
    setTimeout(() => {
      if (currentIndex + 1 >= reviewQueue.length) {
        setSessionComplete(true);
      } else {
        setCurrentIndex(prev => prev + 1);
        setCardState('front');
        setShowHint(false);
        setSlideDirection('none');
      }
    }, 300);
  };

  const getDifficultyColor = (d: string) => {
    switch (d) {
      case 'foundational': return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'advanced': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return '';
    }
  };

  const getStreakIcon = (streak: number) => {
    if (streak >= 3) return <Flame className="h-4 w-4 text-orange-500" />;
    if (streak >= 1) return <TrendingUp className="h-4 w-4 text-green-500" />;
    return <AlertTriangle className="h-4 w-4 text-amber-500" />;
  };

  const getIntervalLabel = (days: number) => {
    if (days === 0) return 'New card';
    if (days === 1) return 'Review tomorrow';
    if (days < 7) return `${days} days`;
    if (days < 30) return `${Math.round(days / 7)} weeks`;
    return `${Math.round(days / 30)} months`;
  };

  const masteryPercent = Math.round((stats.reviewed / totalInSession) * 100);

  if (sessionComplete) {
    const totalRated = stats.again + stats.hard + stats.good + stats.easy;
    const masteryScore = totalRated > 0
      ? Math.round(((stats.good * 0.7 + stats.easy * 1.0) / totalRated) * 100)
      : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex items-center justify-center p-6">
        <Card className="max-w-2xl w-full border-2 border-emerald-200 shadow-2xl">
          <CardContent className="pt-10 pb-10">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Award className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Session Complete</h2>
              <p className="text-lg text-slate-600 mb-8">You reviewed {stats.reviewed} cards on Christology</p>

              {/* Mastery Ring */}
              <div className="relative w-40 h-40 mx-auto mb-8">
                <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                  <circle cx="60" cy="60" r="52" stroke="url(#gradient)" strokeWidth="8" fill="none"
                    strokeDasharray={`${masteryScore * 3.27} ${327 - masteryScore * 3.27}`}
                    strokeLinecap="round" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-900">{masteryScore}%</span>
                  <span className="text-sm text-slate-500">Mastery</span>
                </div>
              </div>

              {/* Confidence Breakdown */}
              <div className="grid grid-cols-4 gap-3 mb-8">
                <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                  <div className="text-2xl font-bold text-red-600">{stats.again}</div>
                  <p className="text-xs text-red-700 mt-1">Again</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="text-2xl font-bold text-amber-600">{stats.hard}</div>
                  <p className="text-xs text-amber-700 mt-1">Hard</p>
                </div>
                <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="text-2xl font-bold text-green-600">{stats.good}</div>
                  <p className="text-xs text-green-700 mt-1">Good</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600">{stats.easy}</div>
                  <p className="text-xs text-blue-700 mt-1">Easy</p>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm font-semibold text-slate-700 mb-2">Spaced Repetition Schedule</p>
                <ul className="space-y-1 text-sm text-slate-600">
                  {stats.again > 0 && <li>• {stats.again} card(s) will reappear in this session or tomorrow</li>}
                  {stats.hard > 0 && <li>• {stats.hard} card(s) scheduled for review in 1–2 days</li>}
                  {stats.good > 0 && <li>• {stats.good} card(s) scheduled for review in 3–7 days</li>}
                  {stats.easy > 0 && <li>• {stats.easy} card(s) promoted to 2-week interval</li>}
                </ul>
              </div>

              <div className="flex gap-3 justify-center">
                <Button variant="outline" onClick={() => navigate('/student-growth-plan')}>
                  <Home className="h-4 w-4 mr-2" />
                  Back to Growth Plan
                </Button>
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600"
                  onClick={() => {
                    setCurrentIndex(0);
                    setCardState('front');
                    setShowHint(false);
                    setStats({ reviewed: 0, again: 0, hard: 0, good: 0, easy: 0 });
                    setSessionComplete(false);
                    setReviewQueue(flashcardDeck.map((_, i) => i));
                  }}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Review Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-growth-plan')}>
                <Home className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Adaptive Flashcards</h1>
                  <p className="text-sm text-slate-600">Christology — Spaced Repetition</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-sm px-3 py-1">
                <Clock className="h-3 w-3 mr-1" />
                ~15 min
              </Badge>
              <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 px-3 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Card {currentIndex + 1} of {totalInSession}
            </span>
            <span className="text-sm text-slate-500">{masteryPercent}% reviewed</span>
          </div>
          <Progress value={masteryPercent} className="h-2" />
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Main Card Area */}
          <div className="col-span-8">
            <div
              className={`transition-all duration-300 ${flipAnimation ? 'scale-95 opacity-70' : 'scale-100 opacity-100'} ${slideDirection === 'left' ? '-translate-x-4 opacity-0' : ''}`}
            >
              <Card className={`border-2 min-h-[480px] flex flex-col ${
                cardState === 'front'
                  ? 'border-slate-200 bg-gradient-to-br from-white to-slate-50'
                  : 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50'
              } shadow-xl cursor-pointer`}
                onClick={cardState === 'front' ? flipCard : undefined}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getDifficultyColor(currentCard.difficulty)}>
                        {currentCard.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {currentCard.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStreakIcon(currentCard.streak)}
                      <span className="text-xs text-slate-500">{getIntervalLabel(currentCard.interval)}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col justify-center pb-6">
                  {cardState === 'front' ? (
                    <div className="text-center px-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Eye className="h-6 w-6 text-slate-400" />
                      </div>
                      <p className="text-xl font-semibold text-slate-800 leading-relaxed mb-8">
                        {currentCard.front}
                      </p>

                      {/* Hint */}
                      {currentCard.hint && (
                        <div className="mt-4">
                          {showHint ? (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-left max-w-md mx-auto">
                              <p className="text-sm text-amber-800">
                                <Lightbulb className="h-4 w-4 inline mr-1 text-amber-500" />
                                {currentCard.hint}
                              </p>
                            </div>
                          ) : (
                            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setShowHint(true); }} className="text-amber-600 hover:text-amber-700">
                              <Lightbulb className="h-4 w-4 mr-1" />
                              Show hint
                            </Button>
                          )}
                        </div>
                      )}

                      <div className="mt-8">
                        <Button onClick={(e) => { e.stopPropagation(); flipCard(); }} size="lg" className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 px-8">
                          <EyeOff className="h-4 w-4 mr-2" />
                          Reveal Answer
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div className="prose prose-sm max-w-none text-slate-800">
                        {currentCard.back.split('\n').map((line, i) => {
                          if (line.startsWith('**') && line.endsWith('**')) {
                            return <p key={i} className="font-bold text-slate-900 mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>;
                          }
                          if (line.startsWith('**')) {
                            const parts = line.split('**');
                            return (
                              <p key={i} className="mt-2 mb-1">
                                {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : <span key={j}>{part}</span>)}
                              </p>
                            );
                          }
                          if (line.startsWith('•') || line.startsWith('- ')) {
                            return <p key={i} className="ml-4 text-sm text-slate-700 my-0.5">{line}</p>;
                          }
                          if (line.trim() === '') return <br key={i} />;
                          return <p key={i} className="text-sm leading-relaxed my-1">{line}</p>;
                        })}
                      </div>

                      {currentCard.mnemonicAid && (
                        <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                          <p className="text-xs font-semibold text-indigo-700 mb-1">
                            <Zap className="h-3 w-3 inline mr-1" />
                            Memory Aid
                          </p>
                          <p className="text-sm text-indigo-800">{currentCard.mnemonicAid}</p>
                        </div>
                      )}

                      {/* Confidence Buttons */}
                      <div className="mt-8 border-t pt-6">
                        <p className="text-sm text-center text-slate-500 mb-4">How well did you know this?</p>
                        <div className="grid grid-cols-4 gap-2">
                          <Button
                            variant="outline"
                            onClick={() => rateCard('again')}
                            className="border-2 border-red-200 bg-red-50 hover:bg-red-100 text-red-700 h-16 flex flex-col"
                          >
                            <X className="h-5 w-5 mb-1" />
                            <span className="text-xs font-semibold">Again</span>
                            <span className="text-[10px] text-red-500">Review now</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => rateCard('hard')}
                            className="border-2 border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700 h-16 flex flex-col"
                          >
                            <AlertTriangle className="h-5 w-5 mb-1" />
                            <span className="text-xs font-semibold">Hard</span>
                            <span className="text-[10px] text-amber-500">1-2 days</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => rateCard('good')}
                            className="border-2 border-green-200 bg-green-50 hover:bg-green-100 text-green-700 h-16 flex flex-col"
                          >
                            <ThumbsUp className="h-5 w-5 mb-1" />
                            <span className="text-xs font-semibold">Good</span>
                            <span className="text-[10px] text-green-500">3-7 days</span>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => rateCard('easy')}
                            className="border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 h-16 flex flex-col"
                          >
                            <Sparkles className="h-5 w-5 mb-1" />
                            <span className="text-xs font-semibold">Easy</span>
                            <span className="text-[10px] text-blue-500">2 weeks</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>

                {/* Source attribution */}
                <div className="px-6 pb-4">
                  <p className="text-xs text-slate-400 text-center">
                    <BookOpen className="h-3 w-3 inline mr-1" />
                    Source: {currentCard.source} • Addresses: {currentCard.relatedAssessmentArea}
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-span-4 space-y-4">
            {/* Session Stats */}
            <Card className="border-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Target className="h-4 w-4 text-emerald-600" />
                  Session Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 bg-green-50 rounded-lg text-center">
                    <div className="text-xl font-bold text-green-600">{stats.good + stats.easy}</div>
                    <p className="text-xs text-green-700">Known</p>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg text-center">
                    <div className="text-xl font-bold text-amber-600">{stats.again + stats.hard}</div>
                    <p className="text-xs text-amber-700">Needs Work</p>
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  <p>{totalInSession - stats.reviewed} cards remaining</p>
                </div>
              </CardContent>
            </Card>

            {/* Deck Info */}
            <Card className="border-2 border-teal-200 bg-teal-50">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="h-4 w-4 text-teal-600" />
                  <p className="text-sm font-semibold text-teal-900">Deck: Christology</p>
                </div>
                <div className="space-y-2 text-xs text-teal-700">
                  <div className="flex justify-between">
                    <span>Total cards</span>
                    <span className="font-semibold">{flashcardDeck.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>New today</span>
                    <span className="font-semibold">{flashcardDeck.filter(c => c.interval === 0).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Due for review</span>
                    <span className="font-semibold">{flashcardDeck.filter(c => c.interval <= 3).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mastered (14+ days)</span>
                    <span className="font-semibold">{flashcardDeck.filter(c => c.interval >= 14).length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How Spaced Repetition Works */}
            <Card className="border-2">
              <CardContent className="pt-4">
                <p className="text-sm font-semibold text-slate-700 mb-2">How spaced repetition works</p>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <Zap className="h-3 w-3 text-emerald-500 mt-0.5" />
                    Cards you find easy appear less frequently
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-3 w-3 text-emerald-500 mt-0.5" />
                    Difficult cards return sooner for reinforcement
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-3 w-3 text-emerald-500 mt-0.5" />
                    System adapts to your specific knowledge gaps
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-3 w-3 text-emerald-500 mt-0.5" />
                    Linked to your assessment areas for targeted review
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full text-sm" onClick={() => navigate('/student-growth-plan')}>
              <Home className="h-4 w-4 mr-2" />
              Back to Growth Plan
            </Button>
          </div>
        </div>

        {/* Keyboard shortcuts hint */}
        <div className="mt-4 text-center">
          <p className="text-xs text-slate-400">
            Click the card or press Space to flip • Rate with 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
          </p>
        </div>
      </div>
    </div>
  );
}
