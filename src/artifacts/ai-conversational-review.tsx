import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  Send,
  Lightbulb,
  BookOpen,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Clock,
  ArrowUp,
  GraduationCap,
  Flame,
  Search,
  PenLine,
  Star
} from 'lucide-react';

type Message = {
  id: number;
  role: 'ai' | 'student';
  content: string;
  timestamp: string;
  feedbackTag?: 'strength' | 'probe' | 'correction' | 'summary';
};

const sessionInfo = {
  topic: 'The Hypostatic Union',
  domain: 'Christology',
  linkedAssessment: 'Christology Assessment (Oct 2024)',
  targetAreas: ['Chalcedonian Definition', 'Two Natures Doctrine', 'Pastoral Articulation'],
  sessionGoal: 'Strengthen understanding of how the two natures of Christ relate in the one Person, and practice explaining this pastorally.',
  difficulty: 'Configuration I',
  estimatedMinutes: 20
};

const conversationScript: Message[] = [
  {
    id: 1,
    role: 'ai',
    content: "Welcome, Liam. Today we're going to explore the hypostatic union together — specifically, how the two natures of Christ relate in the one divine Person. This came up in your recent Christology assessment, where your doctrinal precision was strong but the pastoral articulation could be sharper.\n\nLet's start with something foundational. In your own words, what does the Council of Chalcedon teach about the relationship between Christ's divine and human natures?",
    timestamp: '2:00 PM',
    feedbackTag: undefined
  },
  {
    id: 2,
    role: 'student',
    content: "Chalcedon teaches that Christ has two natures — divine and human — that are united in one Person. The natures aren't mixed together or separated. They defined it with those four negative adverbs: without confusion, without change, without division, without separation.",
    timestamp: '2:01 PM'
  },
  {
    id: 3,
    role: 'ai',
    content: "That's a solid foundation — you've correctly identified the four negative adverbs (the \"four fences\" as some theologians call them) and the key affirmation of two natures in one Person.",
    timestamp: '2:02 PM',
    feedbackTag: 'strength'
  },
  {
    id: 4,
    role: 'ai',
    content: "Now let me press a bit deeper. The Chalcedonian definition tells us what the union is *not* — but what does it affirm positively? If a fellow seminarian asked you, \"Okay, but what *is* the hypostatic union actually saying?\", how would you explain the positive content?",
    timestamp: '2:02 PM',
    feedbackTag: 'probe'
  },
  {
    id: 5,
    role: 'student',
    content: "The positive content is that... the one Person of the Son — the Logos, the second Person of the Trinity — is the single subject of both natures. So it's not that there's a human person and a divine person joined together. There's one divine Person who possesses a complete human nature and a complete divine nature. The human nature doesn't have its own separate personhood — it subsists in the Person of the Word. That's what the enhypostasis idea gets at.",
    timestamp: '2:04 PM'
  },
  {
    id: 6,
    role: 'ai',
    content: "Excellent — you've articulated something that many students struggle with. The *enhypostasis* is exactly right: Christ's human nature doesn't lack personhood; rather, it is personalized in the Logos. That's a crucial distinction.\n\nYou've clearly internalized this at the theological level. Now here's where your assessment flagged an opportunity for growth:",
    timestamp: '2:05 PM',
    feedbackTag: 'strength'
  },
  {
    id: 7,
    role: 'ai',
    content: "Imagine you're at a parish Bible study. A woman raises her hand and says: *\"Father, if Jesus is God, how could he really suffer on the cross? God can't suffer.\"*\n\nHow would you respond to her — not in academic language, but in a way she can genuinely understand and that gives her something to hold onto in her faith?",
    timestamp: '2:05 PM',
    feedbackTag: 'probe'
  },
  {
    id: 8,
    role: 'student',
    content: "That's a great question, and I think I'd say something like: \"You're right that God, in his divine nature, cannot suffer — theologians call that divine impassibility. But here's what makes the Incarnation so extraordinary: when the Son of God became man, he took on a real human nature — a human body and a human soul. So when Jesus suffered on the cross, he truly suffered in his humanity. And because that humanity belongs to a divine Person — the eternal Son — we can truly say that God the Son suffered for us. Not that the divine nature was damaged, but that the Person who is God chose to experience our suffering from the inside. That's how deep God's love goes.\"",
    timestamp: '2:07 PM'
  },
  {
    id: 9,
    role: 'ai',
    content: "Liam, that was a genuinely pastoral response. Let me highlight what you did well:\n\n• You **validated her question** rather than dismissing it\n• You **used accessible language** while maintaining theological precision\n• You **connected the doctrine to God's love** — giving her something to hold onto existentially\n• You correctly employed the *communicatio idiomatum* (attributing suffering to the divine Person through the human nature) without ever using that term\n\nThis is notably stronger than your assessment response, where you stayed in a more academic register. What felt different about how you approached it just now?",
    timestamp: '2:08 PM',
    feedbackTag: 'summary'
  },
  {
    id: 10,
    role: 'student',
    content: "I think because you framed it as a real person asking — I wasn't trying to get the right answer on a test, I was trying to help someone. That changes how I think about what to include and what language to use.",
    timestamp: '2:09 PM'
  },
  {
    id: 11,
    role: 'ai',
    content: "That's an important self-awareness. The knowledge is there; the shift is in *mode* — from demonstrating knowledge to serving a person. That's exactly the pastoral register your formation is developing.\n\nLet's try one more scenario to build on this momentum. Ready?",
    timestamp: '2:10 PM',
    feedbackTag: 'strength'
  }
];

export default function AIConversationalReview() {
  const navigate = useNavigate();
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [scriptIndex, setScriptIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [topicsExplored, setTopicsExplored] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [visibleMessages]);

  const startSession = () => {
    setSessionStarted(true);
    setIsTyping(true);
    setTimeout(() => {
      setVisibleMessages([conversationScript[0]]);
      setScriptIndex(1);
      setIsTyping(false);
      inputRef.current?.focus();
    }, 1200);
  };

  const handleSend = () => {
    if (!currentInput.trim() && scriptIndex < conversationScript.length) {
      const nextMsg = conversationScript[scriptIndex];
      if (nextMsg.role === 'student') {
        setVisibleMessages(prev => [...prev, nextMsg]);
        setScriptIndex(scriptIndex + 1);
        setCurrentInput('');
        advanceAI(scriptIndex + 1);
      }
    } else if (currentInput.trim()) {
      const customMsg: Message = {
        id: Date.now(),
        role: 'student',
        content: currentInput,
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      };
      setVisibleMessages(prev => [...prev, customMsg]);
      setCurrentInput('');
      let nextAI = scriptIndex;
      while (nextAI < conversationScript.length && conversationScript[nextAI].role === 'student') {
        nextAI++;
      }
      setScriptIndex(nextAI);
      advanceAI(nextAI);
    }
  };

  const advanceAI = (fromIndex: number) => {
    let idx = fromIndex;
    const aiMessages: Message[] = [];
    while (idx < conversationScript.length && conversationScript[idx].role === 'ai') {
      aiMessages.push(conversationScript[idx]);
      idx++;
    }
    if (aiMessages.length > 0) {
      setIsTyping(true);
      let delay = 1200;
      aiMessages.forEach((msg, i) => {
        setTimeout(() => {
          setVisibleMessages(prev => [...prev, msg]);
          if (msg.feedbackTag === 'probe') {
            setTopicsExplored(prev => Math.min(prev + 1, sessionInfo.targetAreas.length));
          }
          if (i === aiMessages.length - 1) {
            setIsTyping(false);
            setScriptIndex(idx);
            inputRef.current?.focus();
          }
        }, delay);
        delay += 1000;
      });
    }
  };

  const handleUseScripted = () => {
    if (scriptIndex < conversationScript.length && conversationScript[scriptIndex].role === 'student') {
      setCurrentInput(conversationScript[scriptIndex].content);
      inputRef.current?.focus();
    }
  };

  const feedbackConfig: Record<string, { icon: typeof Star; label: string; accent: string; bg: string; border: string }> = {
    strength: { icon: Star, label: 'Affirming Strength', accent: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    probe: { icon: Search, label: 'Deepening Question', accent: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
    correction: { icon: PenLine, label: 'Gentle Correction', accent: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
    summary: { icon: GraduationCap, label: 'Formative Summary', accent: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200' },
  };

  const progressPercent = Math.round((topicsExplored / sessionInfo.targetAreas.length) * 100);

  // Format text with basic markdown-like rendering
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold
      let parts = line.split(/(\*\*[^*]+\*\*)/g).map((segment, j) => {
        if (segment.startsWith('**') && segment.endsWith('**')) {
          return <strong key={j} className="font-semibold">{segment.slice(2, -2)}</strong>;
        }
        // Italics
        const italicParts = segment.split(/(\*[^*]+\*)/g).map((s, k) => {
          if (s.startsWith('*') && s.endsWith('*') && !s.startsWith('**')) {
            return <em key={k} className="italic text-slate-600">{s.slice(1, -1)}</em>;
          }
          return s;
        });
        return <span key={j}>{italicParts}</span>;
      });
      return (
        <span key={i}>
          {i > 0 && <br />}
          {parts}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Minimal top bar */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-stone-200/60 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/student-growth-plan')}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-[15px] font-semibold text-stone-800 tracking-tight">Socratic Review</h1>
                  <span className="text-stone-300">·</span>
                  <span className="text-[13px] text-stone-500">{sessionInfo.topic}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {sessionStarted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 rounded-full">
                  <div className="flex gap-0.5">
                    {sessionInfo.targetAreas.map((_, idx) => (
                      <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-colors ${idx < topicsExplored ? 'bg-emerald-500' : 'bg-stone-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-stone-500 ml-1">{topicsExplored}/{sessionInfo.targetAreas.length}</span>
                </div>
              )}
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-violet-50 text-violet-600 rounded-full">
                <Sparkles className="h-3 w-3" />
                <span className="text-xs font-medium">AI Session</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!sessionStarted ? (
        /* Welcome / Intro Screen */
        <div className="max-w-2xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            {/* Warm organic indicator instead of robot */}
            <div className="relative inline-flex mb-8">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 flex items-center justify-center shadow-sm">
                <Flame className="h-8 w-8 text-amber-600" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-lg flex items-center justify-center shadow-sm">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-light text-stone-800 mb-2 tracking-tight">
              Socratic Dialogue
            </h2>
            <p className="text-lg text-stone-500 font-light">{sessionInfo.topic}</p>
          </div>

          <p className="text-center text-stone-600 text-[15px] leading-relaxed max-w-md mx-auto mb-10">
            {sessionInfo.sessionGoal}
          </p>

          <div className="space-y-3 mb-10 max-w-sm mx-auto">
            {sessionInfo.targetAreas.map((area, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2.5 px-4 bg-white rounded-2xl border border-stone-150 shadow-sm">
                <div className="w-7 h-7 rounded-lg bg-stone-100 flex items-center justify-center text-xs font-semibold text-stone-500">
                  {idx + 1}
                </div>
                <span className="text-sm text-stone-700">{area}</span>
              </div>
            ))}
          </div>

          <div className="bg-amber-50/60 border border-amber-200/50 rounded-2xl p-5 mb-10 max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-800/80 leading-relaxed">
                Your AI tutor will guide you through a Socratic dialogue — probing your understanding and helping you articulate concepts pastorally. There are no wrong answers.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={startSession}
              className="inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white rounded-2xl text-[15px] font-medium hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/10 hover:shadow-xl hover:shadow-stone-900/15 active:scale-[0.98]"
            >
              Begin Dialogue
              <ChevronRight className="h-4 w-4" />
            </button>
            <p className="text-xs text-stone-400 mt-3 flex items-center justify-center gap-1">
              <Clock className="h-3 w-3" />
              About {sessionInfo.estimatedMinutes} minutes
            </p>
          </div>
        </div>
      ) : (
        /* Conversation View */
        <div className="max-w-6xl mx-auto flex" style={{ height: 'calc(100vh - 57px)' }}>
          {/* Main conversation */}
          <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? 'mr-0' : 'mr-80'}`}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-2xl mx-auto px-6 py-8 space-y-1">
                {visibleMessages.map((msg, msgIdx) => {
                  const isAI = msg.role === 'ai';
                  const config = msg.feedbackTag ? feedbackConfig[msg.feedbackTag] : null;
                  const TagIcon = config?.icon;
                  const isFirstInGroup = msgIdx === 0 || visibleMessages[msgIdx - 1].role !== msg.role;

                  return (
                    <div key={msg.id} className={`${isFirstInGroup ? 'pt-6' : 'pt-1'}`}>
                      {isAI ? (
                        /* AI Message — clean, left-aligned, prose-like */
                        <div className="relative">
                          {isFirstInGroup && (
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                                <Flame className="h-3 w-3 text-amber-600" />
                              </div>
                              <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">Tutor</span>
                              {config && TagIcon && (
                                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.accent} ${config.border} border`}>
                                  <TagIcon className="h-3 w-3" />
                                  {config.label}
                                </span>
                              )}
                            </div>
                          )}
                          {!isFirstInGroup && config && TagIcon && (
                            <div className="mb-3 ml-8">
                              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.accent} ${config.border} border`}>
                                <TagIcon className="h-3 w-3" />
                                {config.label}
                              </span>
                            </div>
                          )}
                          <div className="ml-8 text-[15px] text-stone-700 leading-[1.75] selection:bg-amber-100">
                            {renderContent(msg.content)}
                          </div>
                          <div className="ml-8 mt-1.5">
                            <span className="text-[11px] text-stone-300">{msg.timestamp}</span>
                          </div>
                        </div>
                      ) : (
                        /* Student Message — gentle distinction, warm background */
                        <div className="relative">
                          {isFirstInGroup && (
                            <div className="flex items-center gap-2 mb-3 justify-end">
                              <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">Liam</span>
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-blue-600">LO</span>
                              </div>
                            </div>
                          )}
                          <div className="ml-12 bg-gradient-to-br from-blue-50/80 to-indigo-50/60 border border-blue-100/60 rounded-2xl rounded-tr-md px-5 py-4">
                            <p className="text-[15px] text-stone-700 leading-[1.75]">
                              {renderContent(msg.content)}
                            </p>
                          </div>
                          <div className="text-right mt-1.5 mr-1">
                            <span className="text-[11px] text-stone-300">{msg.timestamp}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                        <Flame className="h-3 w-3 text-amber-600" />
                      </div>
                      <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">Tutor</span>
                    </div>
                    <div className="ml-8 flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-pulse" style={{ animationDelay: '0ms', animationDuration: '1.4s' }} />
                        <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-pulse" style={{ animationDelay: '200ms', animationDuration: '1.4s' }} />
                        <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-pulse" style={{ animationDelay: '400ms', animationDuration: '1.4s' }} />
                      </div>
                      <span className="text-xs text-stone-300 italic">thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-stone-200/60 bg-white/60 backdrop-blur-xl">
              <div className="max-w-2xl mx-auto px-6 py-4">
                {scriptIndex < conversationScript.length && conversationScript[scriptIndex]?.role === 'student' && (
                  <button
                    onClick={handleUseScripted}
                    className="inline-flex items-center gap-1.5 text-xs text-violet-500 hover:text-violet-600 mb-2 px-2 py-1 rounded-lg hover:bg-violet-50 transition-colors"
                  >
                    <Lightbulb className="h-3 w-3" />
                    Load demo response
                  </button>
                )}
                <div className="relative">
                  <textarea
                    ref={inputRef}
                    placeholder="Share your thoughts..."
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    rows={1}
                    className="w-full resize-none rounded-2xl border border-stone-200 bg-white px-5 py-3.5 pr-14 text-[15px] text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-900/5 focus:border-stone-300 transition-all leading-relaxed"
                    style={{ minHeight: '52px', maxHeight: '160px' }}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = 'auto';
                      target.style.height = Math.min(target.scrollHeight, 160) + 'px';
                    }}
                  />
                  <button
                    onClick={handleSend}
                    disabled={isTyping || (!currentInput.trim() && !(scriptIndex < conversationScript.length && conversationScript[scriptIndex]?.role === 'student'))}
                    className="absolute right-2.5 bottom-2.5 w-9 h-9 rounded-xl bg-stone-900 text-white flex items-center justify-center hover:bg-stone-800 disabled:bg-stone-200 disabled:text-stone-400 transition-all active:scale-95"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[11px] text-stone-300 mt-2 text-center">
                  Press Enter to send · Shift+Enter for new line
                </p>
              </div>
            </div>
          </div>

          {/* Side panel — floating, minimal */}
          <div className={`fixed right-0 top-[57px] bottom-0 w-80 bg-white/90 backdrop-blur-xl border-l border-stone-200/60 overflow-y-auto transition-transform duration-300 ${sidebarCollapsed ? 'translate-x-full' : 'translate-x-0'}`}>
            <div className="p-6 space-y-6">
              {/* Session Progress */}
              <div>
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Session Progress</h3>
                <div className="space-y-2.5">
                  {sessionInfo.targetAreas.map((area, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all ${
                        idx < topicsExplored
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'bg-stone-100 text-stone-400'
                      }`}>
                        {idx < topicsExplored ? '✓' : idx + 1}
                      </div>
                      <span className={`text-sm transition-colors ${idx < topicsExplored ? 'text-stone-700' : 'text-stone-400'}`}>
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <Progress value={progressPercent} className="h-1" />
                </div>
              </div>

              <div className="h-px bg-stone-100" />

              {/* Assessment Context */}
              <div>
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Assessment Context</h3>
                <p className="text-xs text-stone-500 mb-3">{sessionInfo.linkedAssessment}</p>
                <div className="space-y-3">
                  {[
                    { label: 'Doctrinal Precision', value: 78, color: 'emerald' },
                    { label: 'Pastoral Articulation', value: 65, color: 'amber' },
                    { label: 'Pastoral Readiness', value: 70, color: 'amber' }
                  ].map(({ label, value, color }) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-stone-500">{label}</span>
                        <span className="font-semibold text-stone-700">{value}%</span>
                      </div>
                      <div className="h-1 bg-stone-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${color === 'emerald' ? 'bg-emerald-400' : 'bg-amber-400'}`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-stone-100" />

              {/* Session Info */}
              <div>
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">How This Helps</h3>
                <ul className="space-y-2.5">
                  {[
                    'Low-stakes articulation practice',
                    'Adaptive follow-up questions',
                    'Pastoral register development',
                    'Transcript for advisor review'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-500">
                      <div className="w-1 h-1 rounded-full bg-stone-300 mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px bg-stone-100" />

              {/* Actions */}
              <div className="space-y-2">
                <button
                  onClick={() => navigate('/student-growth-plan')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm text-stone-500 hover:text-stone-700 rounded-xl border border-stone-200 hover:bg-stone-50 transition-all"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Growth Plan
                </button>
                <button
                  onClick={() => { setVisibleMessages([]); setScriptIndex(0); setSessionStarted(false); setTopicsExplored(1); }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-50 transition-all"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart Session
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
