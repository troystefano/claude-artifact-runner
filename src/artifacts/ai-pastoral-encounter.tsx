import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Sparkles,
  Clock,
  ChevronRight,
  Users,
  MapPin,
  MessageCircle,
  Volume2,
  VolumeX,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Star,
  Target,
  BookOpen,
  TrendingUp,
  Award,
  RotateCcw,
  Flame
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type Scenario = {
  id: string;
  title: string;
  topic: string;
  audience: string;
  setting: string;
  stimulatingQuestions: string[];
};

type TranscriptEntry = {
  id: string;
  role: 'student' | 'audience';
  content: string;
  timestamp: Date;
  isFinal: boolean;
};

type AssessmentDimension = {
  score: number;
  feedback: string;
};

type Assessment = {
  dimensions: {
    doctrinalAccuracy: AssessmentDimension;
    pastoralSensitivity: AssessmentDimension;
    audienceAdaptation: AssessmentDimension;
    clarityOfExplanation: AssessmentDimension;
    engagementQuality: AssessmentDimension;
    useOfSources: AssessmentDimension;
  };
  overallScore: number;
  strengths: string[];
  growthAreas: string[];
  theologicalNotes: Array<{ observation: string; assessment: string; note: string }>;
  pastoralReflection: string;
  questionsAddressed: { total: number; addressed: number; missed: string[] };
};

type Phase = 'select' | 'preparing' | 'conversation' | 'assessing' | 'results';

// ─── Scenarios (static for prototype, fetched from API in production) ────────

const scenarios: Scenario[] = [
  {
    id: 'canon-of-scripture',
    title: 'Development of the Canon of Scripture',
    topic: 'How the Bible came together and what it means for Catholic faith',
    audience: 'Parish catechetical talk — young adult and mid-career group',
    setting: 'Parish hall after evening Mass',
    stimulatingQuestions: [
      'How did the Bible come together as a Bible?',
      'What does this process tell us about the Bible\'s relation to the Church?',
      'Why do Catholics and Protestants have different canons?'
    ]
  },
  {
    id: 'trinity-as-love',
    title: 'The Trinity as the Mystery of God as Love',
    topic: 'What the Trinity reveals about God being love',
    audience: 'Parish catechetical talk — mature group of committed Catholics',
    setting: 'Parish conference room, evening session',
    stimulatingQuestions: [
      'What do we believe about the Trinity?',
      'Where does this teaching come from?',
      'How does the Trinity show the meaning of "God is love"?'
    ]
  },
  {
    id: 'new-atheism',
    title: 'How to Respond to the New Atheism',
    topic: 'Engaging New Atheist claims about God',
    audience: 'Campus ministry — college-age, mixed Catholics and Protestants',
    setting: 'University student center, evening talk',
    stimulatingQuestions: [
      'Who are the new atheists and what do they claim?',
      'How can Catholics persuasively respond?',
      'How can Catholics rediscover the mystery of God?'
    ]
  },
  {
    id: 'sacraments-of-initiation',
    title: 'Introduction to the Sacraments of Initiation',
    topic: 'How Baptism, Confirmation, and Eucharist bring us into Christ',
    audience: 'Parish RCIA — African-American and Haitian mix',
    setting: 'Parish RCIA classroom, weeknight session',
    stimulatingQuestions: [
      'How do the sacraments bring us into Christ and the Trinitarian life?',
      'How do the sacraments of initiation relate to one another?'
    ]
  },
  {
    id: 'god-in-suffering',
    title: 'Where is God in Suffering?',
    topic: 'Theodicy and the meaning of suffering',
    audience: 'Campus ministry — college-age, mixed crowd after a tragedy',
    setting: 'University chapel, packed after a recent disaster',
    stimulatingQuestions: [
      'How could a good God allow such suffering?',
      'How do you respond to skeptics AND those who rationalize suffering?',
      'Can suffering be redemptive?'
    ]
  },
  {
    id: 'social-justice',
    title: 'Church Teaching on Social Justice',
    topic: 'Catholic Social Teaching in a polarized society',
    audience: 'Parish men\'s group — politically conservative group',
    setting: 'Parish meeting room, Saturday morning',
    stimulatingQuestions: [
      'What does the Church teach regarding Social Justice?',
      'How can Catholic social teaching overcome political divisions?'
    ]
  },
  {
    id: 'mary-and-church',
    title: 'Relationship between Mary and the Church',
    topic: 'Marian theology and ecclesiology',
    audience: 'Campus ministry — mixed Catholics and Protestants',
    setting: 'University common room, ecumenical discussion',
    stimulatingQuestions: [
      'What is the relationship between Mary and the Church?',
      'Can this make Catholic Mariology more understandable for Protestants?'
    ]
  },
  {
    id: 'vatican-ii',
    title: 'The Hermeneutic of Vatican II',
    topic: 'How to interpret and receive Vatican II today',
    audience: 'Young adult group — committed Catholics, mostly college-aged',
    setting: 'Parish young adult gathering, Sunday evening',
    stimulatingQuestions: [
      'How has Vatican II been received?',
      'What should be our hermeneutic of Vatican II?',
      'How is this an ongoing task for us today?'
    ]
  }
];

const API_BASE = 'http://localhost:3001/api/pastoral';

// ─── Component ───────────────────────────────────────────────────────────────

export default function AIPastoralEncounter() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('select');
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [currentAIText, setCurrentAIText] = useState('');
  const [currentUserText, setCurrentUserText] = useState('');

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript, currentAIText, currentUserText]);

  // Timer
  useEffect(() => {
    if (phase === 'conversation' && isConnected) {
      timerRef.current = window.setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase, isConnected]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // ─── WebRTC Connection ─────────────────────────────────────────────────────

  const startConversation = useCallback(async (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setPhase('preparing');
    setConnectionError(null);
    setTranscript([]);
    setElapsedTime(0);
    setCurrentAIText('');
    setCurrentUserText('');

    try {
      // 1. Get ephemeral token from our backend
      const tokenRes = await fetch(`${API_BASE}/realtime-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId: scenario.id })
      });

      if (!tokenRes.ok) {
        const err = await tokenRes.json();
        throw new Error(err.error || `Token request failed: ${tokenRes.status}`);
      }

      const tokenData = await tokenRes.json();
      const ephemeralKey = tokenData.data.client_secret?.value;
      if (!ephemeralKey) throw new Error('No ephemeral key received');

      // 2. Create peer connection
      const pc = new RTCPeerConnection();
      pcRef.current = pc;

      // Audio playback
      const audioEl = document.createElement('audio');
      audioEl.autoplay = true;
      audioRef.current = audioEl;
      pc.ontrack = (e) => { audioEl.srcObject = e.streams[0]; };

      // Capture microphone
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      pc.addTrack(stream.getTracks()[0]);

      // Data channel for events
      const dc = pc.createDataChannel('oai-events');
      dcRef.current = dc;

      dc.onopen = () => {
        setIsConnected(true);
        setPhase('conversation');

        // Send initial response.create to get AI to speak first
        dc.send(JSON.stringify({
          type: 'response.create',
          response: {
            modalities: ['audio', 'text'],
          }
        }));
      };

      dc.onmessage = (e) => {
        const event = JSON.parse(e.data);
        handleRealtimeEvent(event);
      };

      dc.onclose = () => {
        setIsConnected(false);
      };

      // SDP exchange
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const sdpRes = await fetch('https://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ephemeralKey}`,
          'Content-Type': 'application/sdp',
        },
        body: offer.sdp,
      });

      if (!sdpRes.ok) {
        throw new Error(`SDP exchange failed: ${sdpRes.status}`);
      }

      const answerSdp = await sdpRes.text();
      await pc.setRemoteDescription({ type: 'answer', sdp: answerSdp });

    } catch (error: any) {
      console.error('Connection error:', error);
      setConnectionError(error.message);
      setPhase('select');
    }
  }, []);

  // Handle incoming realtime events
  const handleRealtimeEvent = useCallback((event: any) => {
    switch (event.type) {
      case 'response.audio_transcript.delta':
        // AI is speaking — accumulate text
        setCurrentAIText(prev => prev + (event.delta || ''));
        setIsAISpeaking(true);
        break;

      case 'response.audio_transcript.done':
        // AI finished speaking — commit to transcript
        setCurrentAIText(prev => {
          if (prev.trim()) {
            setTranscript(t => [...t, {
              id: `ai-${Date.now()}`,
              role: 'audience',
              content: prev.trim(),
              timestamp: new Date(),
              isFinal: true
            }]);
          }
          return '';
        });
        setIsAISpeaking(false);
        break;

      case 'conversation.item.input_audio_transcription.completed':
        // User finished speaking — add to transcript
        if (event.transcript?.trim()) {
          setTranscript(t => [...t, {
            id: `user-${Date.now()}`,
            role: 'student',
            content: event.transcript.trim(),
            timestamp: new Date(),
            isFinal: true
          }]);
          setCurrentUserText('');
        }
        break;

      case 'input_audio_buffer.speech_started':
        setCurrentUserText('Speaking...');
        break;

      case 'input_audio_buffer.speech_stopped':
        setCurrentUserText('');
        break;

      case 'response.done':
        setIsAISpeaking(false);
        break;

      case 'error':
        console.error('Realtime error:', event.error);
        setConnectionError(event.error?.message || 'Unknown error');
        break;
    }
  }, []);

  // ─── Controls ──────────────────────────────────────────────────────────────

  const toggleMute = () => {
    if (streamRef.current) {
      const track = streamRef.current.getAudioTracks()[0];
      track.enabled = !track.enabled;
      setIsMuted(!track.enabled);
    }
  };

  const toggleSpeaker = () => {
    if (audioRef.current) {
      audioRef.current.muted = isSpeakerOn;
      setIsSpeakerOn(!isSpeakerOn);
    }
  };

  const endConversation = async () => {
    // Disconnect WebRTC
    if (dcRef.current) dcRef.current.close();
    if (pcRef.current) pcRef.current.close();
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    if (timerRef.current) clearInterval(timerRef.current);
    setIsConnected(false);

    // Assess the conversation
    setPhase('assessing');

    try {
      const assessRes = await fetch(`${API_BASE}/assess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: selectedScenario!.id,
          transcript: transcript.map(t => ({
            role: t.role === 'student' ? 'student' : 'audience',
            content: t.content
          }))
        })
      });

      if (assessRes.ok) {
        const data = await assessRes.json();
        setAssessment(data.data);
      } else {
        console.error('Assessment failed');
      }
    } catch (err) {
      console.error('Assessment error:', err);
    }

    setPhase('results');
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  // PHASE: Topic Selection
  if (phase === 'select') {
    return (
      <div className="min-h-screen bg-stone-50">
        <div className="bg-white/80 backdrop-blur-xl border-b border-stone-200/60 sticky top-0 z-20">
          <div className="max-w-5xl mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => navigate('/student-growth-plan')} className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-all">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div>
                  <h1 className="text-[15px] font-semibold text-stone-800 tracking-tight">Pastoral Practice Encounters</h1>
                  <p className="text-[13px] text-stone-500">Voice conversation with AI audience members</p>
                </div>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1.5 bg-violet-50 text-violet-600 rounded-full">
                <Sparkles className="h-3 w-3" />
                <span className="text-xs font-medium">AI Voice</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8">
          {/* Intro */}
          <div className="text-center mb-10">
            <div className="relative inline-flex mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 flex items-center justify-center shadow-sm">
                <Mic className="h-7 w-7 text-amber-600" />
              </div>
            </div>
            <h2 className="text-2xl font-light text-stone-800 mb-2 tracking-tight">
              Practice Teaching to Real Audiences
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto text-[15px]">
              Have a live voice conversation with an AI-simulated audience member. Practice explaining theology to specific people in specific settings — and receive formative feedback.
            </p>
          </div>

          {connectionError && (
            <div className="max-w-lg mx-auto mb-8 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">Connection Error</p>
                <p className="text-xs text-red-600 mt-1">{connectionError}</p>
              </div>
            </div>
          )}

          {/* Scenario Grid */}
          <div className="grid grid-cols-2 gap-4">
            {scenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => startConversation(scenario)}
                className="group text-left bg-white rounded-2xl border border-stone-200 p-5 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/50 transition-all active:scale-[0.99]"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-[15px] font-semibold text-stone-800 leading-tight pr-4 group-hover:text-stone-900">
                    {scenario.title}
                  </h3>
                  <ChevronRight className="h-4 w-4 text-stone-300 group-hover:text-stone-500 flex-shrink-0 mt-0.5 transition-colors" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="h-3.5 w-3.5 text-stone-400" />
                  <span className="text-xs text-stone-500">{scenario.audience}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-3.5 w-3.5 text-stone-400" />
                  <span className="text-xs text-stone-500">{scenario.setting}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {scenario.stimulatingQuestions.slice(0, 2).map((q, i) => (
                    <span key={i} className="text-[10px] text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full truncate max-w-[200px]">
                      {q}
                    </span>
                  ))}
                  {scenario.stimulatingQuestions.length > 2 && (
                    <span className="text-[10px] text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full">
                      +{scenario.stimulatingQuestions.length - 2} more
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PHASE: Preparing
  if (phase === 'preparing') {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-10 w-10 text-amber-400 animate-spin mx-auto mb-6" />
          <h2 className="text-xl font-light text-white mb-2">Connecting...</h2>
          <p className="text-sm text-stone-400">
            Setting up voice channel with {selectedScenario?.title}
          </p>
          <p className="text-xs text-stone-500 mt-4">
            Please allow microphone access when prompted
          </p>
        </div>
      </div>
    );
  }

  // PHASE: Live Conversation
  if (phase === 'conversation') {
    return (
      <div className="h-screen bg-stone-900 flex flex-col">
        {/* Minimal top bar */}
        <div className="bg-stone-900/90 backdrop-blur-xl border-b border-stone-800 px-6 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-sm font-medium text-white">{selectedScenario?.title}</h1>
              <p className="text-xs text-stone-500">{selectedScenario?.audience}</p>
            </div>
            <div className="flex items-center gap-3">
              {isConnected && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-400">Live</span>
                </div>
              )}
              <span className="text-xs text-stone-500 font-mono">{formatTime(elapsedTime)}</span>
            </div>
          </div>
        </div>

        {/* Main content: transcript + context */}
        <div className="flex-1 flex overflow-hidden">
          {/* Transcript area */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-2xl mx-auto px-6 py-6 space-y-4">
              {/* Opening context */}
              <div className="text-center py-4 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-stone-800 rounded-full mb-3">
                  <MapPin className="h-3 w-3 text-stone-500" />
                  <span className="text-xs text-stone-400">{selectedScenario?.setting}</span>
                </div>
                <p className="text-xs text-stone-600">The audience member will begin the conversation.</p>
              </div>

              {/* Transcript entries */}
              {transcript.map((entry) => (
                <div key={entry.id} className={`${entry.role === 'student' ? 'ml-12' : 'mr-12'}`}>
                  {entry.role === 'audience' ? (
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                          <Users className="h-2.5 w-2.5 text-amber-400" />
                        </div>
                        <span className="text-[10px] font-medium text-stone-500 uppercase tracking-wider">Audience Member</span>
                      </div>
                      <p className="text-[15px] text-stone-300 leading-[1.75] ml-7">{entry.content}</p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 justify-end">
                        <span className="text-[10px] font-medium text-stone-500 uppercase tracking-wider">You</span>
                        <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center">
                          <span className="text-[8px] font-bold text-blue-400">LO</span>
                        </div>
                      </div>
                      <div className="bg-blue-500/10 border border-blue-500/10 rounded-2xl rounded-tr-md px-4 py-3">
                        <p className="text-[15px] text-stone-300 leading-[1.75]">{entry.content}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Live AI text (streaming) */}
              {currentAIText && (
                <div className="mr-12">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                      <Users className="h-2.5 w-2.5 text-amber-400" />
                    </div>
                    <span className="text-[10px] font-medium text-stone-500 uppercase tracking-wider">Audience Member</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse" />
                      <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }} />
                    </div>
                  </div>
                  <p className="text-[15px] text-stone-400 leading-[1.75] ml-7 italic">{currentAIText}</p>
                </div>
              )}

              {/* User speaking indicator */}
              {currentUserText && (
                <div className="ml-12 text-right">
                  <span className="text-xs text-blue-400 animate-pulse">{currentUserText}</span>
                </div>
              )}

              <div ref={transcriptEndRef} />
            </div>
          </div>

          {/* Right panel: context */}
          <div className="w-72 bg-stone-800/50 border-l border-stone-800 p-5 overflow-y-auto hidden lg:block">
            <h3 className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider mb-3">Questions to Address</h3>
            <div className="space-y-2">
              {selectedScenario?.stimulatingQuestions.map((q, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-md bg-stone-700 flex items-center justify-center text-[9px] text-stone-400 flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed">{q}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-stone-700">
              <h3 className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider mb-2">Tips</h3>
              <ul className="space-y-1.5">
                {[
                  'Match your language to the audience',
                  'Validate questions before answering',
                  'Use analogies and concrete examples',
                  'Connect doctrine to lived experience'
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[11px] text-stone-500">
                    <div className="w-0.5 h-0.5 rounded-full bg-stone-600 mt-1.5 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom controls */}
        <div className="bg-stone-900 border-t border-stone-800 px-6 py-5">
          <div className="max-w-md mx-auto flex items-center justify-center gap-4">
            <button
              onClick={toggleMute}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                isMuted ? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/30' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <button
              onClick={endConversation}
              className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-500/20 transition-all active:scale-95"
            >
              <PhoneOff className="h-6 w-6" />
            </button>

            <button
              onClick={toggleSpeaker}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                !isSpeakerOn ? 'bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              {isSpeakerOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
          </div>
          <p className="text-center text-[11px] text-stone-600 mt-3">
            Speak naturally — the AI will respond when you pause
          </p>
        </div>
      </div>
    );
  }

  // PHASE: Assessing
  if (phase === 'assessing') {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <Loader2 className="h-10 w-10 text-amber-500 animate-spin mx-auto mb-6" />
          <h2 className="text-xl font-light text-stone-800 mb-2">Evaluating Your Performance</h2>
          <p className="text-sm text-stone-500 mb-6">
            Analyzing your pastoral communication across doctrinal accuracy, audience adaptation, and pastoral sensitivity...
          </p>
          <div className="bg-white rounded-2xl border border-stone-200 p-4 text-left">
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">Conversation Summary</p>
            <p className="text-sm text-stone-600">
              {transcript.length} exchanges · {formatTime(elapsedTime)} duration · {selectedScenario?.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // PHASE: Results
  if (phase === 'results') {
    const dims = assessment?.dimensions;
    const dimensionList = dims ? [
      { key: 'doctrinalAccuracy', label: 'Doctrinal Accuracy', icon: BookOpen, ...dims.doctrinalAccuracy },
      { key: 'pastoralSensitivity', label: 'Pastoral Sensitivity', icon: Flame, ...dims.pastoralSensitivity },
      { key: 'audienceAdaptation', label: 'Audience Adaptation', icon: Users, ...dims.audienceAdaptation },
      { key: 'clarityOfExplanation', label: 'Clarity', icon: MessageCircle, ...dims.clarityOfExplanation },
      { key: 'engagementQuality', label: 'Engagement', icon: Star, ...dims.engagementQuality },
      { key: 'useOfSources', label: 'Scripture & Tradition', icon: Target, ...dims.useOfSources },
    ] : [];

    return (
      <div className="min-h-screen bg-stone-50">
        <div className="bg-white/80 backdrop-blur-xl border-b border-stone-200/60 sticky top-0 z-20">
          <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
            <div>
              <h1 className="text-[15px] font-semibold text-stone-800">Session Complete</h1>
              <p className="text-[13px] text-stone-500">{selectedScenario?.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setPhase('select'); setAssessment(null); setTranscript([]); }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-stone-500 hover:text-stone-700 rounded-xl hover:bg-stone-100 transition-all"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New Encounter
              </button>
              <button
                onClick={() => navigate('/student-growth-plan')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-stone-500 hover:text-stone-700 rounded-xl hover:bg-stone-100 transition-all"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Growth Plan
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          {assessment ? (
            <div className="space-y-6">
              {/* Overall Score */}
              <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center">
                <div className="relative inline-flex mb-4">
                  <div className={`w-24 h-24 rounded-3xl flex items-center justify-center text-3xl font-light text-white ${
                    assessment.overallScore >= 80 ? 'bg-gradient-to-br from-emerald-500 to-green-600' :
                    assessment.overallScore >= 60 ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
                    'bg-gradient-to-br from-red-500 to-rose-600'
                  }`}>
                    {assessment.overallScore}
                  </div>
                </div>
                <h2 className="text-xl font-light text-stone-800 mb-1">Overall Performance</h2>
                <p className="text-sm text-stone-500">
                  {formatTime(elapsedTime)} conversation · {transcript.length} exchanges · {assessment.questionsAddressed.addressed}/{assessment.questionsAddressed.total} questions addressed
                </p>
              </div>

              {/* Dimension Scores */}
              <div className="grid grid-cols-3 gap-3">
                {dimensionList.map((dim) => {
                  const Icon = dim.icon;
                  return (
                    <div key={dim.key} className="bg-white rounded-2xl border border-stone-200 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="h-3.5 w-3.5 text-stone-400" />
                        <span className="text-xs font-medium text-stone-500">{dim.label}</span>
                      </div>
                      <div className="flex items-end gap-2 mb-2">
                        <span className={`text-2xl font-light ${
                          dim.score >= 80 ? 'text-emerald-600' : dim.score >= 60 ? 'text-amber-600' : 'text-red-600'
                        }`}>{dim.score}</span>
                        <span className="text-xs text-stone-400 mb-1">/100</span>
                      </div>
                      <div className="h-1 bg-stone-100 rounded-full overflow-hidden mb-2">
                        <div className={`h-full rounded-full ${
                          dim.score >= 80 ? 'bg-emerald-400' : dim.score >= 60 ? 'bg-amber-400' : 'bg-red-400'
                        }`} style={{ width: `${dim.score}%` }} />
                      </div>
                      <p className="text-[11px] text-stone-500 leading-relaxed">{dim.feedback}</p>
                    </div>
                  );
                })}
              </div>

              {/* Strengths & Growth */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-stone-200 p-5">
                  <h3 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Strengths
                  </h3>
                  <ul className="space-y-2">
                    {assessment.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                        <div className="w-1 h-1 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-2xl border border-stone-200 p-5">
                  <h3 className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5" /> Areas for Growth
                  </h3>
                  <ul className="space-y-2">
                    {assessment.growthAreas.map((g, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                        <div className="w-1 h-1 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pastoral Reflection */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
                  Formative Reflection
                </h3>
                <div className="text-[15px] text-stone-700 leading-[1.75] whitespace-pre-line">
                  {assessment.pastoralReflection}
                </div>
              </div>

              {/* Transcript Review */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">
                  Conversation Transcript
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {transcript.map((entry) => (
                    <div key={entry.id} className={`${entry.role === 'student' ? 'ml-8' : 'mr-8'}`}>
                      <div className={`flex items-center gap-1.5 mb-1 ${entry.role === 'student' ? 'justify-end' : ''}`}>
                        <span className="text-[10px] font-medium text-stone-400 uppercase tracking-wider">
                          {entry.role === 'student' ? 'You' : 'Audience'}
                        </span>
                      </div>
                      <div className={`rounded-xl px-4 py-2.5 ${
                        entry.role === 'student'
                          ? 'bg-blue-50 border border-blue-100'
                          : 'bg-stone-50 border border-stone-100'
                      }`}>
                        <p className="text-sm text-stone-700 leading-relaxed">{entry.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* No assessment available (API error) */
            <div className="text-center py-16">
              <AlertTriangle className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h2 className="text-xl font-light text-stone-800 mb-2">Assessment Unavailable</h2>
              <p className="text-sm text-stone-500 mb-6">The AI assessment could not be generated. Your transcript is preserved below.</p>

              <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-2xl mx-auto text-left">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">Transcript</h3>
                <div className="space-y-2">
                  {transcript.map((entry) => (
                    <p key={entry.id} className="text-sm text-stone-600">
                      <strong>{entry.role === 'student' ? 'You' : 'Audience'}:</strong> {entry.content}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => { setPhase('select'); setAssessment(null); }} className="px-4 py-2 bg-stone-900 text-white rounded-xl text-sm">
                  Try Another Encounter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
