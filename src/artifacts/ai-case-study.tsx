import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Home,
  ChevronRight,
  Users,
  MessageCircle,
  Sparkles,
  Clock,
  Target,
  Heart,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  RotateCcw,
  ArrowRight,
  Quote,
  Shield,
  Lightbulb
} from 'lucide-react';

type Choice = {
  id: string;
  text: string;
  pastoral: boolean;
  orthodoxRisk?: string;
  feedback: string;
  scoreImpact: { doctrinal: number; pastoral: number; communication: number };
  leadsTo: string;
};

type SceneNode = {
  id: string;
  scene: string;
  speaker: string;
  speakerRole: string;
  dialogue: string;
  context?: string;
  choices: Choice[];
  isEnding?: boolean;
  endingSummary?: string;
  endingGrade?: 'excellent' | 'good' | 'needs-work';
};

const caseInfo = {
  title: 'The Parking Lot Question',
  subtitle: 'A Pastoral Encounter on the Incarnation',
  description: 'After Sunday Mass, a parishioner approaches you with a sincere question about how Jesus can be both God and man. Navigate this conversation with doctrinal precision and pastoral sensitivity.',
  domain: 'Christology — Hypostatic Union',
  difficulty: 'Configuration I',
  estimatedMinutes: 12,
  skills: ['Pastoral Communication', 'Doctrinal Precision', 'Active Listening', 'Audience Adaptation'],
  linkedAssessment: 'Pastoral Readiness (70%)'
};

const scenes: Record<string, SceneNode> = {
  start: {
    id: 'start',
    scene: 'After Sunday Mass — the parking lot',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Parishioner, mother of three, RCIA sponsor',
    dialogue: '"Father, do you have a minute? Something came up in my RCIA group last week and I didn\'t know how to answer. My candidate, David, asked me: \'If Jesus is God, why did he need to pray? Was he just talking to himself?\' I tried to explain but I don\'t think I did a good job. How would you answer that?"',
    context: 'Maria is a committed Catholic, active in the parish, and takes her RCIA sponsorship seriously. She\'s not asking for herself — she wants to be a better catechist. David, her candidate, is a thoughtful 30-year-old engineer who respects evidence-based reasoning.',
    choices: [
      {
        id: 'a1',
        text: '"That\'s a great question, Maria. The short answer is that Jesus has two natures — divine and human — and his prayer comes from his genuine human relationship with the Father. Let me explain..."',
        pastoral: true,
        feedback: 'Strong opening. You affirmed her question, gave a clear headline answer, and signaled that you\'ll unpack it further. This respects Maria\'s intelligence while keeping the door open for depth.',
        scoreImpact: { doctrinal: 15, pastoral: 20, communication: 18 },
        leadsTo: 'scene2a'
      },
      {
        id: 'a2',
        text: '"Well, the Chalcedonian definition teaches that Christ possesses two complete natures — divine and human — united in one hypostasis without confusion or separation. His prayer is an act of his human will directed toward the Father..."',
        pastoral: false,
        feedback: 'Doctrinally precise, but the register is wrong for a parking lot conversation with a parishioner. Maria didn\'t ask for a theology lecture — she asked how to help her RCIA candidate. You missed the pastoral starting point.',
        scoreImpact: { doctrinal: 18, pastoral: 5, communication: 6 },
        leadsTo: 'scene2b'
      },
      {
        id: 'a3',
        text: '"Oh, that\'s easy — Jesus prayed because he was modeling prayer for us. He wanted to show us how to talk to God."',
        pastoral: false,
        orthodoxRisk: 'This risks Docetism — implying Jesus didn\'t really need to pray but was just performing for our benefit. It undermines the reality of his human nature.',
        feedback: 'While well-intentioned, this answer reduces Jesus\'s prayer to theater — as if he didn\'t genuinely need it. This is a subtle form of Docetism and misses the theological substance of the Incarnation. Jesus prayed because he was truly human.',
        scoreImpact: { doctrinal: -5, pastoral: 10, communication: 12 },
        leadsTo: 'scene2c'
      }
    ]
  },
  scene2a: {
    id: 'scene2a',
    scene: 'Maria leans in, listening carefully',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Following up',
    dialogue: '"Okay, two natures — I\'ve heard that before. But David is really logical. He\'ll say: \'If Jesus is God, and God knows everything, then Jesus already knew what God would say. So prayer is pointless.\' How do I answer that?"',
    context: 'Maria is pressing you for something she can actually use. She needs an explanation that will work for David — someone who thinks in logical frameworks.',
    choices: [
      {
        id: 'b1',
        text: '"Tell David this: Jesus\'s human mind is real, not a costume. He genuinely didn\'t know everything in his humanity — remember Mark 13:32, where he says he doesn\'t know the day or hour. His prayer was a real human heart reaching out to the Father. That\'s not pointless — that\'s intimacy."',
        pastoral: true,
        feedback: 'Excellent. You addressed the logical objection directly, provided a scriptural reference David can check, and reframed prayer from "information exchange" to "relationship." The word "intimacy" gives Maria language she can use.',
        scoreImpact: { doctrinal: 18, pastoral: 20, communication: 20 },
        leadsTo: 'scene3a'
      },
      {
        id: 'b2',
        text: '"The key distinction is between the beatific knowledge, acquired knowledge, and infused knowledge in Christ\'s human intellect. His prayer engaged his experiential human knowledge even while his divine intellect remained omniscient..."',
        pastoral: false,
        feedback: 'You\'ve shifted into academic mode. Maria asked for something she can tell David, a layperson. The three types of Christ\'s knowledge is graduate-level theology — Maria can\'t pass this along, and it doesn\'t answer the "why pray if God knows" objection in human terms.',
        scoreImpact: { doctrinal: 15, pastoral: 3, communication: 4 },
        leadsTo: 'scene3b'
      },
      {
        id: 'b3',
        text: '"You know, Maria, tell David that even in our human relationships, we talk to people we love even when they already know how we feel. Prayer isn\'t about giving God information — it\'s about being in relationship. Jesus modeled that for us perfectly."',
        pastoral: true,
        feedback: 'Good pastoral instinct — the analogy to human relationships is accessible. But be careful: this could slip into "Jesus was just modeling" territory. The stronger answer would emphasize that Jesus genuinely needed to pray as a human being, not just that he was demonstrating prayer.',
        scoreImpact: { doctrinal: 8, pastoral: 16, communication: 18 },
        leadsTo: 'scene3a'
      }
    ]
  },
  scene2b: {
    id: 'scene2b',
    scene: 'Maria looks a bit overwhelmed',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Trying to follow along',
    dialogue: '"I... okay, Father. I think I understand? But honestly, I don\'t think I could explain \'hypostasis\' to David. Is there a simpler way to say it? Like, something I could actually tell him?"',
    context: 'Maria is gently telling you that your register is wrong. She needs accessible language, not theological terminology. This is a chance to course-correct.',
    choices: [
      {
        id: 'c1',
        text: '"I\'m sorry, Maria — let me put that in plain language. Here\'s the heart of it: Jesus is one Person — the eternal Son of God — who is fully divine and fully human. His prayer is his real human heart talking to his Father. He\'s not talking to himself because the Father and Son are genuinely distinct Persons."',
        pastoral: true,
        feedback: 'Good recovery. You acknowledged the register problem, restated in accessible language, and addressed the "talking to himself" concern directly. The apology shows humility — a pastoral strength.',
        scoreImpact: { doctrinal: 15, pastoral: 18, communication: 16 },
        leadsTo: 'scene3a'
      },
      {
        id: 'c2',
        text: '"Well, the terminology is important because precision matters in theology. Maybe you could suggest David take the RCIA theology elective course for deeper study?"',
        pastoral: false,
        feedback: 'You\'ve deflected Maria\'s request and made her feel inadequate. Theological precision matters, but so does meeting people where they are. You\'ve missed an opportunity to catechize and to equip a committed catechist.',
        scoreImpact: { doctrinal: 5, pastoral: -5, communication: -3 },
        leadsTo: 'ending_deflected'
      }
    ]
  },
  scene2c: {
    id: 'scene2c',
    scene: 'Maria tilts her head, thinking',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Pressing further',
    dialogue: '"So... Jesus didn\'t really *need* to pray? He was just showing us how? Because David will definitely ask: if he\'s God and he already knows everything, why would he need to?"',
    context: 'Your initial answer opened a theological problem. Maria has inadvertently exposed it. This is your chance to correct course.',
    choices: [
      {
        id: 'd1',
        text: '"Actually, let me correct myself. Jesus really did need to pray — not as performance, but because he genuinely has a human nature with a human will and human needs. His prayer in Gethsemane, \'Not my will but yours\' — that \'my will\' is a real human will, not an act. His prayer is one of the most beautiful proofs of the Incarnation."',
        pastoral: true,
        feedback: 'Excellent self-correction. You caught the Docetist implication, named it honestly, and provided a vivid scriptural anchor (Gethsemane) that Maria can retell. The word "beautiful" reframes the doctrine from puzzle to wonder.',
        scoreImpact: { doctrinal: 20, pastoral: 18, communication: 18 },
        leadsTo: 'scene3a'
      },
      {
        id: 'd2',
        text: '"Well, he didn\'t need to pray the way we need to — because he\'s God, he has direct access. But he chose to pray to give us an example."',
        pastoral: false,
        orthodoxRisk: 'This doubles down on Docetism. If Jesus didn\'t genuinely need to pray, his humanity is being treated as a costume rather than a reality.',
        feedback: 'This deepens the theological problem rather than correcting it. You\'re now implying Jesus\'s prayer was voluntary theater — which undermines the reality of the Incarnation. The Gospels show Jesus in genuine prayer, not performance.',
        scoreImpact: { doctrinal: -10, pastoral: 5, communication: 8 },
        leadsTo: 'ending_docetist'
      }
    ]
  },
  scene3a: {
    id: 'scene3a',
    scene: 'Maria\'s face lights up',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Now engaged',
    dialogue: '"Oh! So when Jesus prayed in the Garden — \'Not my will but yours\' — that was his real human will, not just an act? That actually makes it more powerful, doesn\'t it? Like, God actually experienced what it\'s like to be afraid and to trust anyway?"',
    context: 'Maria has grasped the core insight. She\'s connecting it to her own faith. This is the pastoral moment — she\'s ready for a truth that will deepen her relationship with Christ.',
    choices: [
      {
        id: 'e1',
        text: '"Exactly, Maria. That\'s the beauty of the Incarnation — God didn\'t observe our suffering from a distance. He entered into it. When you\'re struggling and you bring it to God in prayer, you\'re praying to someone who has been there — not theoretically, but really. And you can tell David that: the fact that Jesus prayed isn\'t a problem for the faith — it\'s one of the most profound expressions of it."',
        pastoral: true,
        feedback: 'Masterful pastoral articulation. You affirmed Maria\'s insight, connected the doctrine to existential experience (suffering, prayer), and gave her a one-sentence takeaway she can give David: "The fact that Jesus prayed isn\'t a problem — it\'s an expression of the faith." This is formation at its best.',
        scoreImpact: { doctrinal: 15, pastoral: 22, communication: 22 },
        leadsTo: 'ending_excellent'
      },
      {
        id: 'e2',
        text: '"Yes, and theologically this is the doctrine of dyothelitism — two wills — affirmed at the Third Council of Constantinople in 681. His human will freely chose alignment with the divine will..."',
        pastoral: false,
        feedback: 'Maria was having a faith moment — a genuine "aha" — and you shifted back to academic register. The doctrinal content is correct, but this was the moment for pastoral connection, not historical councils. Read the person, not just the topic.',
        scoreImpact: { doctrinal: 15, pastoral: 2, communication: 3 },
        leadsTo: 'ending_academic'
      }
    ]
  },
  scene3b: {
    id: 'scene3b',
    scene: 'Maria nods politely',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Being gracious',
    dialogue: '"Thank you, Father. I\'ll... try to pass that along to David. I appreciate your time."',
    context: 'Maria is being polite, but she hasn\'t received what she needs. She\'ll likely struggle to explain this to David, and David\'s question will go unanswered.',
    choices: [
      {
        id: 'f1',
        text: '"Wait, Maria — I think I went too deep into the theology there. Let me give you something simpler you can tell David. Here\'s the heart of it: Jesus\'s human heart genuinely reached out to God in prayer. He wasn\'t talking to himself — the Father and Son are real, distinct Persons in a real relationship. Prayer is the human way into that relationship."',
        pastoral: true,
        feedback: 'Good catch — you noticed you were losing her and course-corrected. The simplified version is clear, memorable, and addresses the original question. Humility in recognizing your own misstep is a pastoral strength.',
        scoreImpact: { doctrinal: 14, pastoral: 16, communication: 14 },
        leadsTo: 'ending_recovered'
      },
      {
        id: 'f2',
        text: '"Of course, Maria. Let me know if David has more questions — I\'m always here."',
        pastoral: false,
        feedback: 'You let Maria leave without what she came for. She asked for help catechizing her RCIA candidate, and she\'s leaving with technical language she can\'t retell. An open door for future questions is good, but this was the opportunity — and it passed.',
        scoreImpact: { doctrinal: 0, pastoral: -3, communication: -2 },
        leadsTo: 'ending_missed'
      }
    ]
  },
  // ENDINGS
  ending_excellent: {
    id: 'ending_excellent',
    scene: 'Maria thanks you warmly',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Grateful catechist',
    dialogue: '"Father, thank you. I think I actually understand this better now myself. And I know exactly what to tell David — the fact that Jesus prayed is one of the most beautiful things about our faith, because it means God really entered into our experience. I\'m going to share that with him this week."',
    choices: [],
    isEnding: true,
    endingSummary: 'Maria leaves equipped, energized, and personally deepened in her own faith. She has a clear, memorable articulation she can share with David. Your pastoral communication bridged doctrinal precision with human connection — exactly what the Precision Learning assessment targets.',
    endingGrade: 'excellent'
  },
  ending_academic: {
    id: 'ending_academic',
    scene: 'Maria smiles and nods',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Respectful but distant',
    dialogue: '"That\'s very interesting, Father. Thank you for explaining all of that. I\'ll try to summarize it for David."',
    choices: [],
    isEnding: true,
    endingSummary: 'Maria leaves with more information than she can use. Your doctrinal knowledge is strong, but you consistently defaulted to academic register when pastoral register was needed. Maria will struggle to translate your explanation for David. The knowledge is there — the pastoral turn needs practice.',
    endingGrade: 'needs-work'
  },
  ending_recovered: {
    id: 'ending_recovered',
    scene: 'Maria brightens',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Relieved and grateful',
    dialogue: '"Oh, THAT I can work with! Thank you, Father. I think David will really appreciate that — Jesus\'s prayer shows the realness of the Incarnation, not a problem with it. That\'s what I needed."',
    choices: [],
    isEnding: true,
    endingSummary: 'You initially lost Maria in theological terminology but recovered by simplifying your language. The willingness to self-correct is a genuine pastoral strength. With practice, you\'ll start in the right register from the beginning rather than needing to course-correct.',
    endingGrade: 'good'
  },
  ending_deflected: {
    id: 'ending_deflected',
    scene: 'Maria looks slightly disappointed',
    speaker: 'Maria Gonzalez',
    speakerRole: 'Politely deflated',
    dialogue: '"Oh... okay. I\'ll mention the course to David. Thanks, Father."',
    choices: [],
    isEnding: true,
    endingSummary: 'Maria came with a sincere question and left feeling that her role as a catechist wasn\'t valued. Redirecting to a course missed the opportunity to equip her in the moment. Pastoral encounters are invitations — she was inviting you to form her, and the invitation passed.',
    endingGrade: 'needs-work'
  },
  ending_missed: {
    id: 'ending_missed',
    scene: 'Maria walks to her car',
    speaker: 'Narrator',
    speakerRole: '',
    dialogue: 'Maria drives home with the same question she arrived with. She\'ll do her best to explain things to David next week, but without a clear framework, the conversation may reinforce David\'s sense that Christianity doesn\'t have good answers to his logical questions.',
    choices: [],
    isEnding: true,
    endingSummary: 'A pastoral opportunity was missed. Maria came seeking help and left without it. The theological content was present but inaccessible. Ministry happens in these informal moments — learning to seize them is a critical pastoral skill.',
    endingGrade: 'needs-work'
  },
  ending_docetist: {
    id: 'ending_docetist',
    scene: 'Maria seems satisfied but...',
    speaker: 'AI Theological Review',
    speakerRole: 'Doctrinal Flag',
    dialogue: 'Your response, while pastorally warm, contains a significant theological concern. By framing Jesus\'s prayer as voluntary rather than genuinely needed, you\'ve conveyed a Docetist understanding — that Jesus\'s humanity was more appearance than reality. This could mislead Maria and, through her, David.',
    choices: [],
    isEnding: true,
    endingSummary: 'A gateway criterion was triggered: the response risks conveying heterodox Christology. The pastoral intent was good, but the theological content needs correction. This is exactly the kind of subtle error that the diagnostic system is designed to catch — and that the growth plan is designed to address.',
    endingGrade: 'needs-work'
  }
};

export default function AICaseStudy() {
  const navigate = useNavigate();
  const [currentScene, setCurrentScene] = useState<string | null>(null);
  const [history, setHistory] = useState<{ sceneId: string; choiceId?: string }[]>([]);
  const [scores, setScores] = useState({ doctrinal: 50, pastoral: 50, communication: 50 });
  const [choicesMade, setChoicesMade] = useState(0);

  const scene = currentScene ? scenes[currentScene] : null;

  const startCase = () => {
    setCurrentScene('start');
    setHistory([{ sceneId: 'start' }]);
  };

  const makeChoice = (choice: Choice) => {
    setScores(prev => ({
      doctrinal: Math.max(0, Math.min(100, prev.doctrinal + choice.scoreImpact.doctrinal)),
      pastoral: Math.max(0, Math.min(100, prev.pastoral + choice.scoreImpact.pastoral)),
      communication: Math.max(0, Math.min(100, prev.communication + choice.scoreImpact.communication))
    }));
    setChoicesMade(prev => prev + 1);
    setHistory(prev => [...prev, { sceneId: currentScene!, choiceId: choice.id }]);
    setCurrentScene(choice.leadsTo);
  };

  const getGradeStyle = (grade?: string) => {
    switch (grade) {
      case 'excellent': return { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800', icon: <CheckCircle2 className="h-8 w-8 text-emerald-500" /> };
      case 'good': return { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-800', icon: <CheckCircle2 className="h-8 w-8 text-blue-500" /> };
      default: return { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-800', icon: <AlertTriangle className="h-8 w-8 text-amber-500" /> };
    }
  };

  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleChoiceClick = (choice: Choice) => {
    setSelectedChoice(choice);
    setShowFeedback(true);
  };

  const handleContinue = () => {
    if (selectedChoice) {
      makeChoice(selectedChoice);
      setSelectedChoice(null);
      setShowFeedback(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-rose-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-growth-plan')}>
                <Home className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Interactive Case Study</h1>
                  <p className="text-sm text-slate-600">{caseInfo.title}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-sm px-3 py-1">
                <Clock className="h-3 w-3 mr-1" />
                ~{caseInfo.estimatedMinutes} min
              </Badge>
              <Badge className="bg-rose-100 text-rose-800 border-rose-300 px-3 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {!currentScene ? (
          /* Intro Screen */
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-rose-200 bg-gradient-to-br from-rose-50 to-orange-50 shadow-xl">
              <CardContent className="pt-10 pb-10">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <MessageCircle className="h-10 w-10 text-white" />
                  </div>
                  <Badge className="mb-4 bg-rose-100 text-rose-800">{caseInfo.domain}</Badge>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">{caseInfo.title}</h2>
                  <p className="text-lg text-slate-600 mb-1">{caseInfo.subtitle}</p>
                </div>

                <div className="bg-white rounded-xl p-6 mb-6 border">
                  <p className="text-slate-700 leading-relaxed mb-4">{caseInfo.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Skills Assessed</p>
                      <div className="flex flex-wrap gap-1">
                        {caseInfo.skills.map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Assessment Link</p>
                      <p className="text-sm text-slate-600">{caseInfo.linkedAssessment}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-left">
                  <p className="text-sm text-amber-800">
                    <Lightbulb className="h-4 w-4 inline mr-1" />
                    <strong>How it works:</strong> You'll navigate a realistic pastoral encounter by choosing how to respond at each stage. Your choices affect the conversation's direction and outcome. After each choice, you'll receive AI feedback on your pastoral and doctrinal performance. There's no single "right" path — but some paths serve the person better than others.
                  </p>
                </div>

                <div className="text-center">
                  <Button
                    size="lg"
                    onClick={startCase}
                    className="bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-lg px-10 py-6 h-auto shadow-lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Begin Encounter
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : scene?.isEnding ? (
          /* Ending Screen */
          <div className="max-w-3xl mx-auto">
            {(() => {
              const grade = getGradeStyle(scene.endingGrade);
              return (
                <Card className={`border-2 ${grade.border} ${grade.bg} shadow-xl`}>
                  <CardContent className="pt-10 pb-10">
                    {/* Scene dialogue */}
                    <div className="bg-white rounded-xl p-6 mb-6 border">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                          <Quote className="h-4 w-4 text-rose-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{scene.speaker}</p>
                          {scene.speakerRole && <p className="text-xs text-slate-500">{scene.speakerRole}</p>}
                        </div>
                      </div>
                      <p className="text-slate-700 italic leading-relaxed">{scene.dialogue}</p>
                    </div>

                    {/* Grade */}
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center gap-3 mb-4">
                        {grade.icon}
                        <h2 className={`text-2xl font-bold ${grade.text}`}>
                          {scene.endingGrade === 'excellent' ? 'Excellent Pastoral Response' :
                           scene.endingGrade === 'good' ? 'Good — Room for Growth' : 'Needs Further Development'}
                        </h2>
                      </div>
                      <p className="text-slate-600 max-w-lg mx-auto leading-relaxed">
                        {scene.endingSummary}
                      </p>
                    </div>

                    {/* Score Summary */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="p-4 bg-white rounded-xl border text-center">
                        <div className={`text-3xl font-bold ${scores.doctrinal >= 70 ? 'text-emerald-600' : scores.doctrinal >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {scores.doctrinal}%
                        </div>
                        <p className="text-sm text-slate-600 mt-1">Doctrinal Precision</p>
                        <Progress value={scores.doctrinal} className="h-1.5 mt-2" />
                      </div>
                      <div className="p-4 bg-white rounded-xl border text-center">
                        <div className={`text-3xl font-bold ${scores.pastoral >= 70 ? 'text-emerald-600' : scores.pastoral >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {scores.pastoral}%
                        </div>
                        <p className="text-sm text-slate-600 mt-1">Pastoral Sensitivity</p>
                        <Progress value={scores.pastoral} className="h-1.5 mt-2" />
                      </div>
                      <div className="p-4 bg-white rounded-xl border text-center">
                        <div className={`text-3xl font-bold ${scores.communication >= 70 ? 'text-emerald-600' : scores.communication >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {scores.communication}%
                        </div>
                        <p className="text-sm text-slate-600 mt-1">Communication</p>
                        <Progress value={scores.communication} className="h-1.5 mt-2" />
                      </div>
                    </div>

                    {/* Decision Path */}
                    <div className="bg-white rounded-xl p-4 mb-6 border">
                      <p className="text-sm font-semibold text-slate-700 mb-3">Your Decision Path ({choicesMade} choices made)</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        {history.map((h, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <div className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center text-xs font-bold text-rose-600">
                              {idx + 1}
                            </div>
                            {idx < history.length - 1 && <ArrowRight className="h-3 w-3 text-slate-400" />}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 justify-center">
                      <Button variant="outline" onClick={() => navigate('/student-growth-plan')}>
                        <Home className="h-4 w-4 mr-2" />
                        Back to Growth Plan
                      </Button>
                      <Button
                        className="bg-gradient-to-r from-rose-600 to-orange-600"
                        onClick={() => {
                          setCurrentScene(null);
                          setHistory([]);
                          setScores({ doctrinal: 50, pastoral: 50, communication: 50 });
                          setChoicesMade(0);
                          setSelectedChoice(null);
                          setShowFeedback(false);
                        }}
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Try Different Path
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })()}
          </div>
        ) : scene ? (
          /* Active Scene */
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8 space-y-4">
              {/* Scene Card */}
              <Card className="border-2 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">{scene.scene}</Badge>
                    <Badge variant="outline" className="text-xs">Choice {choicesMade + 1}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Speaker */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center shadow-lg">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{scene.speaker}</p>
                      <p className="text-sm text-slate-500">{scene.speakerRole}</p>
                    </div>
                  </div>

                  {/* Dialogue */}
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 mb-4">
                    <p className="text-slate-800 italic text-lg leading-relaxed">{scene.dialogue}</p>
                  </div>

                  {/* Context */}
                  {scene.context && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-6">
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Pastoral Context</p>
                      <p className="text-sm text-slate-600">{scene.context}</p>
                    </div>
                  )}

                  {/* Choices */}
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-slate-700 mb-2">How do you respond?</p>
                    {scene.choices.map((choice) => (
                      <div key={choice.id}>
                        <Button
                          variant="outline"
                          className={`w-full text-left h-auto py-4 px-5 border-2 transition-all ${
                            selectedChoice?.id === choice.id
                              ? choice.pastoral
                                ? 'border-emerald-400 bg-emerald-50'
                                : choice.orthodoxRisk
                                  ? 'border-red-400 bg-red-50'
                                  : 'border-amber-400 bg-amber-50'
                              : 'hover:border-slate-300 hover:bg-slate-50'
                          }`}
                          onClick={() => handleChoiceClick(choice)}
                          disabled={showFeedback && selectedChoice?.id !== choice.id}
                        >
                          <p className="text-sm text-slate-800 whitespace-normal leading-relaxed">{choice.text}</p>
                        </Button>

                        {/* Feedback */}
                        {showFeedback && selectedChoice?.id === choice.id && (
                          <div className={`mt-2 p-4 rounded-lg border-2 ${
                            choice.pastoral ? 'bg-emerald-50 border-emerald-200' :
                            choice.orthodoxRisk ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
                          }`}>
                            {choice.orthodoxRisk && (
                              <div className="flex items-start gap-2 mb-3 p-2 bg-red-100 rounded-lg">
                                <Shield className="h-4 w-4 text-red-600 mt-0.5" />
                                <p className="text-sm text-red-800"><strong>Doctrinal concern:</strong> {choice.orthodoxRisk}</p>
                              </div>
                            )}
                            <p className="text-sm text-slate-700">{choice.feedback}</p>
                            <div className="flex gap-4 mt-3 text-xs">
                              <span className={`font-semibold ${choice.scoreImpact.doctrinal > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                Doctrinal: {choice.scoreImpact.doctrinal > 0 ? '+' : ''}{choice.scoreImpact.doctrinal}
                              </span>
                              <span className={`font-semibold ${choice.scoreImpact.pastoral > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                Pastoral: {choice.scoreImpact.pastoral > 0 ? '+' : ''}{choice.scoreImpact.pastoral}
                              </span>
                              <span className={`font-semibold ${choice.scoreImpact.communication > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                Communication: {choice.scoreImpact.communication > 0 ? '+' : ''}{choice.scoreImpact.communication}
                              </span>
                            </div>
                            <Button
                              className="mt-4 bg-gradient-to-r from-rose-600 to-orange-600"
                              onClick={handleContinue}
                            >
                              Continue
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="col-span-4 space-y-4">
              {/* Live Scores */}
              <Card className="border-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Target className="h-4 w-4 text-rose-600" />
                    Live Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Doctrinal Precision</span>
                      <span className="font-semibold">{scores.doctrinal}%</span>
                    </div>
                    <Progress value={scores.doctrinal} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Pastoral Sensitivity</span>
                      <span className="font-semibold">{scores.pastoral}%</span>
                    </div>
                    <Progress value={scores.pastoral} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">Communication</span>
                      <span className="font-semibold">{scores.communication}%</span>
                    </div>
                    <Progress value={scores.communication} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* How This Helps */}
              <Card className="border-2 border-rose-200 bg-rose-50">
                <CardContent className="pt-4">
                  <p className="text-sm font-semibold text-rose-900 mb-2">Case Study Benefits</p>
                  <ul className="space-y-2 text-xs text-rose-800">
                    <li className="flex items-start gap-2">
                      <Heart className="h-3 w-3 text-rose-500 mt-0.5" />
                      Practices pastoral judgment in realistic scenarios
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-3 w-3 text-rose-500 mt-0.5" />
                      Immediate AI feedback on each decision
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-3 w-3 text-rose-500 mt-0.5" />
                      Multiple paths to explore different approaches
                    </li>
                    <li className="flex items-start gap-2">
                      <Heart className="h-3 w-3 text-rose-500 mt-0.5" />
                      Gateway orthodoxy checks on responses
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
        ) : null}
      </div>
    </div>
  );
}
