import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Home,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Clock,
  Headphones,
  BookOpen,
  ChevronRight,
  Sparkles,
  Bookmark,
  Share2,
  ListMusic,
  FileText,
  GraduationCap,
  Quote,
  Rewind,
  FastForward
} from 'lucide-react';

type Chapter = {
  id: number;
  title: string;
  startTime: number; // seconds
  duration: number;
  description: string;
  keyPoints: string[];
  transcript: string;
};

const episodeInfo = {
  title: 'The Hypostatic Union: Two Natures, One Person',
  series: 'Christology Deep Dive',
  episode: 3,
  totalDuration: 492, // 8:12
  generatedFor: 'Christology Assessment Review',
  difficulty: 'Configuration I',
  narrator: 'AI Study Companion',
  description: 'A focused audio review of the Chalcedonian definition of the hypostatic union — what it teaches, what errors it corrects, and how to articulate it pastorally. Designed to reinforce concepts from your recent assessment where doctrinal precision scored 78% and pastoral articulation scored 65%.',
  linkedScores: {
    'Doctrinal Precision': 78,
    'Communicative Clarity': 65,
    'Pastoral Readiness': 70
  },
  relatedReading: [
    { title: '"The Person of Christ" by Donald Macleod', chapters: 'Ch. 5-8' },
    { title: 'Council of Chalcedon: Definition of Faith', chapters: 'Primary text' },
    { title: '"Speaking of Faith" Pastoral Guide', chapters: 'Ch. 3-4' }
  ]
};

const chapters: Chapter[] = [
  {
    id: 1,
    title: 'Introduction: Why This Matters',
    startTime: 0,
    duration: 65,
    description: 'Setting the stage: why the hypostatic union is the central question of Christology and why pastoral articulation matters.',
    keyPoints: [
      'The hypostatic union is not abstract theology — it is the answer to "Who is Jesus?"',
      'Every pastoral encounter with Christological questions draws on this teaching',
      'Your recent assessment showed strong doctrinal knowledge but room for pastoral communication'
    ],
    transcript: `Welcome back, Liam. This is your personalized audio briefing on the hypostatic union — tailored to the areas flagged in your recent Christology assessment.

Here's why this matters beyond the classroom: When a parishioner asks you, "How can Jesus be God and man at the same time?" — the hypostatic union is your answer. Not as a technical term to deploy, but as the deep structure that shapes how you think and speak about Christ.

Your assessment showed that your doctrinal precision is solid at 78%. You understand the content. But your pastoral articulation — how you communicate this to real people in real situations — scored 65%. That's the gap we're going to work on bridging in this briefing.

The goal isn't to add new information. It's to help you internalize what you already know in a way that makes it available when someone needs it.`
  },
  {
    id: 2,
    title: 'The Chalcedonian Definition',
    startTime: 65,
    duration: 120,
    description: 'What Chalcedon actually teaches — the four negative adverbs and the positive affirmation, explained for retention.',
    keyPoints: [
      'Four negative adverbs: without confusion, without change, without division, without separation',
      'Each adverb guards against a specific historical error',
      'The positive content: one Person (hypostasis), two complete natures',
      'Chalcedon synthesized Alexandrian unity with Antiochene distinction'
    ],
    transcript: `The Council of Chalcedon met in 451 AD and produced what is arguably the most important Christological formula in Church history. Let's break it down in a way that sticks.

Chalcedon teaches that Jesus Christ is "one and the same Son" — acknowledged in two natures, without confusion, without change, without division, without separation. Those four phrases are doing enormous theological work. Let's take them in pairs.

"Without confusion, without change" — these protect the distinction of the natures. The divine nature doesn't absorb the human nature, and neither nature is transformed into something else by the union. This corrects what happened when Eutyches taught that after the Incarnation, Christ had only one nature — a kind of divine-human blend. Chalcedon says no: both natures remain complete and intact.

"Without division, without separation" — these protect the unity of the Person. You can't split Christ into two subjects, two "he"s — as if the divine Son and the human Jesus were two people working in tandem. This corrects the Nestorian tendency to so emphasize the distinction of natures that the unity of Person was lost.

Here's the genius of Chalcedon: it held both truths together. The Alexandrian school was right that Christ is one. The Antiochene school was right that the natures are truly distinct. Chalcedon drew four boundary lines and said: the truth lives inside all four of these fences.

And the positive content? One Person — the eternal Son, the Logos, the second Person of the Trinity — who possesses two complete, undiminished natures: one divine, one human. Not two persons. Not one nature. One Person, two natures.`
  },
  {
    id: 3,
    title: 'Common Errors and How to Spot Them',
    startTime: 185,
    duration: 105,
    description: 'The four major Christological heresies and how they recur in ordinary language today.',
    keyPoints: [
      'Arianism: Christ is less than fully divine — "the greatest creature"',
      'Apollinarianism: divine mind replaces human mind — "God in a body suit"',
      'Nestorianism: two persons loosely joined — "the man Jesus + the divine Logos"',
      'Monophysitism: one nature after the union — "humanity absorbed into divinity"',
      'These errors still appear in everyday language about Jesus'
    ],
    transcript: `Now, here's something your assessment may not have tested explicitly, but that's essential for pastoral work: these ancient heresies don't stay in textbooks. They show up constantly in ordinary Catholic speech. Let me show you what I mean.

When someone says, "Jesus set aside his divine power to become human" — that's a version of kenotic excess that risks Arianism. It suggests the Son stopped being fully God.

When someone says, "Of course Jesus knew everything — he's God" — that's Apollinarianism dressed in piety. It denies that Jesus had a genuine, limited human intellect.

When someone says, "Well, the human part of Jesus suffered, not the God part" — that's Nestorianism. It splits Christ into two subjects who experience things separately.

When someone says, "Jesus was so filled with God that he wasn't really like us anymore" — that's Monophysitism. The humanity is being absorbed.

The reason these keep recurring is that each one grasps something partially true. The Arian rightly sees that something changed in the Incarnation. The Apollinarian rightly senses Christ's transcendence. The Nestorian rightly insists the divine nature didn't suffer. The Monophysite rightly emphasizes unity.

Your job as a pastor is not to condemn the person who speaks imprecisely — most parishioners are not heretics, they're just reaching for language. Your job is to hear what they're reaching toward and gently guide them to a more complete expression. That's where pastoral articulation meets doctrinal precision.`
  },
  {
    id: 4,
    title: 'Pastoral Articulation: Making It Real',
    startTime: 290,
    duration: 110,
    description: 'Moving from academic register to pastoral register — how to explain the hypostatic union to actual people.',
    keyPoints: [
      'The shift from "demonstrating knowledge" to "serving a person" is the pastoral turn',
      'Start with the person\'s question, not with the technical apparatus',
      'Use analogies carefully — every Christological analogy eventually breaks down',
      'Connect doctrine to lived experience: prayer, suffering, hope',
      'The communicatio idiomatum explained without the Latin'
    ],
    transcript: `This is the section designed specifically for your growth area. Your assessment showed that when you explain Christology, you tend to stay in academic register — precise, correct, but not yet pastoral. Let's work on that shift.

The pastoral turn is not about "dumbing things down." It's about changing your starting point. In an academic paper, you start with the theological framework and work toward application. In a pastoral conversation, you start with the person's question and work toward the truth that addresses it.

Here's a concrete example. A parishioner says: "Father, if Jesus is God, how could he really suffer on the cross? God can't suffer."

Academic response: "The suffering of Christ is attributed to the divine Person through the communication of idioms, since while the divine nature is impassible, the human nature suffered, and both natures subsist in the one hypostasis of the Logos."

That's correct. It's also pastorally useless for most people.

Pastoral response: "You're right that God's divine nature can't suffer. But here's the extraordinary thing about the Incarnation: the Son of God took on a real human nature — a real body, a real heart, real pain. So when Jesus suffered on the cross, he truly suffered in his humanity. And because that humanity belongs to the eternal Son, we can say that God the Son suffered for us. Not that his divine nature was damaged, but that the Person who is God chose to experience our suffering from the inside. That's how deep his love goes."

Notice what happened? The same theological content — the communicatio idiomatum — is present in both answers. But the pastoral version starts with the person's concern, acknowledges what's right about their intuition, and lands on an existential truth they can hold onto: the depth of God's love.

That's the skill your growth plan is developing. And it starts with this: stop thinking about what you need to demonstrate, and start thinking about what the person needs to receive.`
  },
  {
    id: 5,
    title: 'Summary & Reflection Prompts',
    startTime: 400,
    duration: 92,
    description: 'Key takeaways and questions to continue reflecting on before your next assessment.',
    keyPoints: [
      'Chalcedon: one Person, two natures, four boundary adverbs',
      'Heresies recur in pastoral language — listen for them with charity',
      'The pastoral turn: start with the person, not the framework',
      'Practice explaining one doctrine pastorally every day this week'
    ],
    transcript: `Let's land the plane. Here are the three things I want you to carry from this briefing:

First: The hypostatic union is four fences around a mystery. Without confusion, without change, without division, without separation. Inside those fences, we confess that Jesus Christ is one Person — the eternal Son — in two complete natures. You know this. Now let it settle from your memory into your instincts.

Second: Listen with charity. When parishioners speak imprecisely about Christ, they're usually reaching toward a truth they can't quite articulate. Your job is not to correct them but to complete what they're reaching for. That requires hearing what's right in what they said before gently adjusting what's incomplete.

Third: Practice the pastoral turn. This week, pick one doctrine each day — any doctrine you've studied — and explain it out loud as if you were speaking to a specific person: an RCIA candidate, a grieving widow, a skeptical college student, a child preparing for First Communion. The same doctrine, four different people, four different approaches. That exercise builds the muscle you need.

For your reflection journal, here are three prompts:

One: Which of the four Chalcedonian boundary adverbs do you find hardest to explain to a non-theologian? Why?

Two: Think of a time someone asked you a question about Jesus in a non-academic setting. How did you respond? What would you do differently now?

Three: The communicatio idiomatum — how would you explain what it means without ever using the Latin term?

Great work engaging with this material, Liam. Your next audio briefing will cover the Christological controversies in more depth — Apollinarianism, Nestorianism, and Monophysitism — with more pastoral scenarios to practice. Until then, keep articulating.`
  }
];

export default function AIAudioBriefing() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [bookmarkedChapters, setBookmarkedChapters] = useState<number[]>([]);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + playbackSpeed;
          if (next >= episodeInfo.totalDuration) {
            setIsPlaying(false);
            return episodeInfo.totalDuration;
          }
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, playbackSpeed]);

  // Update active chapter based on time
  useEffect(() => {
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (currentTime >= chapters[i].startTime) {
        setActiveChapter(i);
        break;
      }
    }
  }, [currentTime]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const seekTo = (time: number) => {
    setCurrentTime(Math.max(0, Math.min(time, episodeInfo.totalDuration)));
  };

  const jumpToChapter = (chapterIndex: number) => {
    seekTo(chapters[chapterIndex].startTime);
  };

  const toggleBookmark = (chapterId: number) => {
    setBookmarkedChapters(prev =>
      prev.includes(chapterId) ? prev.filter(id => id !== chapterId) : [...prev, chapterId]
    );
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1.0, 1.25, 1.5, 2.0];
    const idx = speeds.indexOf(playbackSpeed);
    setPlaybackSpeed(speeds[(idx + 1) % speeds.length]);
  };

  const progressPercent = (currentTime / episodeInfo.totalDuration) * 100;
  const currentChapter = chapters[activeChapter];
  const chapterProgress = currentChapter
    ? Math.min(100, ((currentTime - currentChapter.startTime) / currentChapter.duration) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/student-growth-plan')} className="text-slate-400 hover:text-white hover:bg-slate-700">
                <Home className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <Headphones className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">AI Audio Briefing</h1>
                  <p className="text-sm text-slate-400">{episodeInfo.series} — Episode {episodeInfo.episode}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-violet-500/20 text-violet-300 border-violet-500/40 px-3 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Generated
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Main Player Area */}
          <div className="col-span-7 space-y-6">
            {/* Album Art / Episode Card */}
            <Card className="border-0 bg-gradient-to-br from-slate-800 to-indigo-900 shadow-2xl shadow-indigo-950/50 overflow-hidden">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-8">
                  {/* Waveform visualization */}
                  <div className="flex items-end justify-center gap-[3px] h-20 mb-6">
                    {Array.from({ length: 48 }, (_, i) => {
                      const isNearCurrent = Math.abs(i - Math.floor((currentTime / episodeInfo.totalDuration) * 48)) < 3;
                      const height = isPlaying && isNearCurrent
                        ? 20 + Math.random() * 60
                        : 8 + Math.sin(i * 0.5) * 20 + 20;
                      const isPast = i < (currentTime / episodeInfo.totalDuration) * 48;
                      return (
                        <div
                          key={i}
                          className={`w-1.5 rounded-full transition-all duration-150 ${
                            isPast
                              ? 'bg-gradient-to-t from-violet-500 to-fuchsia-400'
                              : 'bg-slate-600'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      );
                    })}
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2">{episodeInfo.title}</h2>
                  <p className="text-slate-400 text-sm">{episodeInfo.narrator}</p>
                </div>

                {/* Progress bar */}
                <div className="mb-6">
                  <div
                    className="relative h-2 bg-slate-700 rounded-full cursor-pointer group"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const pct = (e.clientX - rect.left) / rect.width;
                      seekTo(pct * episodeInfo.totalDuration);
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ left: `calc(${progressPercent}% - 8px)` }}
                    />
                    {/* Chapter markers */}
                    {chapters.map((ch, idx) => (
                      <div
                        key={idx}
                        className="absolute top-1/2 -translate-y-1/2 w-1 h-3 bg-slate-500 rounded-full"
                        style={{ left: `${(ch.startTime / episodeInfo.totalDuration) * 100}%` }}
                        title={ch.title}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-slate-500">{formatTime(currentTime)}</span>
                    <span className="text-xs text-slate-500">{formatTime(episodeInfo.totalDuration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={cycleSpeed}
                    className="text-slate-400 hover:text-white hover:bg-slate-700 min-w-[48px]"
                  >
                    {playbackSpeed}x
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => seekTo(currentTime - 15)}
                    className="text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <Rewind className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => activeChapter > 0 && jumpToChapter(activeChapter - 1)}
                    className="text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 shadow-xl shadow-violet-500/30"
                  >
                    {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => activeChapter < chapters.length - 1 && jumpToChapter(activeChapter + 1)}
                    className="text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => seekTo(currentTime + 30)}
                    className="text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <FastForward className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-slate-400 hover:text-white hover:bg-slate-700"
                  >
                    <Volume2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Now Playing Chapter */}
            <Card className="border-0 bg-slate-800/50 backdrop-blur">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
                  <span className="text-xs text-violet-400 font-semibold uppercase tracking-wide">Now Playing</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{currentChapter.title}</h3>
                <p className="text-sm text-slate-400 mb-4">{currentChapter.description}</p>
                <Progress value={chapterProgress} className="h-1.5 mb-4" />
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Key Points</p>
                  {currentChapter.keyPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <ChevronRight className="h-3 w-3 text-violet-400 mt-1 flex-shrink-0" />
                      <p className="text-sm text-slate-300">{point}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transcript */}
            <Card className="border-0 bg-slate-800/50 backdrop-blur">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-slate-400" />
                    Transcript
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="text-slate-400 hover:text-white"
                  >
                    {showTranscript ? 'Collapse' : 'Expand'}
                  </Button>
                </div>
              </CardHeader>
              {showTranscript && (
                <CardContent>
                  <div className="bg-slate-900/50 rounded-lg p-4 max-h-80 overflow-y-auto">
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                      {currentChapter.transcript}
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="col-span-5 space-y-4">
            {/* Chapter List */}
            <Card className="border-0 bg-slate-800/50 backdrop-blur">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <ListMusic className="h-4 w-4 text-violet-400" />
                  Chapters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {chapters.map((ch, idx) => (
                  <div
                    key={ch.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      idx === activeChapter
                        ? 'bg-violet-500/20 border border-violet-500/30'
                        : 'hover:bg-slate-700/50'
                    }`}
                    onClick={() => jumpToChapter(idx)}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      idx === activeChapter
                        ? 'bg-violet-500 text-white'
                        : currentTime > ch.startTime + ch.duration
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-slate-700 text-slate-400'
                    }`}>
                      {currentTime > ch.startTime + ch.duration ? '✓' : idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${idx === activeChapter ? 'text-white' : 'text-slate-300'}`}>
                        {ch.title}
                      </p>
                      <p className="text-xs text-slate-500">{formatTime(ch.startTime)} • {Math.floor(ch.duration / 60)}:{(ch.duration % 60).toString().padStart(2, '0')}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => { e.stopPropagation(); toggleBookmark(ch.id); }}
                      className={`p-1 h-auto ${bookmarkedChapters.includes(ch.id) ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'}`}
                    >
                      <Bookmark className="h-4 w-4" fill={bookmarkedChapters.includes(ch.id) ? 'currentColor' : 'none'} />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Assessment Link */}
            <Card className="border-0 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30 backdrop-blur">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-4 w-4 text-violet-400" />
                  <p className="text-sm font-semibold text-violet-300">Generated from Assessment</p>
                </div>
                <p className="text-xs text-slate-400 mb-3">{episodeInfo.generatedFor}</p>
                <div className="space-y-2">
                  {Object.entries(episodeInfo.linkedScores).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{key}</span>
                        <span className="text-slate-300 font-semibold">{value}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-700 rounded-full">
                        <div
                          className={`h-full rounded-full ${value >= 75 ? 'bg-emerald-500' : value >= 65 ? 'bg-amber-500' : 'bg-red-500'}`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Reading */}
            <Card className="border-0 bg-slate-800/50 backdrop-blur">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-4 w-4 text-slate-400" />
                  <p className="text-sm font-semibold text-slate-300">Related Reading</p>
                </div>
                <div className="space-y-2">
                  {episodeInfo.relatedReading.map((reading, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2 rounded bg-slate-900/30">
                      <Quote className="h-3 w-3 text-violet-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-300">{reading.title}</p>
                        <p className="text-xs text-slate-500">{reading.chapters}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Episode Info */}
            <Card className="border-0 bg-slate-800/50 backdrop-blur">
              <CardContent className="pt-4">
                <p className="text-sm font-semibold text-slate-300 mb-2">About This Briefing</p>
                <p className="text-xs text-slate-400 leading-relaxed">{episodeInfo.description}</p>
                <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTime(episodeInfo.totalDuration)}
                  </span>
                  <span className="flex items-center gap-1">
                    <ListMusic className="h-3 w-3" />
                    {chapters.length} chapters
                  </span>
                </div>
              </CardContent>
            </Card>

            <Button variant="ghost" className="w-full text-sm text-slate-400 hover:text-white hover:bg-slate-700" onClick={() => navigate('/student-growth-plan')}>
              <Home className="h-4 w-4 mr-2" />
              Back to Growth Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
