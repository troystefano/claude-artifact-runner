import { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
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

interface VideoConversationFixedProps {
  questionId: string;
  submissionId: string;
  questionText: string;
  facultyVideoUrl?: string;
  timeLimit?: number;
  maxAttempts?: number;
  onComplete?: (attempts: RecordingAttempt[]) => void;
}

export function VideoConversationFixed({
  questionId,
  submissionId,
  questionText,
  facultyVideoUrl,
  timeLimit = 180,
  maxAttempts = 3,
  onComplete
}: VideoConversationFixedProps) {
  const { toast } = useToast();

  // Layout state - three-way toggle
  const [layoutMode, setLayoutMode] = useState<'split' | 'stacked' | 'student-only'>('split');
  const [showTranscription, setShowTranscription] = useState(false);

  // Recording state
  const [recordingPhase, setRecordingPhase] = useState<'ready' | 'recording' | 'reviewing'>('ready');
  const [attempts, setAttempts] = useState<RecordingAttempt[]>([]);
  const [currentAttemptNumber, setCurrentAttemptNumber] = useState(1);
  const [selectedAttemptForReview, setSelectedAttemptForReview] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Live transcription using Web Speech API
  const [liveTranscript, setLiveTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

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

  // Show video preview when stream is available
  useEffect(() => {
    if (stream && studentVideoRef.current) {
      studentVideoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Show playback for selected attempt
  useEffect(() => {
    if (selectedAttemptForReview !== null && playbackRef.current) {
      const attempt = attempts.find(a => a.attemptNumber === selectedAttemptForReview);
      if (attempt) {
        const url = URL.createObjectURL(attempt.blob);
        playbackRef.current.src = url;
        return () => URL.revokeObjectURL(url);
      }
    }
  }, [selectedAttemptForReview, attempts]);

  // Web Speech API for live transcription
  useEffect(() => {
    if (!showTranscription) return;

    // Check if browser supports Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log('Speech recognition not supported');
      return;
    }

    if (isRecording && !recognitionRef.current) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let interim = '';
          let final = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              final += transcript + ' ';
            } else {
              interim += transcript;
            }
          }

          setLiveTranscript(prev => {
            const combined = (prev + final).trim();
            return combined + (interim ? ' ' + interim : '');
          });
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
        };

        recognition.start();
        recognitionRef.current = recognition;
      } catch (error) {
        console.error('Failed to start speech recognition:', error);
      }
    } else if (!isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, [isRecording, showTranscription]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate time remaining
  const timeRemaining = Math.max(0, timeLimit - recordingTime);

  // Handle start new recording
  const handleStartRecording = async () => {
    if (attempts.length >= maxAttempts) {
      toast({
        title: 'Maximum Attempts Reached',
        description: `You've used all ${maxAttempts} recording attempts.`,
        variant: 'destructive'
      });
      return;
    }

    reset();
    setLiveTranscript('');
    setRecordingPhase('recording');
    await startRecording();
  };

  // Handle upload selected attempt
  const handleUploadAttempt = async (attemptNumber: number) => {
    const attempt = attempts.find(a => a.attemptNumber === attemptNumber);
    if (!attempt) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Step 1: Get upload URL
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

      // Step 2: Upload video
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            setUploadProgress(Math.round((event.loaded / event.total) * 100));
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve();
          } else {
            reject(new Error(`Upload failed with status: ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => reject(new Error('Network error during upload')));

        xhr.open('PUT', uploadUrl);
        xhr.setRequestHeader('Content-Type', attempt.blob.type);
        xhr.send(attempt.blob);
      });

      // Step 3: Complete upload and trigger AI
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
        throw new Error(`Failed to complete upload: ${completeResponse.status}`);
      }

      // Update attempt
      setAttempts(prev => prev.map(a =>
        a.attemptNumber === attemptNumber ? { ...a, videoUrl } : a
      ));

      toast({
        title: 'Upload Complete!',
        description: 'AI processing started. This may take 1-2 minutes.',
      });

      setIsUploading(false);
      onComplete?.(attempts);

    } catch (error: any) {
      console.error('Upload error:', error);
      setIsUploading(false);
      toast({
        title: 'Upload Failed',
        description: error.message || 'Please try again.',
        variant: 'destructive'
      });
    }
  };

  if (!isSupported()) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="w-4 h-4" />
        <AlertDescription>
          Video recording not supported. Please use Chrome, Firefox, or Edge.
        </AlertDescription>
      </Alert>
    );
  }

  const canRecord = attempts.length < maxAttempts;
  const selectedAttempt = selectedAttemptForReview !== null
    ? attempts.find(a => a.attemptNumber === selectedAttemptForReview)
    : null;

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-3">
          <Badge variant="outline">
            Attempt {attempts.length}/{maxAttempts}
          </Badge>
          <Badge variant="secondary">
            Limit: {formatTime(timeLimit)}
          </Badge>
          {isRecording && (
            <Badge variant="destructive">
              <Clock className="w-3 h-3 mr-1" />
              {formatTime(recordingTime)} elapsed · {formatTime(timeRemaining)} remaining
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Three-way toggle switch for layout */}
          <ToggleGroup type="single" value={layoutMode} onValueChange={(v) => v && setLayoutMode(v as any)}>
            <ToggleGroupItem value="split" aria-label="Split view">
              <LayoutGrid className="w-4 h-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="stacked" aria-label="Stacked view">
              <Layout className="w-4 h-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="student-only" aria-label="Student only">
              <Maximize2 className="w-4 h-4" />
            </ToggleGroupItem>
          </ToggleGroup>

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

      {/* Main Video Area with Question Text */}
      <div className={`grid gap-4 ${
        layoutMode === 'split' ? 'md:grid-cols-[300px_1fr_1fr]' :
        layoutMode === 'stacked' ? 'grid-cols-1' :
        'grid-cols-[300px_1fr]'
      }`}>

        {/* Question Text - Always on Left */}
        <Card className="bg-purple-50 border-purple-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Question</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{questionText}</p>
          </CardContent>
        </Card>

        {/* Faculty Video */}
        {facultyVideoUrl && layoutMode !== 'student-only' && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Video className="w-4 h-4" />
                Faculty Prompt
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-black rounded-lg overflow-hidden aspect-video">
                <ReactPlayer
                  url={facultyVideoUrl}
                  controls
                  width="100%"
                  height="100%"
                  config={{
                    file: {
                      attributes: {
                        controlsList: 'nodownload'
                      }
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Student Recording Area */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Your Response
              {isRecording && (
                <Badge variant="destructive" className="animate-pulse ml-auto">
                  ● REC
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Ready State */}
            {recordingPhase === 'ready' && !isRecording && (
              <>
                <div className="bg-gray-100 rounded-lg p-6 aspect-video flex flex-col items-center justify-center">
                  <Video className="w-12 h-12 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    {attempts.length === 0 ? 'Ready to record' : `Attempt ${currentAttemptNumber}`}
                  </p>
                </div>

                <Button
                  onClick={handleStartRecording}
                  disabled={!canRecord}
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {attempts.length === 0 ? 'Start Recording' : `Record Attempt ${currentAttemptNumber}`}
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

                  {/* Timer Overlay */}
                  <div className="absolute top-2 right-2 bg-black/70 px-3 py-1 rounded-full">
                    <span className="text-white font-mono text-sm">
                      {formatTime(recordingTime)} / {formatTime(timeLimit)}
                    </span>
                  </div>

                  {/* REC Indicator */}
                  <div className="absolute top-2 left-2">
                    <Badge variant="destructive" className="animate-pulse">
                      ● REC
                    </Badge>
                  </div>

                  {/* Progress Bar */}
                  <div className="absolute bottom-0 left-0 right-0">
                    <Progress
                      value={(recordingTime / timeLimit) * 100}
                      className="h-2 rounded-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 bg-red-50 rounded text-sm">
                  <span>Time Remaining: {formatTime(timeRemaining)}</span>
                  <span>{Math.round((recordingTime / timeLimit) * 100)}%</span>
                </div>

                <Button
                  onClick={stopRecording}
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

                {/* Multiple attempts selector */}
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
                      `Uploading... ${uploadProgress}%`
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
            <CardTitle className="text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Live Transcription
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded p-3 min-h-[80px] max-h-[150px] overflow-y-auto text-sm">
              {liveTranscript || (
                <span className="text-gray-400 italic text-xs">
                  Speak to see live transcription... (Supported in Chrome/Edge)
                </span>
              )}
            </div>
          </CardContent>
        </Card>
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
