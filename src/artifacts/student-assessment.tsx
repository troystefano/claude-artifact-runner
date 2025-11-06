import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Video,
  CheckCircle2,
  Clock,
  PlayCircle,
  Circle,
  AlertCircle,
  GripVertical,
  Lightbulb,
  TrendingUp,
  Target,
  Star,
  Users
} from 'lucide-react';

type AssessmentPart = 'objective' | 'video' | 'complete';
type QuestionType = 'multiple-choice' | 'multi-select' | 'drag-drop' | 'matching';
type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

interface BaseQuestion {
  id: number;
  type: QuestionType;
  question: string;
  explanation: string;
  difficulty: DifficultyLevel;
  learningObjective: string;
  topics: string[];
  course: string;
  hintsAvailable: number;
}

interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: number;
}

interface MultiSelectQuestion extends BaseQuestion {
  type: 'multi-select';
  options: string[];
  correctAnswers: number[];
}

interface DragDropQuestion extends BaseQuestion {
  type: 'drag-drop';
  items: string[];
  correctOrder: number[];
  context: string;
}

interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  leftColumn: string[];
  rightColumn: string[];
  correctMatches: { [key: number]: number };
}

type Question = MultipleChoiceQuestion | MultiSelectQuestion | DragDropQuestion | MatchingQuestion;

const objectiveQuestions: Question[] = [
  {
    id: 1,
    type: 'multiple-choice',
    question: 'Which of the following best describes the Chalcedonian definition of Christ\'s nature?',
    options: [
      'Christ has one divine nature that absorbed His human nature',
      'Christ has two natures (divine and human) united in one person without confusion',
      'Christ\'s human nature was replaced by His divine nature at baptism',
      'Christ alternated between divine and human natures'
    ],
    correctAnswer: 1,
    explanation: 'The Council of Chalcedon (451 AD) affirmed that Christ is one person with two distinct natures (divine and human) that are united "without confusion, without change, without division, without separation."',
    difficulty: 2,
    learningObjective: 'SLO-1: Theological Content Mastery',
    topics: ['Christology', 'Ecumenical Councils'],
    course: 'MTHY 515: Trinity and Christology',
    hintsAvailable: 2
  },
  {
    id: 2,
    type: 'multi-select',
    question: 'Select ALL theological errors that were condemned at the Council of Chalcedon:',
    options: [
      'Monophysitism (one nature)',
      'Nestorianism (two separate persons)',
      'Arianism (Christ as created being)',
      'Eutychianism (confusion of natures)',
      'Apollinarianism (divine replacing human mind)'
    ],
    correctAnswers: [0, 1, 3],
    explanation: 'Chalcedon specifically addressed Monophysitism (Eutyches), Nestorianism, and related heresies that either confused or divided Christ\'s natures. Arianism was condemned earlier at Nicaea, and Apollinarianism at Constantinople I.',
    difficulty: 3,
    learningObjective: 'SLO-1: Theological Content Mastery',
    topics: ['Christology', 'Heresies', 'Church History'],
    course: 'MTHY 515: Trinity and Christology',
    hintsAvailable: 3
  },
  {
    id: 3,
    type: 'drag-drop',
    question: 'Arrange these Christological councils in chronological order:',
    items: [
      'Council of Nicaea (Divinity of Christ)',
      'Council of Constantinople I (Rejection of Apollinarianism)',
      'Council of Ephesus (Theotokos affirmed)',
      'Council of Chalcedon (Two natures, one person)'
    ],
    correctOrder: [0, 1, 2, 3],
    context: 'Understanding the development of Christological doctrine requires knowing the historical sequence of these pivotal councils.',
    explanation: 'The councils progressed chronologically: Nicaea (325), Constantinople I (381), Ephesus (431), and Chalcedon (451). Each built upon previous definitions.',
    difficulty: 3,
    learningObjective: 'SLO-1: Theological Content Mastery',
    topics: ['Church History', 'Christology', 'Ecumenical Councils'],
    course: 'MHIS 550: History of Christianity',
    hintsAvailable: 2
  },
  {
    id: 4,
    type: 'matching',
    question: 'Match each Christological term with its correct definition:',
    leftColumn: [
      'Hypostatic Union',
      'Communicatio Idiomatum',
      'Theosis',
      'Kenosis'
    ],
    rightColumn: [
      'Self-emptying of Christ in Incarnation',
      'Sharing of attributes between divine and human natures',
      'Union of divine and human natures in one person',
      'Participation in divine nature through grace'
    ],
    correctMatches: { 0: 2, 1: 1, 2: 3, 3: 0 },
    explanation: 'These technical terms are essential for understanding Christology: Hypostatic Union (nature union), Communicatio Idiomatum (attribute sharing), Theosis (deification), and Kenosis (self-emptying).',
    difficulty: 4,
    learningObjective: 'SLO-1: Theological Content Mastery',
    topics: ['Christology', 'Theological Terminology'],
    course: 'MTHY 515: Trinity and Christology',
    hintsAvailable: 3
  },
  {
    id: 5,
    type: 'multiple-choice',
    question: 'What is the primary purpose of the Incarnation according to Athanasius?',
    options: [
      'To demonstrate God\'s power',
      'To establish moral teachings',
      'To unite humanity with divinity and enable our salvation',
      'To judge humanity'
    ],
    correctAnswer: 2,
    explanation: 'Athanasius emphasized that "God became human so that humans might become god" (theosis), highlighting that the Incarnation enables our participation in divine life and salvation.',
    difficulty: 2,
    learningObjective: 'SLO-1: Theological Content Mastery',
    topics: ['Christology', 'Soteriology', 'Patristics'],
    course: 'MTHY 515: Trinity and Christology',
    hintsAvailable: 2
  }
];

interface VideoQuestion {
  id: number;
  title: string;
  prompt: string;
  timeLimit: number;
  audience: string;
  keyTerms: string[];
  learningObjective: string;
  rubricCriteria: string[];
}

const videoQuestions: VideoQuestion[] = [
  {
    id: 1,
    title: 'Opening: Personal Understanding',
    prompt: 'In your own words, explain what the Incarnation means and why it is central to Christian faith.',
    timeLimit: 120,
    audience: 'RCIA Inquirer',
    keyTerms: ['Incarnation', 'divinity', 'humanity', 'salvation'],
    learningObjective: 'SLO-1: Theological Content',
    rubricCriteria: ['Theological Accuracy', 'Clarity of Expression', 'Pastoral Tone']
  },
  {
    id: 2,
    title: 'Scriptural Foundation',
    prompt: 'Reference a key Scripture passage that reveals the mystery of the Incarnation. Why is this passage significant?',
    timeLimit: 120,
    audience: 'RCIA Inquirer',
    keyTerms: ['John 1:14', 'Philippians 2', 'Scripture', 'Word became flesh'],
    learningObjective: 'SLO-1: Theological Content',
    rubricCriteria: ['Scriptural Knowledge', 'Theological Integration']
  },
  {
    id: 3,
    title: 'Pastoral Response: Suffering',
    prompt: 'A parishioner asks: "If Jesus is truly God, why did He have to suffer and die? Couldn\'t God have saved us another way?" How would you respond?',
    timeLimit: 150,
    audience: 'Parish Ministry Context',
    keyTerms: ['suffering', 'redemption', 'sacrifice', 'solidarity', 'free will'],
    learningObjective: 'SLO-2: Pastoral Sensitivity',
    rubricCriteria: ['Pastoral Sensitivity', 'Theological Accuracy', 'Audience Adaptation']
  },
  {
    id: 4,
    title: 'Doctrinal Precision',
    prompt: 'Explain the difference between the Incarnation and Adoptionism. Why does this distinction matter?',
    timeLimit: 120,
    audience: 'Seminary Formation Context',
    keyTerms: ['Incarnation', 'Adoptionism', 'heresy', 'Chalcedon', 'nature'],
    learningObjective: 'SLO-1: Theological Content',
    rubricCriteria: ['Theological Accuracy', 'Historical Knowledge', 'Critical Analysis']
  },
  {
    id: 5,
    title: 'Teaching Scenario: Youth',
    prompt: 'You are teaching a confirmation class. Explain in simple terms why it matters that Jesus is both fully human and fully divine.',
    timeLimit: 120,
    audience: 'Youth Catechesis',
    keyTerms: ['human', 'divine', 'two natures', 'one person', 'Chalcedon'],
    learningObjective: 'SLO-3: Communication Clarity',
    rubricCriteria: ['Age-Appropriate Language', 'Clarity', 'Engagement']
  },
  {
    id: 6,
    title: 'Pastoral Application',
    prompt: 'How does understanding the Incarnation help us minister to those experiencing suffering or doubt?',
    timeLimit: 120,
    audience: 'Parish Ministry Context',
    keyTerms: ['solidarity', 'compassion', 'Emmanuel', 'God with us', 'pastoral care'],
    learningObjective: 'SLO-2: Pastoral Sensitivity',
    rubricCriteria: ['Pastoral Application', 'Empathy', 'Practical Wisdom']
  },
  {
    id: 7,
    title: 'Theological Synthesis',
    prompt: 'Connect the doctrine of the Incarnation to the sacramental life of the Church. How are they related?',
    timeLimit: 150,
    audience: 'Seminary Formation Context',
    keyTerms: ['sacrament', 'Incarnation', 'matter', 'grace', 'visible sign'],
    learningObjective: 'SLO-1: Theological Content',
    rubricCriteria: ['Theological Integration', 'Systematic Thinking', 'Sacramental Theology']
  },
  {
    id: 8,
    title: 'Closing: Personal Witness',
    prompt: 'Share briefly how the mystery of the Incarnation has personally impacted your faith journey and call to ministry.',
    timeLimit: 90,
    audience: 'Formation Advisor Context',
    keyTerms: ['witness', 'faith', 'vocation', 'personal', 'mystery'],
    learningObjective: 'SLO-2: Pastoral Sensitivity',
    rubricCriteria: ['Personal Integration', 'Authenticity', 'Spiritual Depth']
  }
];

export default function StudentAssessment() {
  const navigate = useNavigate();
  const [currentPart, setCurrentPart] = useState<AssessmentPart>('objective');
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Multiple choice state
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // Multi-select state
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  // Drag-drop state
  const [draggedItems, setDraggedItems] = useState<string[]>([]);
  const [dragSource, setDragSource] = useState<number | null>(null);

  // Matching state
  const [matches, setMatches] = useState<{ [key: number]: number }>({});

  // General state
  const [showFeedback, setShowFeedback] = useState(false);
  const [completedObjective, setCompletedObjective] = useState<boolean[]>(
    new Array(objectiveQuestions.length).fill(false)
  );
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [attemptCount, setAttemptCount] = useState<number>(0);
  const [masteryLevel, setMasteryLevel] = useState<number>(0);

  // Video recording state
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  const [detectedKeyTerms, setDetectedKeyTerms] = useState<string[]>([]);
  const [transcriptComplete, setTranscriptComplete] = useState('');

  const currentObjectiveQ = objectiveQuestions[currentQuestion];
  const currentVideoQ = videoQuestions[currentQuestion] || videoQuestions[0];
  const objectiveProgress = (completedObjective.filter(Boolean).length / objectiveQuestions.length) * 100;

  // Initialize drag-drop items when question changes
  useEffect(() => {
    if (currentObjectiveQ?.type === 'drag-drop') {
      setDraggedItems([...currentObjectiveQ.items]);
    }
    // Reset state when question changes
    setSelectedAnswer(null);
    setSelectedAnswers([]);
    setMatches({});
    setShowFeedback(false);
    setHintsUsed(0);
    setShowHints(false);
    setAttemptCount(0);
  }, [currentQuestion]);

  const checkAnswer = (): boolean => {
    if (currentObjectiveQ.type === 'multiple-choice') {
      return selectedAnswer === currentObjectiveQ.correctAnswer;
    } else if (currentObjectiveQ.type === 'multi-select') {
      const correctSet = new Set(currentObjectiveQ.correctAnswers);
      const selectedSet = new Set(selectedAnswers);
      return correctSet.size === selectedSet.size &&
             [...correctSet].every(ans => selectedSet.has(ans));
    } else if (currentObjectiveQ.type === 'drag-drop') {
      return draggedItems.every((item, idx) =>
        currentObjectiveQ.items[currentObjectiveQ.correctOrder[idx]] === item
      );
    } else if (currentObjectiveQ.type === 'matching') {
      return Object.keys(currentObjectiveQ.correctMatches).every(
        key => matches[Number(key)] === currentObjectiveQ.correctMatches[Number(key)]
      );
    }
    return false;
  };

  const handleAnswerSubmit = () => {
    setAttemptCount(attemptCount + 1);
    const isCorrect = checkAnswer();
    setShowFeedback(true);

    if (isCorrect) {
      const newCompleted = [...completedObjective];
      newCompleted[currentQuestion] = true;
      setCompletedObjective(newCompleted);

      // Update mastery level based on performance
      const newMastery = Math.min(100, masteryLevel + (20 / (attemptCount + 1)));
      setMasteryLevel(newMastery);
    }
  };

  const handleRequestHint = () => {
    if (hintsUsed < currentObjectiveQ.hintsAvailable) {
      setHintsUsed(hintsUsed + 1);
      setShowHints(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < objectiveQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCurrentPart('video');
      setCurrentQuestion(0);
    }
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragSource(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (dragSource === null) return;

    const newItems = [...draggedItems];
    const [draggedItem] = newItems.splice(dragSource, 1);
    newItems.splice(targetIndex, 0, draggedItem);
    setDraggedItems(newItems);
    setDragSource(null);
  };

  // Multi-select handler
  const toggleAnswer = (index: number) => {
    if (selectedAnswers.includes(index)) {
      setSelectedAnswers(selectedAnswers.filter(ans => ans !== index));
    } else {
      setSelectedAnswers([...selectedAnswers, index]);
    }
  };

  // Matching handler
  const handleMatch = (leftIndex: number, rightIndex: number) => {
    setMatches({ ...matches, [leftIndex]: rightIndex });
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setLiveTranscript('');
    setDetectedKeyTerms([]);

    // Simulate recording timer
    const interval = setInterval(() => {
      setRecordingTime((prev) => {
        if (prev >= currentVideoQ.timeLimit) {
          clearInterval(interval);
          handleStopRecording();
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    // Simulate more realistic live transcription with word-by-word appearance
    const transcriptWords = [
      "The", "Incarnation", "is", "the", "profound", "mystery", "of", "God", "becoming", "truly", "human.",
      "Jesus", "Christ", "took", "on", "our", "human", "nature", "while", "remaining", "fully", "divine.",
      "This", "is", "theologically", "significant", "because", "it", "demonstrates", "God's", "immense", "love", "for", "humanity.",
      "Through", "the", "Incarnation,", "God", "entered", "into", "deep", "solidarity", "with", "us", "in", "our", "suffering", "and", "joy.",
      "As", "we", "read", "in", "John's", "Gospel,", "the", "Word", "became", "flesh", "and", "made", "his", "dwelling", "among", "us.",
      "This", "allows", "us", "to", "experience", "salvation", "and", "participate", "in", "the", "divine", "life", "through", "grace."
    ];

    let wordIndex = 0;
    const transcriptInterval = setInterval(() => {
      if (wordIndex < transcriptWords.length && isRecording) {
        const word = transcriptWords[wordIndex];
        setLiveTranscript(prev => prev + (prev ? ' ' : '') + word);

        // Detect key terms more naturally
        const currentFullText = transcriptWords.slice(0, wordIndex + 1).join(' ');
        const newTerms = currentVideoQ.keyTerms.filter(term =>
          currentFullText.toLowerCase().includes(term.toLowerCase()) &&
          !detectedKeyTerms.includes(term)
        );
        if (newTerms.length > 0) {
          setDetectedKeyTerms(prev => [...new Set([...prev, ...newTerms])]);
        }

        wordIndex++;
      } else {
        clearInterval(transcriptInterval);
      }
    }, 400 + Math.random() * 200); // Variable timing between 400-600ms for realism

    // Simulate smoother audio level fluctuation using sine wave
    let audioTime = 0;
    const audioInterval = setInterval(() => {
      if (isRecording) {
        // Create natural-looking variation with sine waves
        const baseLevel = 50 + Math.sin(audioTime * 0.5) * 20;
        const variation = Math.sin(audioTime * 2) * 10;
        const noise = (Math.random() - 0.5) * 5;
        setAudioLevel(Math.max(20, Math.min(85, baseLevel + variation + noise)));
        audioTime += 0.1;
      }
    }, 100);

    // Store intervals for cleanup
    (window as any).recordingIntervals = [interval, transcriptInterval, audioInterval];
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
    setTranscriptComplete(liveTranscript);
    setAudioLevel(0);

    // Clear all intervals
    if ((window as any).recordingIntervals) {
      (window as any).recordingIntervals.forEach((int: number) => clearInterval(int));
    }
  };

  const handleSubmitVideo = () => {
    if (currentQuestion < videoQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setHasRecorded(false);
      setRecordingTime(0);
      setLiveTranscript('');
      setTranscriptComplete('');
      setDetectedKeyTerms([]);
    } else {
      setCurrentPart('complete');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-dashboard')}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Systematic Theology - Christology Assessment
                </h1>
                <p className="text-sm text-slate-600">
                  {currentPart === 'objective' && 'Part 1: Objective Questions'}
                  {currentPart === 'video' && 'Part 2: Video Responses'}
                  {currentPart === 'complete' && 'Assessment Complete'}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              Due: Nov 15
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Progress Indicator */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-2 ${currentPart === 'objective' ? 'text-blue-600' : 'text-green-600'}`}>
                  {currentPart === 'objective' ? (
                    <Circle className="h-5 w-5 fill-current" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" />
                  )}
                  <span className="text-sm font-medium">Objective Questions</span>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
                <div className={`flex items-center gap-2 ${currentPart === 'video' ? 'text-blue-600' : currentPart === 'complete' ? 'text-green-600' : 'text-slate-400'}`}>
                  {currentPart === 'complete' ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : currentPart === 'video' ? (
                    <Circle className="h-5 w-5 fill-current" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                  <span className="text-sm font-medium">Video Responses</span>
                </div>
              </div>
            </div>
            <Progress
              value={currentPart === 'objective' ? objectiveProgress / 2 : currentPart === 'video' ? 50 + ((currentQuestion + 1) / videoQuestions.length * 50) : 100}
              className="h-2"
            />
          </CardContent>
        </Card>

        {/* Objective Questions Section */}
        {currentPart === 'objective' && (
          <div className="space-y-4">
            {/* Question Metadata Banner */}
            <Card className="bg-gradient-to-r from-purple-100 via-blue-100 to-purple-100 border-2 border-purple-300 shadow-lg">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <Badge variant="outline" className="bg-white px-3 py-2 text-sm font-semibold border-2">
                      <Target className="h-4 w-4 mr-2 text-purple-600" />
                      {currentObjectiveQ.learningObjective}
                    </Badge>
                    <Badge variant="outline" className="bg-white px-3 py-2 text-sm font-semibold border-2">
                      Difficulty: {Array.from({ length: currentObjectiveQ.difficulty }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 inline fill-amber-500 text-amber-500 ml-0.5" />
                      ))}
                    </Badge>
                    <Badge variant="outline" className="bg-white px-3 py-2 text-sm font-semibold border-2">
                      {currentObjectiveQ.course}
                    </Badge>
                  </div>
                  {masteryLevel > 0 && (
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border-2 border-green-300 shadow-sm">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span className="text-base font-bold text-green-700">
                        Mastery: {Math.round(masteryLevel)}%
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {currentObjectiveQ.topics.map((topic, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm px-3 py-1 bg-blue-100 text-blue-800 border border-blue-300">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-bold text-slate-900">Question {currentQuestion + 1} of {objectiveQuestions.length}</CardTitle>
                  <div className="flex items-center gap-3">
                    {currentObjectiveQ.hintsAvailable > 0 && !showFeedback && (
                      <Button
                        variant="outline"
                        size="default"
                        onClick={handleRequestHint}
                        disabled={hintsUsed >= currentObjectiveQ.hintsAvailable}
                        className="border-2"
                      >
                        <Lightbulb className="h-5 w-5 mr-2" />
                        Hint ({hintsUsed}/{currentObjectiveQ.hintsAvailable})
                      </Button>
                    )}
                    {completedObjective[currentQuestion] && (
                      <Badge className="bg-green-600 text-white px-3 py-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 mr-1" />
                        Answered
                      </Badge>
                    )}
                  </div>
                </div>
                <CardDescription className="text-lg mt-3 text-slate-700 font-medium leading-relaxed">
                  {currentObjectiveQ.question}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Hints Section */}
                {showHints && hintsUsed > 0 && !showFeedback && (
                  <Alert className="bg-blue-100 border-2 border-blue-300 shadow-md">
                    <Lightbulb className="h-6 w-6 text-blue-700" />
                    <AlertDescription>
                      <p className="font-bold text-base text-blue-900 mb-2">Hint {hintsUsed}:</p>
                      <p className="text-base text-blue-800">
                        {hintsUsed === 1 && "Focus on the key theological terms in the question. What do they specifically mean?"}
                        {hintsUsed === 2 && "Consider the historical context and which church councils addressed these issues."}
                        {hintsUsed === 3 && "Review the explanation carefully - it contains important distinctions."}
                      </p>
                    </AlertDescription>
                  </Alert>
                )}

                {/* Multiple Choice Question */}
                {currentObjectiveQ.type === 'multiple-choice' && (
                  <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => setSelectedAnswer(parseInt(val))}>
                    {currentObjectiveQ.options.map((option, idx) => (
                      <div key={idx} className="flex items-start space-x-4 p-5 rounded-lg border-2 hover:bg-blue-50 hover:border-blue-400 transition-all shadow-sm">
                        <RadioGroupItem value={idx.toString()} id={`option-${idx}`} className="mt-1" />
                        <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer text-base leading-relaxed">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {/* Multi-Select Question */}
                {currentObjectiveQ.type === 'multi-select' && (
                  <div className="space-y-4">
                    <p className="text-base text-slate-700 font-bold">
                      Select all correct answers:
                    </p>
                    {currentObjectiveQ.options.map((option, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-4 p-5 rounded-lg border-2 cursor-pointer transition-all shadow-sm ${
                          selectedAnswers.includes(idx)
                            ? 'bg-blue-100 border-blue-500 shadow-md'
                            : 'hover:bg-slate-50 border-slate-300'
                        }`}
                        onClick={() => toggleAnswer(idx)}
                      >
                        <input
                          type="checkbox"
                          checked={selectedAnswers.includes(idx)}
                          onChange={() => toggleAnswer(idx)}
                          className="mt-1 h-5 w-5"
                        />
                        <Label className="flex-1 cursor-pointer text-base leading-relaxed">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                )}

                {/* Drag-Drop Question */}
                {currentObjectiveQ.type === 'drag-drop' && (
                  <div className="space-y-4">
                    {currentObjectiveQ.context && (
                      <Alert className="border-2 border-blue-200 bg-blue-50">
                        <AlertDescription className="text-base font-medium text-blue-900">
                          {currentObjectiveQ.context}
                        </AlertDescription>
                      </Alert>
                    )}
                    <p className="text-base text-slate-700 font-bold">
                      Drag items to arrange them in the correct order:
                    </p>
                    <div className="space-y-3">
                      {draggedItems.map((item, idx) => (
                        <div
                          key={idx}
                          draggable
                          onDragStart={(e) => handleDragStart(e, idx)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, idx)}
                          className="flex items-center gap-4 p-5 bg-white rounded-lg border-2 border-slate-300 cursor-move hover:border-blue-500 hover:shadow-lg transition-all"
                        >
                          <GripVertical className="h-6 w-6 text-slate-500" />
                          <span className="flex-1 text-base">{item}</span>
                          <Badge variant="outline" className="font-mono text-base px-3 py-1">
                            {idx + 1}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Matching Question */}
                {currentObjectiveQ.type === 'matching' && (
                  <div className="space-y-4">
                    <p className="text-base text-slate-700 font-bold">
                      Match each term with its correct definition:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Left Column - Terms */}
                      <div className="space-y-3">
                        <p className="text-sm font-bold text-slate-600 uppercase">Terms</p>
                        {currentObjectiveQ.leftColumn.map((term, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-blue-100 rounded-lg border-2 border-blue-300 font-semibold shadow-sm"
                          >
                            <span className="text-blue-900 text-lg">{String.fromCharCode(65 + idx)}.</span> <span className="text-base">{term}</span>
                          </div>
                        ))}
                      </div>

                      {/* Right Column - Definitions */}
                      <div className="space-y-3">
                        <p className="text-sm font-bold text-slate-600 uppercase">Definitions</p>
                        {currentObjectiveQ.rightColumn.map((def, idx) => (
                          <div
                            key={idx}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all shadow-sm ${
                              Object.values(matches).includes(idx)
                                ? 'bg-green-100 border-green-500 shadow-md'
                                : 'bg-white border-slate-300 hover:border-slate-500'
                            }`}
                            onClick={() => {
                              // Allow selecting which left term to match with this right definition
                              const leftIdx = currentObjectiveQ.leftColumn.length - 1;
                              handleMatch(leftIdx, idx);
                            }}
                          >
                            <span className="text-slate-600 font-bold text-lg">{idx + 1}.</span> <span className="text-base">{def}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Matching Summary */}
                    {Object.keys(matches).length > 0 && (
                      <div className="mt-4 p-5 bg-slate-100 rounded-lg border-2 border-slate-300 shadow-sm">
                        <p className="text-base font-bold text-slate-800 mb-3">Your matches:</p>
                        {Object.entries(matches).map(([left, right]) => (
                          <div key={left} className="text-base text-slate-700 mb-1">
                            {currentObjectiveQ.leftColumn[Number(left)]} → {currentObjectiveQ.rightColumn[right]}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {showFeedback && (
                  <Alert className={`border-2 shadow-lg ${checkAnswer() ? 'bg-green-100 border-green-400' : 'bg-amber-100 border-amber-400'}`}>
                    <AlertCircle className={`h-6 w-6 ${checkAnswer() ? 'text-green-700' : 'text-amber-700'}`} />
                    <AlertDescription>
                      <p className="font-bold text-lg mb-3">
                        {checkAnswer() ? '✓ Correct!' : '✗ Not quite right'}
                        {!checkAnswer() && attemptCount > 1 && ` (Attempt ${attemptCount})`}
                      </p>
                      <p className="text-base leading-relaxed">{currentObjectiveQ.explanation}</p>
                      {!checkAnswer() && attemptCount < 3 && (
                        <Button
                          variant="outline"
                          size="default"
                          className="mt-4 border-2"
                          onClick={() => setShowFeedback(false)}
                        >
                          Try Again
                        </Button>
                      )}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-3">
                  <div className="flex gap-3">
                    {currentQuestion > 0 && (
                      <Button
                        variant="outline"
                        className="h-12 text-base border-2"
                        onClick={() => setCurrentQuestion(currentQuestion - 1)}
                      >
                        <ChevronLeft className="h-5 w-5 mr-2" />
                        Previous
                      </Button>
                    )}
                    <div className="flex-1" />
                    {!showFeedback ? (
                      <Button
                        className="h-12 text-base bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                        onClick={handleAnswerSubmit}
                        disabled={
                          (currentObjectiveQ.type === 'multiple-choice' && selectedAnswer === null) ||
                          (currentObjectiveQ.type === 'multi-select' && selectedAnswers.length === 0) ||
                          (currentObjectiveQ.type === 'matching' && Object.keys(matches).length < currentObjectiveQ.leftColumn.length)
                        }
                      >
                        Submit Answer
                      </Button>
                    ) : checkAnswer() ? (
                      <Button className="h-12 text-base bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleNextQuestion}>
                        {currentQuestion < objectiveQuestions.length - 1 ? 'Next Question' : 'Continue to Video Questions'}
                        <ChevronRight className="h-5 w-5 ml-2" />
                      </Button>
                    ) : null}
                  </div>

                  {/* Demo Skip Button */}
                  <div className="pt-2 border-t border-dashed border-slate-300">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPart('video')}
                      className="w-full text-xs bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100"
                    >
                      <Video className="h-3 w-3 mr-2" />
                      Demo Only: Skip to Video Questions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Video Questions Section - Interactive Conversational Assessment */}
        {currentPart === 'video' && (
          <div className="space-y-4">
            {/* Practice Mode Toggle */}
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="bg-white">
                      {isPracticeMode ? 'Practice Mode' : 'Assessment Mode'}
                    </Badge>
                    <span className="text-sm text-slate-600">
                      {isPracticeMode
                        ? 'Responses will not be scored - practice as needed'
                        : 'Responses will be evaluated and scored'}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPracticeMode(!isPracticeMode)}
                  >
                    {isPracticeMode ? 'Switch to Assessment' : 'Practice Mode'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Question Progress & Metadata */}
            <Card className="border-2 border-blue-200">
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Question {currentQuestion + 1} of {videoQuestions.length}
                      </h3>
                      <p className="text-sm text-slate-600">{currentVideoQ.title}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-50">
                        <Target className="h-3 w-3 mr-1" />
                        {currentVideoQ.learningObjective}
                      </Badge>
                      <Badge variant="outline" className="bg-amber-50">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatTime(currentVideoQ.timeLimit)}
                      </Badge>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                        style={{ width: `${((currentQuestion + 1) / videoQuestions.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Assessment Card */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Left Column - Prompt & Context */}
              <Card className="border-2 border-slate-200">
                <CardHeader className="bg-gradient-to-br from-slate-50 to-white">
                  {/* Audience Context - Persistent */}
                  <div className="mb-3 p-3 bg-amber-100 border-2 border-amber-400 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-amber-700" />
                      <div>
                        <p className="text-xs font-semibold text-amber-900 uppercase">Target Audience</p>
                        <p className="text-sm font-bold text-amber-800">{currentVideoQ.audience}</p>
                      </div>
                    </div>
                  </div>

                  <CardTitle className="text-lg">Question Prompt</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-700 leading-relaxed">{currentVideoQ.prompt}</p>

                  {/* Faculty Prompt Video */}
                  <div className="bg-slate-900 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden">
                    <Button variant="ghost" size="lg" className="text-white z-10">
                      <PlayCircle className="h-12 w-12" />
                    </Button>
                    <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-1 rounded">
                      Faculty Prompt Video
                    </div>
                  </div>

                  {/* Key Terms to Address */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs font-semibold text-blue-900 mb-2">Key Terms to Address:</p>
                    <div className="flex flex-wrap gap-1">
                      {currentVideoQ.keyTerms.map((term, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className={`text-xs ${
                            detectedKeyTerms.includes(term)
                              ? 'bg-green-100 border-green-400 text-green-800'
                              : 'bg-white'
                          }`}
                        >
                          {detectedKeyTerms.includes(term) && '✓ '}
                          {term}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Rubric Criteria */}
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-xs font-semibold text-slate-700 mb-2">Evaluation Criteria:</p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {currentVideoQ.rubricCriteria.map((criterion, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-slate-400 rounded-full" />
                          {criterion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Right Column - Recording Interface */}
              <Card className="border-2 border-purple-200">
                <CardHeader className="bg-gradient-to-br from-purple-50 to-white">
                  <CardTitle className="text-lg">Your Response</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Recording Status */}
                  {!isRecording && !hasRecorded && (
                    <>
                      <div className="bg-white rounded-lg aspect-video flex items-center justify-center border-2 border-dashed border-slate-300 relative">
                        <div className="text-center">
                          <Video className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                          <p className="text-slate-600 font-medium">Ready to Record</p>
                          <p className="text-xs text-slate-500 mt-1">Camera preview will appear here</p>
                        </div>
                        <div className="absolute top-2 right-2 bg-slate-100 px-2 py-1 rounded text-xs text-slate-600">
                          {formatTime(currentVideoQ.timeLimit)} limit
                        </div>
                      </div>
                      <Button size="lg" onClick={handleStartRecording} className="w-full">
                        <Video className="h-5 w-5 mr-2" />
                        Start Recording
                      </Button>
                    </>
                  )}

                  {isRecording && (
                    <>
                      {/* Recording Preview */}
                      <div className="bg-red-50 rounded-lg aspect-video flex items-center justify-center border-2 border-red-500 relative">
                        <div className="text-center">
                          <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-4 animate-pulse" />
                          <p className="text-3xl font-bold text-slate-900 mb-1">
                            {formatTime(recordingTime)} / {formatTime(currentVideoQ.timeLimit)}
                          </p>
                          <Progress
                            value={(recordingTime / currentVideoQ.timeLimit) * 100}
                            className="h-2 w-48 mx-auto"
                          />
                        </div>
                        <div className="absolute top-2 left-2 bg-red-600 px-3 py-1 rounded-full flex items-center gap-2">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          <span className="text-xs text-white font-bold">RECORDING</span>
                        </div>
                      </div>

                      {/* Audio Level Indicator */}
                      <div className="p-3 bg-slate-100 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-slate-700">Audio Level</span>
                          <span className="text-xs text-slate-600">{Math.round(audioLevel)}%</span>
                        </div>
                        <div className="h-2 bg-slate-300 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-150 ${
                              audioLevel > 80
                                ? 'bg-red-500'
                                : audioLevel > 50
                                ? 'bg-green-500'
                                : 'bg-yellow-500'
                            }`}
                            style={{ width: `${audioLevel}%` }}
                          />
                        </div>
                      </div>

                      {/* Live Transcript */}
                      <div className="p-3 bg-blue-50 rounded-lg border-2 border-blue-200 max-h-32 overflow-y-auto">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                          <span className="text-xs font-semibold text-blue-900">Live Transcript (AI-Powered)</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {liveTranscript || 'Transcription will appear here as you speak...'}
                        </p>
                      </div>

                      <Button size="lg" variant="destructive" onClick={handleStopRecording} className="w-full">
                        <Circle className="h-5 w-5 mr-2 fill-current" />
                        Stop Recording
                      </Button>
                    </>
                  )}

                  {hasRecorded && !isRecording && (
                    <>
                      <div className="bg-green-50 rounded-lg aspect-video flex items-center justify-center border-2 border-green-500">
                        <div className="text-center">
                          <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-3" />
                          <p className="text-lg font-bold text-slate-900">Recording Complete</p>
                          <p className="text-sm text-slate-600 mt-1">Duration: {formatTime(recordingTime)}</p>
                        </div>
                      </div>

                      {/* Transcript Review */}
                      <Card className="bg-white border-2 border-slate-200">
                        <CardHeader>
                          <CardTitle className="text-sm flex items-center gap-2">
                            <MessageSquare className="h-4 w-4" />
                            Transcript Review (AI-Generated)
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed max-h-24 overflow-y-auto">
                            {transcriptComplete}
                          </div>

                          {/* Detected Key Terms */}
                          {detectedKeyTerms.length > 0 && (
                            <div className="mt-3 p-2 bg-green-50 rounded border border-green-200">
                              <p className="text-xs font-semibold text-green-900 mb-1">
                                ✓ Key Terms Detected:
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {detectedKeyTerms.map((term, idx) => (
                                  <Badge key={idx} className="text-xs bg-green-100 text-green-800 border-green-300">
                                    {term}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {isPracticeMode && (
                            <Alert className="mt-3 bg-blue-50 border-blue-200">
                              <Lightbulb className="h-4 w-4 text-blue-600" />
                              <AlertDescription className="text-xs text-blue-800">
                                <strong>Practice Feedback:</strong> Good coverage of key concepts.
                                Try to elaborate more on the pastoral application for stronger impact.
                              </AlertDescription>
                            </Alert>
                          )}
                        </CardContent>
                      </Card>

                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setHasRecorded(false);
                            setRecordingTime(0);
                            setLiveTranscript('');
                            setTranscriptComplete('');
                            setDetectedKeyTerms([]);
                          }}
                          className="flex-1"
                        >
                          Re-record
                        </Button>
                        <Button size="lg" onClick={handleSubmitVideo} className="flex-1">
                          {currentQuestion < videoQuestions.length - 1 ? (
                            <>
                              Next Question <ChevronRight className="h-4 w-4 ml-2" />
                            </>
                          ) : (
                            <>
                              Complete Assessment <CheckCircle2 className="h-4 w-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Complete Section */}
        {currentPart === 'complete' && (
          <Card>
            <CardContent className="pt-6 text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Assessment Submitted!</h2>
                <p className="text-slate-600">
                  Your responses are being processed. You'll receive a notification when your results are ready.
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900 font-medium mb-2">Processing Status</p>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Video uploaded successfully</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Circle className="h-4 w-4 animate-pulse fill-current" />
                    <span>Transcribing video responses...</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Circle className="h-4 w-4 text-slate-400" />
                    <span>AI evaluation pending</span>
                  </div>
                </div>
              </div>
              <Button onClick={() => navigate('/student-dashboard')}>
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
