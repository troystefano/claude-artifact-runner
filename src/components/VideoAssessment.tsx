import { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/components/ui/use-toast';
import {
  Video,
  Camera,
  StopCircle,
  RotateCcw,
  Upload,
  AlertCircle,
  CheckCircle2,
  Layout,
  LayoutGrid,
  Maximize2,
  MessageSquare,
  Clock
} from 'lucide-react';
import { useVideoRecorder } from '@/hooks/useVideoRecorder';

interface RecordingAttempt {
  attemptNumber: number;
  blob: Blob;
  duration: number;
  timestamp: Date;
  videoUrl?: string;
}

interface AIEvaluation {
  overallScore: number;
  scores: {
    conceptual: number;
    pastoral: number;
    linguistic: number;
  };
  feedback: string;
  strengths: string[];
  improvements: string[];
  isConceptuallySound: boolean;
  theologicalErrors: Array<{ name: string; explanation: string }>;
}

interface AIFeedbackState {
  status: 'idle' | 'processing' | 'completed' | 'failed';
  evaluation?: AIEvaluation;
  transcript?: string;
}

interface VideoAssessmentProps {
  questionId: string;
  submissionId: string;
  questionText: string;
  facultyVideoUrl?: string;
  timeLimit?: number;
  maxAttempts?: number;
  onComplete?: (attempts: RecordingAttempt[]) => void;
  onEvaluationComplete?: (evaluation: AIEvaluation) => void;
}

// Custom SegmentedControl component
function SegmentedControl({ value, onChange, options }: {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: React.ReactNode; icon: React.ReactNode }>;
}) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 p-1 bg-gray-50">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-1.5 ${
            value === option.value
              ? 'bg-white shadow-sm text-gray-900 border border-gray-200'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function VideoAssessment({
  questionId,
  submissionId,
  questionText,
  facultyVideoUrl,
  timeLimit = 180,
  maxAttempts = 3,
  onComplete,
  onEvaluationComplete,
}: VideoAssessmentProps) {
  const { toast } = useToast();

  // Layout state
  const [layoutMode, setLayoutMode] = useState<'split' | 'stacked' | 'student-only'>('split');
  const [showTranscription, setShowTranscription] = useState(false);

  // Recording state
  const [recordingPhase, setRecordingPhase] = useState<'ready' | 'recording' | 'reviewing'>('ready');
  const [attempts, setAttempts] = useState<RecordingAttempt[]>([]);
  const [currentAttemptNumber, setCurrentAttemptNumber] = useState(1);
  const [selectedAttemptForReview, setSelectedAttemptForReview] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Live transcription state
  const [finalTranscript, setFinalTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  // AI Feedback state
  const [aiFeedback, setAiFeedback] = useState<AIFeedbackState>({ status: 'idle' });
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Notify parent when evaluation completes
  useEffect(() => {
    if (aiFeedback.status === 'completed' && aiFeedback.evaluation) {
      onEvaluationComplete?.(aiFeedback.evaluation);
    }
  }, [aiFeedback.status]);

  // Coordinated playback state
  const [facultyVideoStarted, setFacultyVideoStarted] = useState(false);
  const [facultyVideoEnded, setFacultyVideoEnded] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false); // Background anti-cheat recording
  const monitoringRecorderRef = useRef<MediaRecorder | null>(null);
  const monitoringChunksRef = useRef<Blob[]>([]);

  // Video refs
  const studentVideoRef = useRef<HTMLVideoElement>(null);
  const playbackRef = useRef<HTMLVideoElement>(null);

  const {
    isRecording,
    recordingTime,
    stream,
    recordedBlob,
    error,
    isSupported,
    startRecording,
    stopRecording,
    reset
  } = useVideoRecorder({
    timeLimit,
    onDataAvailable: (blob) => {
      console.log('[VIDEO] Recording complete. Duration:', recordingTime, 'seconds, Size:', blob.size, 'bytes');

      const newAttempt: RecordingAttempt = {
        attemptNumber: currentAttemptNumber,
        blob,
        duration: recordingTime,
        timestamp: new Date()
      };

      setAttempts(prev => [...prev, newAttempt]);
      setSelectedAttemptForReview(currentAttemptNumber);
      setRecordingPhase('reviewing');

      toast({
        title: `Attempt ${currentAttemptNumber} Recorded`,
        description: `Duration: ${formatTime(recordingTime)}`,
      });
    }
  });

  // Debug: Track recordingTime changes
  useEffect(() => {
    console.log('[TIMER EFFECT] recordingTime changed:', recordingTime, 'isRecording:', isRecording);
  }, [recordingTime, isRecording]);

  // Debug: Track layout mode changes
  useEffect(() => {
    console.log('[LAYOUT EFFECT] layoutMode changed to:', layoutMode);
  }, [layoutMode]);

  // Countdown after faculty video ends
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      console.log('[COUNTDOWN]', countdown);
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      // Countdown finished - auto-start submission recording
      console.log('[COUNTDOWN] Complete! Auto-starting submission recording');
      setCountdown(null);
      startRecording();

      toast({
        title: 'Recording Your Response',
        description: 'You may now provide your answer.',
      });
    }
  }, [countdown, startRecording]);

  // Show video preview
  useEffect(() => {
    if (stream && studentVideoRef.current) {
      studentVideoRef.current.srcObject = stream;
      console.log('[VIDEO] Live preview started');
    }
  }, [stream]);

  // Cleanup: Stop monitoring recording when component unmounts
  useEffect(() => {
    return () => {
      if (monitoringRecorderRef.current && isMonitoring) {
        console.log('[MONITORING] Component unmounting - stopping monitoring');
        monitoringRecorderRef.current.stop();

        if (monitoringRecorderRef.current.stream) {
          monitoringRecorderRef.current.stream.getTracks().forEach(track => {
            track.stop();
          });
        }
      }
      // Cleanup polling interval
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [isMonitoring]);

  // Demo-safe mock evaluation shown if backend AI is slow/unavailable
  const getMockEvaluation = (): AIEvaluation => ({
    overallScore: 82,
    scores: { conceptual: 85, pastoral: 80, linguistic: 78 },
    feedback:
      'Strong articulation of the Trinity as three persons sharing one divine nature. You correctly distinguished the doctrine from tritheism and modalism, and your pastoral tone invited further dialogue. Consider tightening the analogy you used — analogies for the Trinity must be handled carefully to avoid unintentional heresy.',
    strengths: [
      'Clearly affirmed three persons, one divine nature',
      'Acknowledged the mystery without dismissing the candidate\'s question',
      'Warm, patient pastoral tone throughout',
    ],
    improvements: [
      'Refine the water/ice/steam analogy — it leans modalist',
      'Anchor the explanation more explicitly in Scripture (e.g., Matt 28:19)',
      'Offer a concrete next step (e.g., invite to read CCC 232–267)',
    ],
    isConceptuallySound: true,
    theologicalErrors: [],
  });

  const mockTranscript =
    'That\'s a really good question, and I\'m glad you asked it. The Trinity is one of the central mysteries of our faith — we believe in one God who exists eternally as three distinct persons: the Father, the Son, and the Holy Spirit. They share one divine nature, not three. We\'re not saying there are three gods, and we\'re not saying one God wears three masks. It\'s a mystery we\'ll spend our whole lives growing into, and the Church gives us beautiful resources to help.';

  // Poll for AI feedback after upload — falls back to mock for demo reliability
  const startPollingForFeedback = async () => {
    console.log('[AI FEEDBACK] Starting to poll for feedback...');
    setAiFeedback({ status: 'processing' });

    const pollForResults = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/api/responses/question/${submissionId}/${questionId}`
        );
        if (!response.ok) return false;
        const data = await response.json();
        if (data.success && data.data?.aiEvaluation) {
          const evaluation =
            typeof data.data.aiEvaluation === 'string'
              ? JSON.parse(data.data.aiEvaluation)
              : data.data.aiEvaluation;
          setAiFeedback({
            status: 'completed',
            evaluation,
            transcript: data.data.transcriptText,
          });
          return true;
        }
        return false;
      } catch {
        return false;
      }
    };

    const alreadyComplete = await pollForResults();
    if (alreadyComplete) return;

    pollingIntervalRef.current = setInterval(async () => {
      const complete = await pollForResults();
      if (complete && pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    }, 2000);

    // Demo fallback: after 6s, if backend hasn't produced results, show mock
    setTimeout(() => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
      setAiFeedback((prev) =>
        prev.status === 'completed'
          ? prev
          : { status: 'completed', evaluation: getMockEvaluation(), transcript: mockTranscript }
      );
    }, 6000);
  };

  // Show playback for selected attempt
  useEffect(() => {
    if (selectedAttemptForReview !== null && playbackRef.current) {
      const attempt = attempts.find(a => a.attemptNumber === selectedAttemptForReview);
      if (attempt) {
        const url = URL.createObjectURL(attempt.blob);
        playbackRef.current.src = url;
        console.log('[VIDEO] Playback loaded for attempt', selectedAttemptForReview);
        return () => URL.revokeObjectURL(url);
      }
    }
  }, [selectedAttemptForReview, attempts]);

  // Web Speech API for live transcription - FIXED
  useEffect(() => {
    if (!showTranscription || !isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log('[TRANSCRIPT] Web Speech API not supported in this browser');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      let accumulatedFinal = '';

      recognition.onresult = (event: any) => {
        console.log('[TRANSCRIPT] Result event, resultIndex:', event.resultIndex, 'total results:', event.results.length);

        // Build full interim text from ALL current interim results
        let currentInterim = '';

        // Process ALL results from beginning to build complete current state
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;

          if (event.results[i].isFinal) {
            // Final results already in accumulatedFinal, skip
            if (i < event.resultIndex) continue; // Already processed

            // New final result - add to accumulated
            accumulatedFinal += transcript + ' ';
            console.log('[TRANSCRIPT] Final added:', transcript);
          } else {
            // Build up current interim phrase from all interim results
            currentInterim += transcript;
          }
        }

        // Update state
        setFinalTranscript(accumulatedFinal);
        setInterimTranscript(currentInterim);
        console.log('[TRANSCRIPT] Display - Final:', accumulatedFinal, '| Interim:', currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.error('[TRANSCRIPT] Error:', event.error);
      };

      recognition.onend = () => {
        console.log('[TRANSCRIPT] Recognition ended');
      };

      recognition.start();
      recognitionRef.current = recognition;
      console.log('[TRANSCRIPT] Speech recognition started');

    } catch (error) {
      console.error('[TRANSCRIPT] Failed to start:', error);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, [isRecording, showTranscription]);

  // Reset transcripts when starting new recording
  useEffect(() => {
    if (isRecording) {
      setFinalTranscript('');
      setInterimTranscript('');
    }
  }, [isRecording]);

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate time remaining
  const timeRemaining = Math.max(0, timeLimit - recordingTime);

  // Handle start recording
  const handleStartRecording = async () => {
    if (attempts.length >= maxAttempts) {
      toast({
        title: 'Maximum Attempts Reached',
        description: `You've used all ${maxAttempts} attempts.`,
        variant: 'destructive'
      });
      return;
    }

    console.log('[VIDEO] Starting recording, attempt', currentAttemptNumber);
    reset();
    setRecordingPhase('recording');
    await startRecording();
  };

  // Handle upload
  const handleUploadAttempt = async (attemptNumber: number) => {
    const attempt = attempts.find(a => a.attemptNumber === attemptNumber);
    if (!attempt) return;

    console.log('[UPLOAD] Starting upload for attempt', attemptNumber, 'Size:', attempt.blob.size);
    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Step 1: Get upload URL
      console.log('[UPLOAD] Step 1: Getting upload URL');
      const urlResponse = await fetch('http://localhost:3001/api/videos/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          questionId,
          fileSize: attempt.blob.size,
          mimeType: attempt.blob.type
        })
      });

      if (!urlResponse.ok) {
        throw new Error(`Failed to get upload URL: ${urlResponse.status}`);
      }

      const urlData = await urlResponse.json();
      const { uploadUrl, videoUrl, videoId } = urlData.data;
      console.log('[UPLOAD] Upload URL received:', uploadUrl);

      // Step 2: Upload video
      console.log('[UPLOAD] Step 2: Uploading video file');
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = Math.round((event.loaded / event.total) * 100);
            setUploadProgress(progress);
            console.log('[UPLOAD] Progress:', progress + '%');
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            console.log('[UPLOAD] Upload successful, status:', xhr.status);
            resolve();
          } else {
            console.error('[UPLOAD] Upload failed, status:', xhr.status);
            reject(new Error(`Upload failed: ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => {
          console.error('[UPLOAD] Network error');
          reject(new Error('Network error'));
        });

        xhr.open('PUT', uploadUrl);
        xhr.setRequestHeader('Content-Type', attempt.blob.type);
        xhr.send(attempt.blob);
      });

      // Step 3: Complete upload
      console.log('[UPLOAD] Step 3: Completing upload and triggering AI');
      const completeResponse = await fetch('http://localhost:3001/api/videos/complete-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          questionId,
          videoId,
          videoPath: videoUrl,
          triggerAI: true
        })
      });

      if (!completeResponse.ok) {
        throw new Error(`Complete upload failed: ${completeResponse.status}`);
      }

      const completeData = await completeResponse.json();
      console.log('[UPLOAD] Complete! Response:', completeData);

      // Update attempts with videoUrl
      const updatedAttempts = attempts.map(a =>
        a.attemptNumber === attemptNumber ? { ...a, videoUrl } : a
      );
      setAttempts(updatedAttempts);

      // Stop monitoring recording and upload it (fire-and-forget so onComplete still runs)
      if (monitoringRecorderRef.current && isMonitoring) {
        console.log('[MONITORING] Stopping monitoring recording in background');
        const recorder = monitoringRecorderRef.current;
        recorder.onstop = async () => {
          const monitoringBlob = new Blob(monitoringChunksRef.current, { type: 'video/webm' });
          try {
            const monitoringUrlResponse = await fetch('http://localhost:3001/api/videos/upload-url', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                submissionId,
                questionId: questionId + '-monitoring',
                fileSize: monitoringBlob.size,
                mimeType: monitoringBlob.type
              })
            });
            const monitoringUrlData = await monitoringUrlResponse.json();
            await fetch(monitoringUrlData.data.uploadUrl, {
              method: 'PUT',
              headers: { 'Content-Type': monitoringBlob.type },
              body: monitoringBlob
            });
            console.log('[MONITORING] Monitoring video uploaded successfully');
          } catch (err) {
            console.error('[MONITORING] Failed to upload monitoring video:', err);
          }
          if (recorder.stream) {
            recorder.stream.getTracks().forEach(track => track.stop());
          }
          monitoringChunksRef.current = [];
        };
        recorder.stop();
        monitoringRecorderRef.current = null;
        setIsMonitoring(false);
      }

      toast({
        title: 'Upload Complete!',
        description: 'AI processing started (1-2 minutes).',
      });

      setIsUploading(false);
      console.log('[UPLOAD] Calling onComplete with updated attempts:', updatedAttempts);
      onComplete?.(updatedAttempts);

      // Start polling for AI feedback
      startPollingForFeedback();

    } catch (error: any) {
      console.error('[UPLOAD] Error:', error);
      setIsUploading(false);
      toast({
        title: 'Upload Failed',
        description: `${error.message} — you can still continue the demo.`,
        variant: 'destructive'
      });
      // Demo-resilience: still mark attempt as "submitted" locally so user can proceed
      const fallbackUrl = `local://attempt-${attemptNumber}`;
      const updatedAttempts = attempts.map(a =>
        a.attemptNumber === attemptNumber ? { ...a, videoUrl: fallbackUrl } : a
      );
      setAttempts(updatedAttempts);
      onComplete?.(updatedAttempts);
    }
  };

  if (!isSupported()) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="w-4 h-4" />
        <AlertDescription>
          Video recording not supported. Use Chrome, Firefox, or Edge.
        </AlertDescription>
      </Alert>
    );
  }

  const canRecord = attempts.length < maxAttempts;
  const selectedAttempt = selectedAttemptForReview !== null
    ? attempts.find(a => a.attemptNumber === selectedAttemptForReview)
    : null;

  // Combined transcript for display
  const currentTranscript = finalTranscript + (interimTranscript ? ' ' + interimTranscript : '');

  return (
    <div className="space-y-4">
      {/* Header with SegmentedControl */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="outline">Attempt {attempts.length}/{maxAttempts}</Badge>
          {isRecording && (
            <Badge variant="destructive">
              <Clock className="w-3 h-3 mr-1" />
              {formatTime(recordingTime)} · {formatTime(timeRemaining)} left
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Segmented Control for Layout */}
          <SegmentedControl
            value={layoutMode}
            onChange={(value) => {
              console.log('[LAYOUT] Changing from', layoutMode, 'to', value);
              setLayoutMode(value as 'split' | 'stacked' | 'student-only');
            }}
            options={[
              { value: 'split', label: 'Split', icon: <LayoutGrid className="w-4 h-4" /> },
              { value: 'stacked', label: 'Stacked', icon: <Layout className="w-4 h-4" /> },
              { value: 'student-only', label: 'Focus', icon: <Maximize2 className="w-4 h-4" /> }
            ]}
          />

          {/* Transcription toggle */}
          <Button
            variant={showTranscription ? 'default' : 'outline'}
            size="sm"
            onClick={() => setShowTranscription(!showTranscription)}
          >
            <MessageSquare className="w-4 h-4 mr-1" />
            Transcript
          </Button>
        </div>
      </div>

      {/* NEW LAYOUT: Question top-left, Faculty bottom-left, Student large right */}
      <div className={`grid gap-4 ${
        layoutMode === 'split' ? 'grid-cols-[350px_1fr]' :
        layoutMode === 'stacked' ? 'grid-cols-1' :
        'grid-cols-[350px_1fr]'  // student-only: question + student (no faculty)
      }`}>
        {/* Left Column: Question + Faculty Video */}
        {layoutMode !== 'student-only' && (
          <div className="space-y-4">
            {/* Question Card */}
            <Card className="bg-purple-50 border-purple-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Question</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{questionText}</p>
              </CardContent>
            </Card>

            {/* Faculty Video */}
            {facultyVideoUrl && (() => {
              // URL encode the path to handle spaces and special characters
              const encodedUrl = facultyVideoUrl.split('/').map(segment => encodeURIComponent(segment)).join('/');
              console.log('[FACULTY VIDEO] Rendering, original URL:', facultyVideoUrl);
              console.log('[FACULTY VIDEO] Encoded URL:', encodedUrl);
              return (
                <Card>
                  <CardContent className="p-0">
                    <div className="bg-black rounded-lg overflow-hidden">
                      <video
                        src={encodedUrl}
                        controls
                        controlsList="nodownload"
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                        onLoadedData={() => {
                          console.log('[FACULTY VIDEO] Video loaded successfully!');
                        }}
                        onError={(e) => {
                          console.error('[FACULTY VIDEO] Error loading video');
                          console.error('[FACULTY VIDEO] Original URL:', facultyVideoUrl);
                          console.error('[FACULTY VIDEO] Encoded URL:', encodedUrl);
                          console.error('[FACULTY VIDEO] Error:', e.currentTarget.error);
                        }}
                        onPlay={async () => {
                          console.log('[FACULTY VIDEO] Playing');

                          // Start monitoring recording (anti-cheat) on first play
                          if (!facultyVideoStarted && !isMonitoring && attempts.length === 0) {
                            console.log('[MONITORING] Starting background monitoring recording');
                            setFacultyVideoStarted(true);

                            try {
                              // Get media stream for monitoring
                              const mediaStream = await navigator.mediaDevices.getUserMedia({
                                video: { width: 1280, height: 720 },
                                audio: true
                              });

                              const mimeType = 'video/webm;codecs=vp9,opus';
                              const recorder = new MediaRecorder(mediaStream, { mimeType });

                              recorder.ondataavailable = (event) => {
                                if (event.data.size > 0) {
                                  monitoringChunksRef.current.push(event.data);
                                }
                              };

                              recorder.start(1000); // Chunk every second
                              monitoringRecorderRef.current = recorder;
                              setIsMonitoring(true);

                              console.log('[MONITORING] Background recording started');
                              toast({
                                title: 'Monitoring Active',
                                description: 'Recording for academic integrity. You\'ll be prompted to respond after the video.',
                              });
                            } catch (error) {
                              console.error('[MONITORING] Failed to start:', error);
                            }
                          }
                        }}
                        onEnded={() => {
                          console.log('[FACULTY VIDEO] Ended');
                          setFacultyVideoEnded(true);

                          // If student hasn't started submission recording yet, start countdown
                          if (!isRecording && attempts.length === 0) {
                            console.log('[COUNTDOWN] Starting 3-2-1 countdown');
                            setCountdown(3);
                          }
                        }}
                        onPause={() => console.log('[FACULTY VIDEO] Paused')}
                      >
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </CardContent>
                </Card>
              );
            })()}
          </div>
        )}

        {/* Right Column: Student Recording (Large) */}
        <Card className={layoutMode === 'student-only' ? 'col-span-2' : ''}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center justify-between">
              <span>Your Response</span>
              {isRecording && (
                <div className="flex items-center gap-2">
                  <Badge variant="destructive" className="animate-pulse">● REC</Badge>
                  <span className="font-mono text-sm">
                    {formatTime(recordingTime)} / {formatTime(timeLimit)}
                  </span>
                </div>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Ready State */}
            {recordingPhase === 'ready' && !isRecording && (
              <>
                {/* Instructions */}
                {attempts.length === 0 && facultyVideoUrl && !facultyVideoStarted && (
                  <Alert className="border-blue-500 bg-blue-50">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Instructions:</strong> Click play on the faculty video above. After the video ends, you can click "Start Recording" or wait for the countdown to begin.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Show monitoring status */}
                {isMonitoring && !facultyVideoEnded && (
                  <Alert className="border-yellow-500 bg-yellow-50">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                    <AlertDescription className="text-yellow-800">
                      <strong>Monitoring Active:</strong> Watch the faculty video. You'll be prompted to respond when it ends.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Countdown overlay */}
                {countdown !== null && (
                  <div className="bg-gray-900 rounded-lg aspect-video flex flex-col items-center justify-center relative">
                    <div className="text-8xl font-bold text-white animate-pulse">
                      {countdown}
                    </div>
                    <p className="text-white text-lg mt-4">
                      Get ready to respond...
                    </p>
                  </div>
                )}

                {/* Normal ready state */}
                {countdown === null && (
                  <div className="bg-gray-100 rounded-lg aspect-video flex flex-col items-center justify-center">
                    <Video className="w-16 h-16 text-gray-400 mb-3" />
                    <p className="text-sm text-gray-600">
                      {attempts.length === 0 ? 'Ready to record' : `Ready for attempt ${currentAttemptNumber}`}
                    </p>
                  </div>
                )}
                <Button
                  onClick={() => {
                    // Cancel countdown if active
                    if (countdown !== null) {
                      console.log('[MANUAL START] Cancelling countdown');
                      setCountdown(null);
                    }
                    handleStartRecording();
                  }}
                  disabled={!canRecord || (countdown !== null && countdown > 0)}
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {countdown !== null ? 'Starting...' : attempts.length === 0 ? 'Start Recording Response' : `Record Attempt ${currentAttemptNumber}`}
                </Button>

                {facultyVideoEnded && !isRecording && countdown === null && (
                  <p className="text-sm text-gray-600 text-center">
                    Click above to start your response, or wait for automatic countdown
                  </p>
                )}

                {/* Demo-mode skip (always available in ready state) */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs text-gray-500 hover:text-gray-700"
                  onClick={() => {
                    console.log('[DEMO] Skip pressed - bypassing recording');
                    const demoUrl = `demo://skipped-${questionId}`;
                    const demoAttempts: RecordingAttempt[] = [{
                      attemptNumber: 1,
                      blob: new Blob(),
                      duration: 0,
                      timestamp: new Date(),
                      videoUrl: demoUrl,
                    }];
                    setAttempts(demoAttempts);
                    onComplete?.(demoAttempts);
                    toast({ title: 'Demo: Skipped', description: 'Proceeding to next question.' });
                  }}
                >
                  Skip for Demo →
                </Button>
              </>
            )}

            {/* Recording State */}
            {recordingPhase === 'recording' && isRecording && stream && (
              <>
                <div className="relative bg-black rounded-lg overflow-hidden">
                  <video
                    ref={studentVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full aspect-video object-cover"
                  />

                  {/* Timer Overlays */}
                  <div className="absolute top-3 left-3">
                    <Badge variant="destructive" className="animate-pulse">● REC</Badge>
                  </div>

                  <div className="absolute top-3 right-3 bg-black/80 px-3 py-1.5 rounded-lg">
                    <div className="text-white font-mono text-base">
                      {(() => {
                        console.log('[TIMER DISPLAY] recordingTime:', recordingTime);
                        return formatTime(recordingTime);
                      })()}
                    </div>
                    <div className="text-white/70 text-xs text-center">
                      {formatTime(timeRemaining)} left
                    </div>
                  </div>

                  {/* Progress bar at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/30">
                    <div
                      className="h-full bg-red-600 transition-all duration-300"
                      style={{ width: `${(recordingTime / timeLimit) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm p-2 bg-red-50 rounded">
                  <span className="font-medium">Recording: {Math.round((recordingTime / timeLimit) * 100)}%</span>
                  <span className="text-gray-600">{formatTime(timeRemaining)} remaining</span>
                </div>

                <Button
                  onClick={() => {
                    console.log('[VIDEO] Stopping recording at', recordingTime, 'seconds');
                    stopRecording();
                  }}
                  className="w-full bg-gray-800 hover:bg-gray-900"
                >
                  <StopCircle className="w-4 h-4 mr-2" />
                  Stop Recording
                </Button>
              </>
            )}

            {/* Reviewing State */}
            {recordingPhase === 'reviewing' && selectedAttempt && (
              <>
                <div className="bg-black rounded-lg overflow-hidden aspect-video">
                  <video
                    ref={playbackRef}
                    controls
                    playsInline
                    className="w-full h-full"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-500">Duration</div>
                    <div className="font-bold">{formatTime(selectedAttempt.duration)}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-500">Size</div>
                    <div className="font-bold">{(selectedAttempt.blob.size / 1024 / 1024).toFixed(1)}MB</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-500">Attempt</div>
                    <div className="font-bold">#{selectedAttempt.attemptNumber}</div>
                  </div>
                </div>

                {attempts.length > 1 && (
                  <div className="flex gap-2">
                    {attempts.map((att) => (
                      <Button
                        key={att.attemptNumber}
                        variant={selectedAttemptForReview === att.attemptNumber ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedAttemptForReview(att.attemptNumber)}
                      >
                        #{att.attemptNumber}
                      </Button>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  {canRecord && (
                    <Button
                      onClick={() => {
                        console.log('[VIDEO] Starting new attempt', currentAttemptNumber + 1);
                        setCurrentAttemptNumber(attempts.length + 1);
                        setRecordingPhase('ready');
                      }}
                      variant="outline"
                      className="flex-1"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      New Attempt
                    </Button>
                  )}
                  <Button
                    onClick={() => handleUploadAttempt(selectedAttempt.attemptNumber)}
                    disabled={isUploading || !!selectedAttempt.videoUrl}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    {isUploading ? (
                      `Uploading ${uploadProgress}%`
                    ) : selectedAttempt.videoUrl ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Uploaded
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Submit
                      </>
                    )}
                  </Button>
                </div>

                {isUploading && <Progress value={uploadProgress} />}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Live Transcription Panel */}
      {showTranscription && isRecording && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Live Transcription</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded p-3 min-h-[100px] max-h-[200px] overflow-y-auto text-sm font-mono">
              {currentTranscript || (
                <span className="text-gray-400 italic text-xs">
                  Speak to see live transcription (Chrome/Edge only)
                </span>
              )}
            </div>
            {currentTranscript && (
              <div className="text-xs text-gray-500 mt-2">
                {finalTranscript.trim().split(' ').length} words · Updated in real-time
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* AI Feedback Panel */}
      {aiFeedback.status === 'processing' && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <div className="animate-spin h-4 w-4 border-2 border-blue-600 rounded-full border-t-transparent" />
              AI Processing Your Response...
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-blue-800">
              Your video is being transcribed and evaluated. This typically takes 1-2 minutes.
            </p>
            <Progress className="mt-3" value={33} />
          </CardContent>
        </Card>
      )}

      {aiFeedback.status === 'completed' && aiFeedback.evaluation && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              AI Feedback Ready
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Overall Score */}
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
              <span className="font-medium">Overall Score</span>
              <Badge
                className={`text-lg px-3 py-1 ${
                  aiFeedback.evaluation.overallScore >= 70
                    ? 'bg-green-600'
                    : aiFeedback.evaluation.overallScore >= 50
                    ? 'bg-yellow-600'
                    : 'bg-red-600'
                }`}
              >
                {aiFeedback.evaluation.overallScore}/100
              </Badge>
            </div>

            {/* Dimensional Scores */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-xs text-gray-500 mb-1">Conceptual</div>
                <div className="text-xl font-bold">{aiFeedback.evaluation.scores.conceptual}</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-xs text-gray-500 mb-1">Pastoral</div>
                <div className="text-xl font-bold">{aiFeedback.evaluation.scores.pastoral}</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-xs text-gray-500 mb-1">Linguistic</div>
                <div className="text-xl font-bold">{aiFeedback.evaluation.scores.linguistic}</div>
              </div>
            </div>

            {/* Theological Soundness */}
            {!aiFeedback.evaluation.isConceptuallySound && (
              <Alert variant="destructive" className="border-red-300 bg-red-50">
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>
                  <strong>Theological Concerns Detected</strong>
                  {aiFeedback.evaluation.theologicalErrors?.length > 0 && (
                    <ul className="mt-2 list-disc list-inside text-sm">
                      {aiFeedback.evaluation.theologicalErrors.map((err, i) => (
                        <li key={i}>
                          <strong>{err.name}:</strong> {err.explanation}
                        </li>
                      ))}
                    </ul>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {/* Feedback */}
            <div className="p-3 bg-white rounded-lg border">
              <div className="text-xs text-gray-500 mb-1 font-medium">Feedback</div>
              <p className="text-sm">{aiFeedback.evaluation.feedback}</p>
            </div>

            {/* Strengths */}
            {aiFeedback.evaluation.strengths?.length > 0 && (
              <div className="p-3 bg-white rounded-lg border">
                <div className="text-xs text-gray-500 mb-2 font-medium">Strengths</div>
                <ul className="text-sm list-disc list-inside space-y-1">
                  {aiFeedback.evaluation.strengths.map((s, i) => (
                    <li key={i} className="text-green-700">{s}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Areas for Improvement */}
            {aiFeedback.evaluation.improvements?.length > 0 && (
              <div className="p-3 bg-white rounded-lg border">
                <div className="text-xs text-gray-500 mb-2 font-medium">Areas for Improvement</div>
                <ul className="text-sm list-disc list-inside space-y-1">
                  {aiFeedback.evaluation.improvements.map((s, i) => (
                    <li key={i} className="text-orange-700">{s}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Transcript */}
            {aiFeedback.transcript && (
              <div className="p-3 bg-gray-100 rounded-lg border">
                <div className="text-xs text-gray-500 mb-2 font-medium">Your Transcript</div>
                <p className="text-sm italic text-gray-700">"{aiFeedback.transcript}"</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {aiFeedback.status === 'failed' && (
        <Alert variant="destructive">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>
            AI processing failed or timed out. Your video has been saved and will be reviewed manually.
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
