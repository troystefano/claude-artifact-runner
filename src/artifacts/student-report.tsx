import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Home,
  TrendingUp,
  Award,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  BookOpen,
  Heart,
  Users,
  Target
} from 'lucide-react';

const reportData = {
  assessment: 'MATS Comprehensive Examination',
  completedDate: '2024-10-28',
  overallScore: 87,
  retakeRequired: false,
  dimensions: {
    content: {
      score: 85,
      label: 'SLO-1: Theological Content',
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      evidence: [
        'Strong performance in Christological and Trinitarian theology (92% average)',
        'Solid understanding of ecclesiology and sacramental theology (87%)',
        'Needs strengthening in moral theology foundations (75%)',
        'Good grasp of scriptural theology, with some gaps in Old Testament historical-critical methods (78%)'
      ],
      reasoning: 'Your overall score of 85% meets the program benchmark and demonstrates solid theological competency. You excel particularly in systematic theology, especially Christology and Trinitarian doctrine. However, performance in moral theology and parts of scriptural theology suggest areas for focused development to reach more consistent mastery across all theological disciplines.'
    },
    pastoral: {
      score: 92,
      label: 'SLO-2: Pastoral Sensitivity',
      icon: Heart,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      evidence: [
        'Excellent contextualization of theological content to pastoral situations across all video responses',
        'Demonstrated strong awareness of audience needs (parish groups, youth, individuals in crisis)',
        'Effective use of pastoral tone and appropriate theological depth based on context',
        'Outstanding sensitivity in addressing contemporary moral and pastoral challenges'
      ],
      reasoning: 'Your score of 92% is excellent and significantly exceeds the program benchmark. You consistently demonstrate a natural ability to connect theological truth with pastoral reality. Your responses show exceptional awareness of context, audience, and the pastoral demands of different ministry situations. This is a particular strength in your formation.'
    },
    communication: {
      score: 84,
      label: 'SLO-3: Communication',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      evidence: [
        'Clear and well-organized presentations with logical flow',
        'Good use of accessible language while maintaining theological precision',
        'Some areas for improvement in pacing and eye contact during video responses',
        'Written responses demonstrate strong argumentation but occasionally lack conciseness'
      ],
      reasoning: 'Your score of 84% falls just below the program benchmark of 85%, indicating strong communication skills that need minor refinement. Your content is well-organized and theologically sound, but there is room for growth in delivery mechanics (pacing, eye contact) and conciseness. These are easily addressable skills that will strengthen your overall effectiveness as a pastoral communicator.'
    }
  },
  assessmentMethods: {
    written: {
      score: 82,
      label: 'Written Assessment',
      questions: 3,
      responses: [
        {
          title: 'Incarnation and Redemption Essay',
          score: 88,
          dimensions: { content: 90, pastoral: 85, communication: 90 },
          strengths: [
            'Sophisticated engagement with patristic and scholastic sources',
            'Clear thesis with well-structured argumentation',
            'Excellent pastoral application of Christological doctrine'
          ],
          improvements: [
            'Could integrate more contemporary theological voices',
            'Some citations needed proper formatting'
          ]
        },
        {
          title: 'Moral Theology Case Analysis',
          score: 78,
          dimensions: { content: 75, pastoral: 82, communication: 77 },
          strengths: [
            'Good application of principle of double effect',
            'Appropriate pastoral sensitivity to complexity of situation'
          ],
          improvements: [
            'Needed more thorough engagement with natural law foundations',
            'Could strengthen argumentation with magisterial sources',
            'Response could be more concise'
          ]
        },
        {
          title: 'Ecclesiology Synthesis',
          score: 80,
          dimensions: { content: 82, pastoral: 80, communication: 78 },
          strengths: [
            'Strong integration of Vatican II ecclesiology',
            'Good understanding of sacramental nature of Church'
          ],
          improvements: [
            'Could develop pneumatological dimensions more fully',
            'Written expression occasionally lacks precision'
          ]
        }
      ]
    },
    objective: {
      score: 88,
      label: 'Objective Exam',
      questions: 25,
      breakdown: {
        scriptural: { score: 84, questions: 8, label: 'Scriptural Theology' },
        systematic: { score: 92, questions: 10, label: 'Systematic Theology' },
        moral: { score: 82, questions: 5, label: 'Moral Theology' },
        historical: { score: 90, questions: 2, label: 'Historical Theology' }
      }
    },
    video: {
      score: 90,
      label: 'Video Responses',
      questions: 8,
      responses: [
        {
          title: 'Explaining the Trinity to a Parish Group',
          score: 90,
          duration: '4:32',
          audience: 'Parish adult formation group',
          dimensions: {
            content: 88,
            pastoral: 95,
            communication: 87,
            linguisticClarity: 85,
            eyeContact: 82,
            pacing: 88,
            contextualAwareness: 95
          },
          strengths: [
            'Warm and inviting pastoral tone',
            'Used accessible analogies effectively (water/steam/ice)',
            'Maintained theological precision while simplifying',
            'Excellent awareness of audience level'
          ],
          improvements: [
            'Could maintain more consistent eye contact with camera',
            'Some pacing variations - occasional rushed sections',
            'One analogy could have been developed more fully'
          ],
          transcript: `Good evening everyone. Tonight I want to talk with you about one of the most profound mysteries of our faith: the Holy Trinity. Now, I know this can seem complicated, but let me start with something we all experience.

Think about water - it can be liquid water, it can be steam, it can be ice. Three different forms, but it's all the same H2O, right? Now, the Trinity is infinitely more profound than this, but this gives us a glimpse of how one divine nature can exist in three distinct persons.

The Father, the Son, and the Holy Spirit - three persons, one God. This isn't just abstract theology. This tells us something beautiful about who God is. God is, at His very essence, a communion of love. The Father loves the Son, the Son loves the Father, and this love between them is so real, so powerful, that it is itself a person - the Holy Spirit.

And here's where it gets really personal for us: we're invited into this. Through baptism, we become part of this divine family. The same Spirit who is the love between the Father and the Son comes to dwell in us. That's why we pray "in the name of the Father, and of the Son, and of the Holy Spirit" - we're entering into this relationship.

Now, the Church took centuries to carefully articulate this mystery. The Councils of Nicaea and Constantinople gave us the language we still use today. They had to because people were getting confused, saying things like "Jesus is a little less than the Father" or "the Spirit is just a force, not a person." The Church said no - full equality, full divinity, three persons, one God.

So when you're struggling to understand the Trinity, remember: this is a mystery we'll spend eternity exploring. We're not meant to fully comprehend it now, but we can know it, experience it, live in it. Every time you make the sign of the cross, you're professing this faith. Every time you love someone selflessly, you're reflecting the Trinitarian love that created you.`,
          nativeLanguage: null,
          nativeTranscript: null,
          linguisticAnalysis: {
            wordCount: 342,
            averageSentenceLength: 14.2,
            complexSentences: 8,
            simpleSentences: 16,
            vocabularyLevel: 'Accessible with theological precision',
            readingLevel: 'Grade 10-12',
            rhetoricalDevices: [
              { device: 'Analogy', example: 'Water/steam/ice analogy for divine persons' },
              { device: 'Inclusive language', example: 'Use of "we" and "us" to engage audience' },
              { device: 'Direct address', example: 'Opening with "Good evening everyone"' },
              { device: 'Rhetorical question', example: 'Implied through accessible examples' }
            ],
            strengthsLinguistic: [
              'Excellent balance of accessibility and theological accuracy',
              'Progressive complexity: starts simple, builds to deeper concepts',
              'Effective use of transitional phrases ("Now", "And here\'s where", "So when")',
              'Strong conclusion that returns to practical application'
            ],
            areasForImprovementLinguistic: [
              'Could vary sentence structure more in middle section',
              'Some theological terms introduced without full unpacking (e.g., "Councils")',
              'Pacing could slow down in the historical section for better retention'
            ]
          }
        },
        {
          title: 'Pastoral Response to Moral Crisis',
          score: 92,
          duration: '5:15',
          audience: 'Individual counseling scenario (end-of-life care)',
          dimensions: {
            content: 90,
            pastoral: 98,
            communication: 88,
            linguisticClarity: 90,
            eyeContact: 85,
            pacing: 90,
            contextualAwareness: 98
          },
          strengths: [
            'Exceptional pastoral sensitivity to person in crisis',
            'Balanced Church teaching with compassion',
            'Appropriate theological depth for situation',
            'Strong eye contact conveying empathy'
          ],
          improvements: [
            'Could have referenced specific Magisterial documents',
            'Slight hesitation when addressing medical specifics'
          ],
          transcript: 'I can see how difficult this is for you and your family. First, I want you to know that the Church walks with you in this valley. The dignity of your mother\'s life doesn\'t diminish because she\'s suffering - in fact, the Church teaches us that all human life is sacred from conception to natural death...',
          nativeLanguage: null,
          nativeTranscript: null
        },
        {
          title: 'Teaching Christology to Youth',
          score: 88,
          duration: '3:45',
          audience: 'High school youth group',
          dimensions: {
            content: 85,
            pastoral: 92,
            communication: 87,
            linguisticClarity: 88,
            eyeContact: 84,
            pacing: 85,
            contextualAwareness: 92
          },
          strengths: [
            'Excellent adaptation of language for youth audience',
            'Used relevant contemporary examples',
            'Maintained theological accuracy while simplifying'
          ],
          improvements: [
            'Could slow down pacing in technical sections',
            'Some eye contact breaks when referencing notes',
            'Could engage more directly with potential youth objections'
          ],
          transcript: 'Okay guys, so we\'re talking about who Jesus really is. And here\'s the mind-blowing part: Jesus is fully God AND fully human at the same time. Not 50% God and 50% human - 100% both. I know that sounds impossible...',
          nativeLanguage: null,
          nativeTranscript: null
        }
      ]
    }
  },
  courseBreakdown: [
    {
      code: 'MBIB 520',
      name: 'Intro to Scriptural Theology',
      score: 85,
      status: 'benchmark',
      area: 'Scriptural Theology',
      questionsAssessed: 4,
      topics: [
        'Teaching on Divine Revelation and Scripture (Dei Verbum nos. 2-20)',
        'Benedict XVI\'s Verbum Domini (nos. 15-44)',
        'Historical-critical method: description, value, and limitations',
        'Synchronic approaches: narrative analysis and rhetorical analysis'
      ]
    },
    {
      code: 'MBIB 621',
      name: 'Old Testament',
      score: 78,
      status: 'needs-review',
      area: 'Scriptural Theology',
      questionsAssessed: 5,
      topics: [
        { name: 'OT canon: Hebrew and Christian canons, deuterocanonical books', score: 85, status: 'strong' },
        { name: 'Documentary Hypothesis (JEDP) and its application to Genesis 1-3', score: 65, status: 'weak' },
        { name: 'Deuteronomistic History and threefold division of Isaiah', score: 72, status: 'developing' },
        { name: 'Major OT events: exile, return, Second Temple, Maccabean Revolt', score: 88, status: 'strong' },
        { name: 'Geography: Alexandria, Babylon, Damascus, Jerusalem, Nineveh, Samaria', score: 80, status: 'solid' }
      ]
    },
    {
      code: 'MBIB 622',
      name: 'New Testament',
      score: 88,
      status: 'benchmark',
      area: 'Scriptural Theology',
      questionsAssessed: 5,
      topics: [
        'Two-source theory on Synoptic Gospels',
        'Groups in Second Temple Judaism: Sadducees, Pharisees, Essenes, Zealots',
        'Uniqueness of each Evangelist\'s portrait of Jesus',
        'Pauline corpus: Romans-Galatians, Corinthians, Hebrews',
        'Geography: Antioch, Corinth, Ephesus, Jerusalem, Philippi, Rome'
      ]
    },
    {
      code: 'MTHY 500',
      name: 'Intro to Systematic Theology',
      score: 82,
      status: 'benchmark',
      area: 'Systematic Theology',
      questionsAssessed: 4,
      topics: [
        'Role of systematic theology in present cultural context',
        'Early ecumenical councils: Nicaea I, Constantinople I, Ephesus, Chalcedon',
        'Major dogmatic teachings: original sin, papal infallibility, Marian dogmas',
        'Vatican II Lumen Gentium (1964)'
      ]
    },
    {
      code: 'MTHY 515',
      name: 'Trinity and Christology',
      score: 92,
      status: 'excellent',
      area: 'Systematic Theology',
      questionsAssessed: 6,
      topics: [
        'Classical divine attributes: omniscience, omnipotence, immutability, simplicity',
        'Development of Trinitarian theology at Nicaea I and Constantinople I',
        'Christology at Ephesus and Chalcedon',
        'Antiochene and Alexandrian Fathers',
        'Pope Leo the Great\'s Tome (449)',
        'Relations between the three Persons of the Trinity'
      ]
    },
    {
      code: 'MTHY 545',
      name: 'Ecclesiology and Sacraments',
      score: 87,
      status: 'benchmark',
      area: 'Systematic Theology',
      questionsAssessed: 5,
      topics: [
        'The seven Sacraments: matter, form, minister, effects',
        'Eucharistic theology and Real Presence',
        'Sacrament of Penance: perfect and imperfect contrition',
        'Marriage and Holy Orders: uniqueness and ecclesial enrichment',
        'Distinction between sacraments and sacramentals'
      ]
    },
    {
      code: 'MTHY 645',
      name: 'Pneumatology and Grace',
      score: 84,
      status: 'benchmark',
      area: 'Systematic Theology',
      questionsAssessed: 4,
      topics: [
        'God\'s relationship to creation: transcendence and immanence',
        'Analogy of being and human capacity to know God',
        'Humans created in image of God: connection to Trinity',
        'Nature and grace: distinctions and Church affirmations'
      ]
    },
    {
      code: 'MTHY 541',
      name: 'Foundations of Moral Theology',
      score: 75,
      status: 'needs-review',
      area: 'Moral Theology',
      questionsAssessed: 6,
      topics: [
        { name: 'Human beings as moral agents: reason, will, freedom', score: 82, status: 'solid' },
        { name: 'Theological and cardinal virtues', score: 78, status: 'developing' },
        { name: 'Moral law: divine law, natural law, positive law', score: 68, status: 'weak' },
        { name: 'Sources of morality: ends, means, circumstances', score: 70, status: 'developing' },
        { name: 'Principle of double effect', score: 65, status: 'weak' },
        { name: 'Veritatis Splendor: freedom, conscience, intrinsically evil acts', score: 87, status: 'strong' }
      ]
    },
    {
      code: 'MTHY 650',
      name: 'Catholic Social Teaching',
      score: 88,
      status: 'benchmark',
      area: 'Moral Theology',
      questionsAssessed: 5,
      topics: [
        'Biblical foundations for social justice teachings',
        'Rerum Novarum, Quadragesimo Anno, Mater et Magistra',
        'Pacem in Terris, Populorum Progressio',
        'John Paul II: Laborem Exercens, Solicitudo Rei Socialis, Centesimus Annus',
        'Benedict XVI: Caritas in Veritate; Francis: Laudato Si'
      ]
    },
    {
      code: 'MTHY 800',
      name: 'Theological Anthropology',
      score: 90,
      status: 'excellent',
      area: 'Systematic Theology',
      questionsAssessed: 5,
      topics: [
        'Two ends of marriage and magisterial teachings',
        'Gaudium et Spes and Humanae Vitae',
        'The virtue of chastity and Catholic sexual ethics',
        'Ethical questions: abortion, euthanasia, stem-cell research, end of life care',
        'Material and formal cooperation in evil'
      ]
    },
    {
      code: 'MHIS 550',
      name: 'History of Christianity',
      score: 86,
      status: 'benchmark',
      area: 'Historical Theology',
      questionsAssessed: 4,
      topics: [
        'Chronological development of Christological councils',
        'Ecumenical councils: Nicaea through Chalcedon',
        'Historical figures and theological controversies',
        'Development of doctrine and Church history methodology'
      ]
    }
  ],
  theologicalAreas: [
    { name: 'Scriptural Theology', score: 84, courses: 3, color: 'bg-blue-500' },
    { name: 'Systematic Theology', score: 87, courses: 5, color: 'bg-purple-500' },
    { name: 'Moral Theology', score: 82, courses: 2, color: 'bg-green-500' },
    { name: 'Historical Theology', score: 86, courses: 1, color: 'bg-amber-500' }
  ],
  strengths: [
    'Demonstrated exceptional understanding of Trinitarian and Christological doctrine',
    'Excellent pastoral sensitivity in addressing contemporary theological challenges',
    'Strong integration of Scripture and Tradition in theological reasoning',
    'Effective communication of complex theological concepts to diverse audiences'
  ],
  areasForGrowth: [
    'Deepen engagement with moral theological frameworks, particularly in bioethics',
    'Strengthen knowledge of Old Testament historical-critical methods',
    'Practice more concise responses while maintaining theological depth',
    'Integrate more patristic sources in systematic theology responses'
  ],
  feedback: [
    {
      question: 'Written Essay: Incarnation and Redemption',
      score: 88,
      strengths: ['Sophisticated engagement with patristic and scholastic sources', 'Clear thesis with well-structured argumentation', 'Excellent pastoral application'],
      improvements: ['Could integrate more contemporary theological voices', 'Some citations needed proper formatting']
    },
    {
      question: 'Objective: Christological Councils',
      score: 92,
      strengths: ['Accurate knowledge of historical development', 'Ability to distinguish subtle theological differences'],
      improvements: ['Minor confusion on dating of Council of Ephesus']
    },
    {
      question: 'Video: Explaining Trinity to Parish Group',
      score: 90,
      strengths: ['Warm and inviting pastoral tone', 'Used accessible analogies effectively', 'Maintained theological precision'],
      improvements: ['Could maintain more consistent eye contact', 'Some pacing could be improved']
    }
  ],
  cohortComparison: {
    userPercentile: 78,
    averageScore: 82,
    topPerformingArea: 'Trinity and Christology',
    needsAttentionArea: 'Foundations of Moral Theology'
  }
};

export default function StudentReport() {
  const navigate = useNavigate();
  const dimensions = Object.values(reportData.dimensions);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')} className="hover:bg-slate-100">
                <Home className="h-6 w-6" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-1">Assessment Report</h1>
                <p className="text-lg text-slate-600">{reportData.assessment}</p>
              </div>
            </div>
            <Badge className="bg-green-600 text-white border-green-700 px-4 py-2 text-base">
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Completed {new Date(reportData.completedDate).toLocaleDateString()}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Overall Score Card - Enhanced Visual Design */}
        <Card className="mb-8 border-2 border-green-200 bg-gradient-to-br from-emerald-50 via-white to-blue-50 shadow-lg">
          <CardContent className="pt-8 pb-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-xl ring-4 ring-green-100">
                    <span className="text-4xl font-bold text-white">{reportData.overallScore}%</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center shadow-lg">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">
                    Comprehensive Exam Results
                  </h2>
                  <p className="text-lg text-slate-700 mb-3">
                    {reportData.retakeRequired
                      ? '⚠️ Remediation plan required'
                      : '✓ Strong performance across all dimensions'}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-sm">
                      <Award className="h-4 w-4 text-amber-500" />
                      <span className="text-sm font-medium text-slate-700">
                        Top 22% of cohort
                      </span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      No Retake Required
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Mini Stats Bar */}
            <div className="mt-6 pt-6 border-t-2 border-slate-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-5 bg-white rounded-lg shadow-md border-2 border-blue-200 hover:shadow-lg transition-shadow">
                  <p className="text-4xl font-bold text-blue-600">{reportData.assessmentMethods.objective.score}%</p>
                  <p className="text-sm text-slate-700 mt-2 font-medium">Objective Exam</p>
                </div>
                <div className="text-center p-5 bg-white rounded-lg shadow-md border-2 border-purple-200 hover:shadow-lg transition-shadow">
                  <p className="text-4xl font-bold text-purple-600">{reportData.assessmentMethods.video.score}%</p>
                  <p className="text-sm text-slate-700 mt-2 font-medium">Video Responses</p>
                </div>
                <div className="text-center p-5 bg-white rounded-lg shadow-md border-2 border-green-200 hover:shadow-lg transition-shadow">
                  <p className="text-4xl font-bold text-green-600">{reportData.assessmentMethods.written.score}%</p>
                  <p className="text-sm text-slate-700 mt-2 font-medium">Written Essays</p>
                </div>
                <div className="text-center p-5 bg-white rounded-lg shadow-md border-2 border-amber-200 hover:shadow-lg transition-shadow">
                  <p className="text-4xl font-bold text-amber-600">{reportData.cohortComparison.userPercentile}th</p>
                  <p className="text-sm text-slate-700 mt-2 font-medium">Percentile</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gateway Criteria — Checked Before Performance */}
        <Card className="mb-8 border-2 border-emerald-200 bg-gradient-to-r from-emerald-50/50 to-green-50/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg text-emerald-900">Gateway Criteria: PASS</CardTitle>
                <CardDescription className="text-emerald-700">Non-negotiable orthodoxy requirements verified before performance scoring</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-sm font-medium">Doctrinal Accuracy</div>
                  <div className="text-xs text-slate-500">No errors in Church teaching detected</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-sm font-medium">Orthodoxy</div>
                  <div className="text-xs text-slate-500">All responses consistent with Magisterium</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-sm font-medium">Sacramental Integrity</div>
                  <div className="text-xs text-slate-500">No misrepresentation of sacramental theology</div>
                </div>
              </div>
            </div>
            <p className="text-xs text-emerald-700 mt-3">Gateway criteria are binary (pass/concern). All gateway criteria must pass before performance dimensions are evaluated. If a concern is detected, the assessment is flagged for immediate faculty review.</p>
          </CardContent>
        </Card>

        {/* Multi-Dimensional Breakdown */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Performance Assessment</h2>
          <div className="space-y-4">
            {dimensions.map((dim) => {
              const Icon = dim.icon;
              // Determine rubric level with stage-contextualized benchmarks
              // Configuration II stage benchmark is 80% (lower than program-level 85%)
              const stageBenchmark = 80; // Configuration II benchmark
              const programBenchmark = 85;
              const getRubricLevel = (score: number) => {
                if (score >= 90) return { level: 'Excellent', desc: 'Demonstrates outstanding mastery', color: 'text-green-700', bgColor: 'bg-green-50', benchmark: 'Above Benchmark' };
                if (score >= programBenchmark) return { level: 'Good', desc: 'Meets program benchmark', color: 'text-blue-700', bgColor: 'bg-blue-50', benchmark: 'At Program Benchmark' };
                if (score >= stageBenchmark) return { level: 'Developing', desc: 'Meets stage benchmark, growing toward program level', color: 'text-cyan-700', bgColor: 'bg-cyan-50', benchmark: 'At Stage Benchmark' };
                if (score >= 75) return { level: 'Limited', desc: 'Below stage benchmark — attention needed', color: 'text-amber-700', bgColor: 'bg-amber-50', benchmark: 'Below Stage Benchmark' };
                return { level: 'Below Standard', desc: 'Requires significant improvement', color: 'text-red-700', bgColor: 'bg-red-50', benchmark: 'Below Stage Benchmark' };
              };

              const rubric = getRubricLevel(dim.score);

              return (
                <Accordion key={dim.label} type="single" collapsible>
                  <AccordionItem value="dimension" className={`border-2 ${dim.borderColor} rounded-lg shadow-lg`}>
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 ${dim.bgColor} rounded-lg flex items-center justify-center shadow-md`}>
                            <Icon className={`h-8 w-8 ${dim.color}`} />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-bold text-slate-900">{dim.label}</h3>
                            <p className="text-sm text-slate-600">Click to view rubric and interpretation</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-5xl font-bold">{dim.score}%</div>
                          <Badge className={`mt-2 ${rubric.bgColor} ${rubric.color} border-0`}>
                            {rubric.benchmark}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-6 pt-4">
                        {/* Score Interpretation */}
                        <div className={`p-5 rounded-lg border-2 ${rubric.bgColor} border-${rubric.color.replace('text-', '')}`}>
                          <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                            <Award className={`h-5 w-5 ${rubric.color}`} />
                            Your Performance: {rubric.level}
                          </h4>
                          <p className="text-base mb-3 font-semibold">
                            Your score of <strong>{dim.score}%</strong> is rated as <strong>"{rubric.level}"</strong> ({rubric.benchmark}).
                          </p>
                          <p className="text-base mb-4 leading-relaxed text-slate-700">
                            {dim.reasoning}
                          </p>

                          {/* Evidence Points */}
                          <div className="mt-4 p-4 bg-white rounded-lg border-2 border-slate-200">
                            <h5 className="font-bold text-sm mb-3 text-slate-900">Why you received this score:</h5>
                            <ul className="space-y-2">
                              {dim.evidence.map((item: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                                  <span className={`${rubric.color} font-bold mt-0.5`}>•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Rubric Details */}
                        <div className="space-y-3">
                          <h4 className="font-bold text-lg">Assessment Rubric</h4>
                          <p className="text-base text-slate-700 mb-4">
                            {dim.label === 'SLO-1: Theological Content' && "This dimension assesses your level of knowledge and understanding of church teaching and theology. It measures your ability to express competent understanding of Catholic theology including Scripture, systematic theology, moral theology, and historical theology."}
                            {dim.label === 'SLO-2: Pastoral Sensitivity' && "This dimension assesses your ability to connect theological content with pastoral situations. It measures how well you demonstrate pastoral awareness, sensitivity to context, and appropriate application of theological concepts in ministry settings."}
                            {dim.label === 'SLO-3: Communication' && "This dimension assesses your ability to communicate theological concepts effectively. It measures presentation skills, logical organization, contextual awareness, and your ability to engage diverse audiences while maintaining theological accuracy."}
                          </p>

                          <div className="grid gap-3">
                            <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg">
                              <div className="flex items-start gap-2">
                                <Badge className="bg-green-600 text-white">100-90</Badge>
                                <div>
                                  <p className="font-bold text-green-900">Excellent</p>
                                  <p className="text-sm text-green-800 mt-1">
                                    {dim.label === 'SLO-1: Theological Content' && "Demonstrates strong, competent understanding and appropriation. Content is correct with awareness of complexities and nuances. Integrates multiple sources effectively."}
                                    {dim.label === 'SLO-2: Pastoral Sensitivity' && "Effective and compelling connection of theology with pastoral situations. Demonstrates thorough understanding of context. Content well-aligned with situation. Fully conveys nuances and complexities."}
                                    {dim.label === 'SLO-3: Communication' && "Well-organized and easy to follow. Appropriate content depth with precise evidence. Sources properly referenced. Reflects critical reflection and discernment. Insightful and creative."}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
                              <div className="flex items-start gap-2">
                                <Badge className="bg-blue-600 text-white">89-85</Badge>
                                <div>
                                  <p className="font-bold text-blue-900">Good (Benchmark)</p>
                                  <p className="text-sm text-blue-800 mt-1">
                                    {dim.label === 'SLO-1: Theological Content' && "Demonstrates solid understanding of key concepts. Content generally accurate with good integration of sources. Shows awareness of main theological perspectives."}
                                    {dim.label === 'SLO-2: Pastoral Sensitivity' && "Appropriate connection of theology to pastoral context. Sound understanding of situation. Content appropriate to setting. Considers relevant nuances and complexities."}
                                    {dim.label === 'SLO-3: Communication' && "Addresses topic clearly though some organizational distractions. Evidence and support present. Awareness of appropriate sources. Conveys differing perspectives adequately."}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-lg">
                              <div className="flex items-start gap-2">
                                <Badge className="bg-amber-600 text-white">84-75</Badge>
                                <div>
                                  <p className="font-bold text-amber-900">Limited</p>
                                  <p className="text-sm text-amber-800 mt-1">
                                    {dim.label === 'SLO-1: Theological Content' && "Understanding present but incomplete. Some inaccuracies or gaps in content. Limited integration of sources. Misses key nuances or complexities."}
                                    {dim.label === 'SLO-2: Pastoral Sensitivity' && "Struggles to connect theology with pastoral context. Incomplete understanding of situation. Content not well-aligned. Does not adequately address complexities."}
                                    {dim.label === 'SLO-3: Communication' && "Takes effort to follow. Insufficient content depth. Limited evidence of appropriate sources. Makes limited reference to complexities."}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="p-4 bg-red-50 border-2 border-red-300 rounded-lg">
                              <div className="flex items-start gap-2">
                                <Badge className="bg-red-600 text-white">74-60</Badge>
                                <div>
                                  <p className="font-bold text-red-900">Below Standard</p>
                                  <p className="text-sm text-red-800 mt-1">
                                    {dim.label === 'SLO-1: Theological Content' && "Significant gaps or errors in understanding. Theological content inaccurate or incomplete. Minimal use of appropriate sources. Shows lack of depth."}
                                    {dim.label === 'SLO-2: Pastoral Sensitivity' && "Lacks coherent insights on theological application. Pastoral situation poorly understood. Content poorly aligned. Complexities not considered or treated inappropriately."}
                                    {dim.label === 'SLO-3: Communication' && "Disorganized presentation. Absence of supporting detail or relevance. Almost no reference to sources. No engagement with complexities."}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Stage-Contextualized Benchmark Explanation */}
                        <div className="p-5 bg-slate-100 rounded-lg border-2 border-slate-300">
                          <h4 className="font-bold text-base mb-2">Stage-Contextualized Benchmarks</h4>
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div className="p-3 bg-white rounded-lg border">
                              <div className="text-xs text-slate-500 uppercase font-semibold">Your Stage</div>
                              <div className="text-lg font-bold text-blue-700">Configuration II</div>
                              <div className="text-sm text-slate-600">Stage benchmark: <strong>80%</strong></div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border">
                              <div className="text-xs text-slate-500 uppercase font-semibold">Program Level</div>
                              <div className="text-lg font-bold text-slate-700">MATS Graduation</div>
                              <div className="text-sm text-slate-600">Program benchmark: <strong>85%</strong></div>
                            </div>
                          </div>
                          <p className="text-sm text-slate-700">
                            As a Configuration II seminarian, your current stage benchmark is <strong>80%</strong>. The program-level graduation benchmark is <strong>85%</strong>. Scores between 80-84% indicate you are on track for your formation stage with room to grow toward the program standard.
                          </p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              );
            })}
          </div>
        </div>

        {/* Assessment Method Breakdown */}
        <Card className="mb-8 border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl font-bold">
              Performance by Assessment Method
            </CardTitle>
            <CardDescription className="text-base">
              Your scores across different evaluation formats. Click each method to view detailed responses and feedback.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {Object.values(reportData.assessmentMethods).map((method, idx) => (
                <div key={idx} className="p-6 bg-gradient-to-br from-white to-slate-50 rounded-lg border-2 border-slate-300 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-base font-bold text-slate-800">{method.label}</span>
                    <Badge variant="outline" className="text-sm px-3 py-1">{method.questions} questions</Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-slate-900">{method.score}%</span>
                  </div>
                  <Progress value={method.score} className="h-3 mt-3" />
                </div>
              ))}
            </div>

            {/* Detailed Breakdown Accordions */}
            <Accordion type="single" collapsible className="space-y-4">
              {/* Written Responses */}
              <AccordionItem value="written" className="border-2 border-purple-200 rounded-lg bg-purple-50">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-slate-900">Written Assessment Responses</h3>
                      <p className="text-sm text-slate-600 mt-1">3 essay responses • Click to view detailed feedback</p>
                    </div>
                    <div className="text-4xl font-bold text-purple-600">82%</div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4 pt-4">
                    {reportData.assessmentMethods.written.responses.map((response: any, idx: number) => (
                      <Card key={idx} className="border-2 border-slate-200">
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <CardTitle className="text-lg">{response.title}</CardTitle>
                            <Badge className="bg-purple-600 text-white">{response.score}%</Badge>
                          </div>
                          {/* Dimension Scores */}
                          <div className="grid grid-cols-3 gap-3 mt-4">
                            <div className="text-center p-3 bg-blue-50 rounded border">
                              <p className="text-xs font-medium text-slate-600">Content</p>
                              <p className="text-2xl font-bold text-blue-600">{response.dimensions.content}%</p>
                            </div>
                            <div className="text-center p-3 bg-rose-50 rounded border">
                              <p className="text-xs font-medium text-slate-600">Pastoral</p>
                              <p className="text-2xl font-bold text-rose-600">{response.dimensions.pastoral}%</p>
                            </div>
                            <div className="text-center p-3 bg-purple-50 rounded border">
                              <p className="text-xs font-medium text-slate-600">Communication</p>
                              <p className="text-2xl font-bold text-purple-600">{response.dimensions.communication}%</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                              <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4" />
                                Strengths
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                                {response.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                              </ul>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                              <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                Areas for Improvement
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-amber-800">
                                {response.improvements.map((imp: string, i: number) => <li key={i}>{imp}</li>)}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Objective Exam */}
              <AccordionItem value="objective" className="border-2 border-blue-200 rounded-lg bg-blue-50">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-slate-900">Objective Exam</h3>
                      <p className="text-sm text-slate-600 mt-1">25 multiple choice questions • Click to view breakdown by area</p>
                    </div>
                    <div className="text-4xl font-bold text-blue-600">88%</div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-3 pt-4">
                    <p className="text-sm text-slate-600 mb-4">
                      Your performance on objective questions broken down by theological area:
                    </p>
                    {Object.values(reportData.assessmentMethods.objective.breakdown).map((area: any, idx: number) => (
                      <div key={idx} className="p-4 bg-white rounded-lg border-2 border-slate-200">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="font-bold text-slate-900">{area.label}</p>
                            <p className="text-sm text-slate-600">{area.questions} questions</p>
                          </div>
                          <div className="text-3xl font-bold text-blue-600">{area.score}%</div>
                        </div>
                        <Progress value={area.score} className="h-3" />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Video Responses - with detailed communication/pastoral breakdown */}
              <AccordionItem value="video" className="border-2 border-green-200 rounded-lg bg-green-50">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-slate-900">Video Responses</h3>
                      <p className="text-sm text-slate-600 mt-1">8 pastoral scenarios • Click to view detailed communication and pastoral analysis</p>
                    </div>
                    <div className="text-4xl font-bold text-green-600">90%</div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-6 pt-4">
                    <p className="text-sm text-slate-600">
                      Sample video responses with detailed rubric scoring for communication skills and pastoral sensitivity:
                    </p>
                    {reportData.assessmentMethods.video.responses.slice(0, 3).map((video: any, idx: number) => (
                      <Card key={idx} className="border-2 border-slate-200">
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg">{video.title}</CardTitle>
                              <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                                <span>⏱️ {video.duration}</span>
                                <span>👥 {video.audience}</span>
                              </div>
                            </div>
                            <Badge className="bg-green-600 text-white text-base px-3 py-1">{video.score}%</Badge>
                          </div>

                          {/* Multi-dimensional Scoring Grid */}
                          <div className="mt-4 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
                            <h4 className="font-bold text-sm mb-3">Detailed Rubric Scores</h4>
                            <div className="grid grid-cols-3 gap-3 mb-3">
                              <div className="text-center p-2 bg-blue-50 rounded border">
                                <p className="text-xs font-medium text-slate-600">Content</p>
                                <p className="text-xl font-bold text-blue-600">{video.dimensions.content}%</p>
                              </div>
                              <div className="text-center p-2 bg-rose-50 rounded border">
                                <p className="text-xs font-medium text-slate-600">Pastoral</p>
                                <p className="text-xl font-bold text-rose-600">{video.dimensions.pastoral}%</p>
                              </div>
                              <div className="text-center p-2 bg-purple-50 rounded border">
                                <p className="text-xs font-medium text-slate-600">Communication</p>
                                <p className="text-xl font-bold text-purple-600">{video.dimensions.communication}%</p>
                              </div>
                            </div>

                            {/* Communication Sub-skills */}
                            <div className="pt-3 border-t">
                              <h5 className="text-xs font-bold text-slate-700 mb-2">Communication Skills Breakdown:</h5>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="flex items-center justify-between bg-white p-2 rounded">
                                  <span className="text-slate-600">Linguistic Clarity</span>
                                  <span className="font-bold">{video.dimensions.linguisticClarity}%</span>
                                </div>
                                <div className="flex items-center justify-between bg-white p-2 rounded">
                                  <span className="text-slate-600">Eye Contact</span>
                                  <span className="font-bold">{video.dimensions.eyeContact}%</span>
                                </div>
                                <div className="flex items-center justify-between bg-white p-2 rounded">
                                  <span className="text-slate-600">Pacing</span>
                                  <span className="font-bold">{video.dimensions.pacing}%</span>
                                </div>
                                <div className="flex items-center justify-between bg-white p-2 rounded">
                                  <span className="text-slate-600">Contextual Awareness</span>
                                  <span className="font-bold">{video.dimensions.contextualAwareness}%</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {/* Transcript Preview */}
                            <div className="p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
                              <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                                <MessageSquare className="h-4 w-4" />
                                Response Transcript (Preview)
                              </h4>
                              <p className="text-sm text-slate-700 italic">&ldquo;{video.transcript}&rdquo;</p>
                              <Button variant="link" size="sm" className="mt-2 p-0 h-auto text-blue-600">
                                View full linguistic analysis →
                              </Button>
                            </div>

                            {/* Feedback */}
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                              <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4" />
                                Strengths
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                                {video.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                              </ul>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                              <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                Areas for Improvement
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-amber-800">
                                {video.improvements.map((imp: string, i: number) => <li key={i}>{imp}</li>)}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Theological Areas Breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Performance by Theological Area</CardTitle>
            <CardDescription>Your mastery across major theological disciplines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.theologicalAreas.map((area, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${area.color}`} />
                      <span className="font-medium text-slate-900">{area.name}</span>
                      <Badge variant="secondary" className="text-xs">{area.courses} courses</Badge>
                    </div>
                    <span className="text-xl font-bold text-slate-900">{area.score}%</span>
                  </div>
                  <div className="relative">
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${area.color} transition-all duration-500`}
                        style={{ width: `${area.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Course-by-Course Breakdown */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Course-by-Course Performance</h2>
          <p className="text-base text-slate-600 mb-6">
            Click on any course to view the specific topics and learning outcomes assessed
          </p>

          <Accordion type="single" collapsible className="space-y-3">
            {reportData.courseBreakdown.map((course, idx) => {
              const statusConfig = {
                excellent: { color: 'bg-green-500', label: 'Excellent', textColor: 'text-green-700', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
                benchmark: { color: 'bg-blue-500', label: 'At Benchmark', textColor: 'text-blue-700', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
                'needs-review': { color: 'bg-amber-500', label: 'Needs Review', textColor: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' }
              };
              const status = statusConfig[course.status as keyof typeof statusConfig];

              return (
                <AccordionItem key={idx} value={`course-${idx}`} className={`rounded-lg border-2 ${status.borderColor} ${status.bgColor} shadow-md`}>
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-bold text-lg text-slate-900">{course.code}</span>
                          <Badge variant="outline" className="text-sm px-2 py-1">{course.area}</Badge>
                          <Badge className={`text-sm ${status.bgColor} ${status.textColor} border-0`}>
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-base text-slate-700 font-medium">{course.name}</p>
                        <p className="text-sm text-slate-600 mt-1">{course.questionsAssessed} questions assessed • Click to view topics</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-4xl font-bold text-slate-900">{course.score}%</div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 pt-4">
                      {/* Progress Bar */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">Performance</span>
                          <span className="text-sm font-bold">{course.score}%</span>
                        </div>
                        <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${status.color} transition-all duration-500`}
                            style={{ width: `${course.score}%` }}
                          />
                        </div>
                      </div>

                      {/* Score Interpretation */}
                      <div className={`p-5 rounded-lg border-2 ${status.borderColor}`}>
                        <h4 className="font-bold text-base mb-3 flex items-center gap-2">
                          <AlertCircle className={`h-5 w-5 ${status.textColor}`} />
                          What does this score mean?
                        </h4>
                        <p className="text-base text-slate-700 mb-2">
                          You scored <strong>{course.score}%</strong> on questions related to {course.code}: {course.name}.
                        </p>
                        <p className="text-base text-slate-700">
                          {course.status === 'excellent' && "This is an excellent score that exceeds program expectations. Your performance demonstrates outstanding mastery of this subject area."}
                          {course.status === 'benchmark' && "This score meets the program benchmark, indicating solid competency in this subject area. You have demonstrated the expected level of understanding for this course content."}
                          {course.status === 'needs-review' && "This score falls below the program benchmark of 85%, suggesting areas where additional study and review would be beneficial. The topics listed below can help guide your continued learning in this area."}
                        </p>
                      </div>

                      {/* Topics and Learning Outcomes */}
                      <div className="p-5 bg-white rounded-lg border-2 border-slate-300">
                        <h4 className="font-bold text-base mb-3 flex items-center gap-2">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                          Topics and Learning Outcomes Assessed
                        </h4>
                        <p className="text-sm text-slate-600 mb-4">
                          {typeof course.topics[0] === 'object' && 'score' in course.topics[0]
                            ? 'The following shows your performance on each specific topic area. This granular breakdown helps identify exactly where to focus your continued study:'
                            : 'The following topics, themes, and sources were assessed in questions for this course:'}
                        </p>
                        <ul className="space-y-3">
                          {course.topics.map((topic: any, topicIdx: number) => {
                            if (typeof topic === 'object' && 'score' in topic) {
                              // Granular scoring available
                              const topicStatusConfig = {
                                strong: { color: 'bg-green-500', label: 'Strong', textColor: 'text-green-700', bgColor: 'bg-green-50', borderColor: 'border-green-300' },
                                solid: { color: 'bg-blue-500', label: 'Solid', textColor: 'text-blue-700', bgColor: 'bg-blue-50', borderColor: 'border-blue-300' },
                                developing: { color: 'bg-amber-500', label: 'Developing', textColor: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-300' },
                                weak: { color: 'bg-red-500', label: 'Needs Focus', textColor: 'text-red-700', bgColor: 'bg-red-50', borderColor: 'border-red-300' }
                              };
                              const topicStatus = topicStatusConfig[topic.status as keyof typeof topicStatusConfig];

                              return (
                                <li key={topicIdx} className={`p-4 rounded-lg border-2 ${topicStatus.borderColor} ${topicStatus.bgColor}`}>
                                  <div className="flex items-start justify-between gap-4 mb-2">
                                    <span className="text-sm font-medium text-slate-900 flex-1">{topic.name}</span>
                                    <div className="flex items-center gap-2">
                                      <Badge className={`${topicStatus.bgColor} ${topicStatus.textColor} border-0 text-xs`}>
                                        {topicStatus.label}
                                      </Badge>
                                      <span className="text-lg font-bold text-slate-900">{topic.score}%</span>
                                    </div>
                                  </div>
                                  <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full ${topicStatus.color} transition-all duration-500`}
                                      style={{ width: `${topic.score}%` }}
                                    />
                                  </div>
                                  {topic.status === 'weak' && (
                                    <p className="text-xs text-red-700 mt-2 font-medium">
                                      📌 Priority area for remediation
                                    </p>
                                  )}
                                </li>
                              );
                            } else {
                              // Simple topic list (string)
                              return (
                                <li key={topicIdx} className="flex items-start gap-3 text-base text-slate-700">
                                  <span className="text-blue-600 font-bold mt-1">•</span>
                                  <span>{topic}</span>
                                </li>
                              );
                            }
                          })}
                        </ul>
                      </div>

                      {/* Recommendations */}
                      {course.status === 'needs-review' && (
                        <div className="p-5 bg-amber-50 rounded-lg border-2 border-amber-300">
                          <h4 className="font-bold text-base mb-2 flex items-center gap-2 text-amber-900">
                            <TrendingUp className="h-5 w-5" />
                            Recommended Actions
                          </h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-amber-800">
                            <li>Review course materials and readings related to the topics listed above</li>
                            <li>Schedule a consultation with your academic advisor or course instructor</li>
                            <li>Consider additional reading or study resources for this subject area</li>
                            <li>This area will be prioritized in your personalized growth plan</li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>

        {/* Detailed Feedback Tabs */}
        <Tabs defaultValue="feedback" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="feedback">Question Feedback</TabsTrigger>
            <TabsTrigger value="linguistic">Linguistic Analysis</TabsTrigger>
            <TabsTrigger value="insights">Strengths & Growth</TabsTrigger>
          </TabsList>

          {/* Detailed Feedback */}
          <TabsContent value="feedback" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Question-by-Question Breakdown</CardTitle>
                <CardDescription>
                  Detailed evaluation of each response with AI-generated feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {reportData.feedback.map((item, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`}>
                      <AccordionTrigger>
                        <div className="flex items-center justify-between w-full pr-4">
                          <span className="font-medium">{item.question}</span>
                          <Badge variant="secondary">{item.score}%</Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-start gap-2 mb-2">
                              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                              <h4 className="font-semibold text-green-900">Strengths</h4>
                            </div>
                            <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                              {item.strengths.map((strength, i) => (
                                <li key={i}>{strength}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                            <div className="flex items-start gap-2 mb-2">
                              <TrendingUp className="h-5 w-5 text-amber-600 mt-0.5" />
                              <h4 className="font-semibold text-amber-900">Areas for Improvement</h4>
                            </div>
                            <ul className="list-disc list-inside space-y-1 text-sm text-amber-800">
                              {item.improvements.map((improvement, i) => (
                                <li key={i}>{improvement}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Linguistic Analysis */}
          <TabsContent value="linguistic" className="space-y-6">
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-white">
                <CardTitle className="text-2xl font-bold">Linguistic Analysis: Video Responses</CardTitle>
                <CardDescription className="text-base">
                  Detailed linguistic and rhetorical analysis of your video responses, including full transcripts,
                  native language transcripts (where applicable), and AI-evaluated communication metrics.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {reportData.assessmentMethods.video.responses
                  .filter((v: any) => v.linguisticAnalysis)
                  .map((video: any, idx: number) => (
                    <Card key={idx} className="mb-6 border-2 border-slate-300">
                      <CardHeader className="bg-gradient-to-br from-slate-50 to-white border-b-2">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <CardTitle className="text-xl mb-2">{video.title}</CardTitle>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span>⏱️ {video.duration}</span>
                              <span>👥 {video.audience}</span>
                              <span>📊 Overall Score: <strong>{video.score}%</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Linguistic Metrics */}
                        <div className="grid grid-cols-4 gap-3 mt-4">
                          <div className="text-center p-3 bg-white rounded-lg border-2 border-blue-200">
                            <p className="text-2xl font-bold text-blue-600">{video.linguisticAnalysis.wordCount}</p>
                            <p className="text-xs text-slate-600 mt-1">Words</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg border-2 border-purple-200">
                            <p className="text-2xl font-bold text-purple-600">{video.linguisticAnalysis.averageSentenceLength}</p>
                            <p className="text-xs text-slate-600 mt-1">Avg Sentence</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg border-2 border-green-200">
                            <p className="text-2xl font-bold text-green-600">{video.dimensions.linguisticClarity}%</p>
                            <p className="text-xs text-slate-600 mt-1">Clarity</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg border-2 border-amber-200">
                            <p className="text-sm font-bold text-amber-600">{video.linguisticAnalysis.readingLevel}</p>
                            <p className="text-xs text-slate-600 mt-1">Reading Level</p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="pt-6 space-y-6">
                        {/* Full Transcript */}
                        <div className="p-5 bg-slate-50 rounded-lg border-2 border-slate-200">
                          <div className="flex items-center gap-2 mb-4">
                            <MessageSquare className="h-5 w-5 text-blue-600" />
                            <h3 className="font-bold text-lg">Full English Transcript</h3>
                          </div>
                          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line font-serif italic">
                            {video.transcript}
                          </div>
                        </div>

                        {/* Native Language Transcript (if applicable) */}
                        {video.nativeLanguage && video.nativeTranscript && (
                          <div className="p-5 bg-amber-50 rounded-lg border-2 border-amber-200">
                            <div className="flex items-center gap-2 mb-4">
                              <MessageSquare className="h-5 w-5 text-amber-600" />
                              <h3 className="font-bold text-lg">Original {video.nativeLanguage} Transcript</h3>
                            </div>
                            <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line font-serif italic">
                              {video.nativeTranscript}
                            </div>
                            <div className="mt-4 p-3 bg-white rounded border-2 border-amber-300">
                              <p className="text-xs text-amber-900 font-medium">
                                <strong>Note:</strong> Translation accuracy and cross-linguistic communication effectiveness
                                are factored into your linguistic clarity score.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* AI Rubric Evaluation */}
                        <div className="p-5 bg-blue-50 rounded-lg border-2 border-blue-300">
                          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-blue-600" />
                            AI Linguistic Evaluation
                          </h3>

                          <div className="space-y-4">
                            {/* Sentence Complexity */}
                            <div className="bg-white p-4 rounded-lg border">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-slate-900">Sentence Complexity</span>
                                <span className="text-sm text-slate-600">
                                  {video.linguisticAnalysis.complexSentences} complex / {video.linguisticAnalysis.simpleSentences} simple
                                </span>
                              </div>
                              <Progress
                                value={(video.linguisticAnalysis.complexSentences / (video.linguisticAnalysis.complexSentences + video.linguisticAnalysis.simpleSentences)) * 100}
                                className="h-2"
                              />
                              <p className="text-xs text-slate-600 mt-2">
                                {video.linguisticAnalysis.vocabularyLevel}
                              </p>
                            </div>

                            {/* Rhetorical Devices */}
                            <div className="bg-white p-4 rounded-lg border">
                              <h4 className="font-semibold text-slate-900 mb-3">Rhetorical Devices Identified</h4>
                              <div className="space-y-2">
                                {video.linguisticAnalysis.rhetoricalDevices.map((device: any, i: number) => (
                                  <div key={i} className="flex items-start gap-3 p-2 bg-slate-50 rounded">
                                    <Badge variant="outline" className="text-xs shrink-0">{device.device}</Badge>
                                    <span className="text-sm text-slate-700">{device.example}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Linguistic Strengths */}
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                              <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4" />
                                Linguistic Strengths
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                                {video.linguisticAnalysis.strengthsLinguistic.map((s: string, i: number) => (
                                  <li key={i}>{s}</li>
                                ))}
                              </ul>
                            </div>

                            {/* Linguistic Areas for Improvement */}
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                              <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                                <AlertCircle className="h-4 w-4" />
                                Linguistic Areas for Improvement
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-amber-800">
                                {video.linguisticAnalysis.areasForImprovementLinguistic.map((imp: string, i: number) => (
                                  <li key={i}>{imp}</li>
                                ))}
                              </ul>
                            </div>

                            {/* Overall Communication Rubric */}
                            <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
                              <h4 className="font-bold text-base mb-3 text-purple-900">AI Communication Rubric Scores</h4>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white p-3 rounded border">
                                  <p className="text-xs text-slate-600 mb-1">Linguistic Clarity</p>
                                  <div className="flex items-center gap-2">
                                    <Progress value={video.dimensions.linguisticClarity} className="h-2 flex-1" />
                                    <span className="text-lg font-bold">{video.dimensions.linguisticClarity}%</span>
                                  </div>
                                </div>
                                <div className="bg-white p-3 rounded border">
                                  <p className="text-xs text-slate-600 mb-1">Eye Contact</p>
                                  <div className="flex items-center gap-2">
                                    <Progress value={video.dimensions.eyeContact} className="h-2 flex-1" />
                                    <span className="text-lg font-bold">{video.dimensions.eyeContact}%</span>
                                  </div>
                                </div>
                                <div className="bg-white p-3 rounded border">
                                  <p className="text-xs text-slate-600 mb-1">Pacing</p>
                                  <div className="flex items-center gap-2">
                                    <Progress value={video.dimensions.pacing} className="h-2 flex-1" />
                                    <span className="text-lg font-bold">{video.dimensions.pacing}%</span>
                                  </div>
                                </div>
                                <div className="bg-white p-3 rounded border">
                                  <p className="text-xs text-slate-600 mb-1">Contextual Awareness</p>
                                  <div className="flex items-center gap-2">
                                    <Progress value={video.dimensions.contextualAwareness} className="h-2 flex-1" />
                                    <span className="text-lg font-bold">{video.dimensions.contextualAwareness}%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Strengths & Growth */}
          <TabsContent value="insights" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-green-200">
                <CardHeader className="bg-gradient-to-br from-green-50 to-white">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <span>Key Strengths</span>
                  </CardTitle>
                  <CardDescription>Areas where you demonstrated excellence</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {reportData.strengths.map((strength, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border-2 border-green-200 hover:shadow-md transition-shadow">
                        <Award className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-700 leading-relaxed">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200">
                <CardHeader className="bg-gradient-to-br from-blue-50 to-white">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <span>Growth Opportunities</span>
                  </CardTitle>
                  <CardDescription>Suggested areas for development and next steps</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {reportData.areasForGrowth.map((area, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-2 border-blue-200 hover:shadow-md transition-shadow">
                        <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-700 leading-relaxed">{area}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Growth Plan CTA */}
            <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-white to-blue-50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900 mb-1">
                        📋 Personalized Growth Plan Ready
                      </p>
                      <p className="text-sm text-slate-600">
                        Your formation advisor has created specific interventions and milestones based on these results.
                      </p>
                    </div>
                  </div>
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" onClick={() => navigate('/student-growth-planning')}>
                    <Target className="h-4 w-4 mr-2" />
                    Plan Your Growth
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">What's Next?</h3>
                <p className="text-sm text-slate-600">
                  Continue your formation journey by exploring your personalized growth plan
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => navigate('/student-dashboard')}>
                  Back to Dashboard
                </Button>
                <Button onClick={() => navigate('/student-growth-planning')}>
                  <Target className="h-4 w-4 mr-2" />
                  Plan Your Growth
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
