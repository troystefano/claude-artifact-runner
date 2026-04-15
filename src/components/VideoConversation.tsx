import { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import {
  Video,
  Camera,
  StopCircle,
  PlayCircle,
  RotateCcw,
  Upload,
  AlertCircle,
  CheckCircle2,
  Layout,
  LayoutGrid,
  Maximize2,
  Mic,
  MicOff,
  MessageSquare,
  Eye,
  EyeOff,
  Clock
} from 'lucide-react';
import { useVideoRecorder } from '@/hooks/useVideoRecorder';

interface RecordingAttempt {
  attemptNumber: number;
  blob: Blob;
  duration: number;
  timestamp: Date;
  videoUrl?: string;
  transcription?: string;
  score?: number;
}

interface VideoConversationProps {
  questionId: string;
  submissionId: string;
  questionText: string;
  facultyVideoUrl?: string;
  timeLimit?: number; // seconds
  maxAttempts?: number;
  evaluationMode?: 'best' | 'latest' | 'average' | 'all'; // How to evaluate multiple attempts
  onComplete?: (attempts: RecordingAttempt[]) => void;
}

export function VideoConversation({
  questionId,
  submissionId,
  questionText,
  facultyVideoUrl,
  timeLimit = 180,
  maxAttempts = 3,
  evaluationMode = 'best',
  onComplete
}: VideoConversationProps) {
  const { toast } = useToast();

  // Layout state
  const [layoutMode, setLayoutMode] = useState<'split' | 'stacked' | 'student-only'>('split');
  const [showTranscription, setShowTranscription] = useState(true);
  const [showFacultyVideo, setShowFacultyVideo] = useState(true);

  // Recording state
  const [recordingPhase, setRecordingPhase] = useState<'ready' | 'recording' | 'reviewing'>('ready');
  const [attempts, setAttempts] = useState<RecordingAttempt[]>([]);
  const [currentAttemptNumber, setCurrentAttemptNumber] = useState(1);
  const [selectedAttemptForReview, setSelectedAttemptForReview] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Live transcription (placeholder for now - would use Web Speech API)
  const [liveTranscript, setLiveTranscript] = useState('');

  // Video refs
  const studentVideoRef = useRef<HTMLVideoElement>(null);
  const playbackRef = useRef<HTMLVideoElement>(null);

  // Faculty video state
  const [facultyVideoPlayed, setFacultyVideoPlayed] = useState(false);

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
      // Save this attempt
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
        title: `Attempt ${currentAttemptNumber} Complete`,
        description: `Duration: ${formatTime(recordingTime)}`,
      });
    },
    onError: (err) => {
      console.error('Recording error:', err);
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

  // Simulate live transcription (would use Web Speech API in production)
  useEffect(() => {
    if (isRecording) {
      // Placeholder - in real implementation, would use:
      // const recognition = new webkitSpeechRecognition();
      // recognition.continuous = true;
      // recognition.interimResults = true;
      // recognition.onresult = (event) => setLiveTranscript(event.results[0][0].transcript);
      setLiveTranscript('Live transcription will appear here as you speak...');
    } else {
      setLiveTranscript('');
    }
  }, [isRecording]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get current time (for clock display)
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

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
      // Get upload URL
      const response = await fetch('http://localhost:3001/api/videos/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          questionId,
          fileSize: attempt.blob.size,
          mimeType: attempt.blob.type
        })
      });

      const { uploadUrl, videoUrl, videoId } = await response.json();

      // Upload video
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            setUploadProgress(Math.round((event.loaded / event.total) * 100));
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) resolve();
          else reject(new Error(`Upload failed: ${xhr.status}`));
        });

        xhr.addEventListener('error', () => reject(new Error('Network error')));

        xhr.open('PUT', uploadUrl);
        xhr.setRequestHeader('Content-Type', attempt.blob.type);
        xhr.send(attempt.blob);
      });

      // Complete upload and trigger AI
      await fetch('http://localhost:3001/api/videos/complete-upload', {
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

      // Update attempt with video URL
      setAttempts(prev => prev.map(a =>
        a.attemptNumber === attemptNumber
          ? { ...a, videoUrl }
          : a
      ));

      toast({
        title: 'Upload Complete!',
        description: 'Your video is being processed by AI. This may take 1-2 minutes.',
      });

      setIsUploading(false);
      onComplete?.(attempts);

    } catch (error) {
      console.error('Upload error:', error);
      setIsUploading(false);
      toast({
        title: 'Upload Failed',
        description: 'Please try again.',
        variant: 'destructive'
      });
    }
  };

  if (!isSupported()) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="w-4 h-4" />
        <AlertDescription>
          Video recording is not supported in your browser. Please use Chrome, Firefox, or Edge.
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
      {/* Header with controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            <Video className="w-3 h-3 mr-1" />
            Video Response
          </Badge>
          <Badge variant="secondary">
            {attempts.length} / {maxAttempts} attempts used
          </Badge>
          <Badge variant="outline">
            <Clock className="w-3 h-3 mr-1" />
            Limit: {formatTime(timeLimit)}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* Layout toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLayoutMode(prev =>
              prev === 'split' ? 'stacked' : prev === 'stacked' ? 'student-only' : 'split'
            )}
          >
            {layoutMode === 'split' && <LayoutGrid className="w-4 h-4 mr-1" />}
            {layoutMode === 'stacked' && <Layout className="w-4 h-4 mr-1" />}
            {layoutMode === 'student-only' && <Maximize2 className="w-4 h-4 mr-1" />}
            {layoutMode === 'split' ? 'Split' : layoutMode === 'stacked' ? 'Stacked' : 'Student Only'}
          </Button>

          {/* Transcription toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTranscription(!showTranscription)}
          >
            {showTranscription ? <Eye className="w-4 h-4 mr-1" /> : <EyeOff className="w-4 h-4 mr-1" />}
            Transcript
          </Button>

          {/* Current time */}
          <Badge variant="outline">
            {currentTime.toLocaleTimeString()}
          </Badge>
        </div>
      </div>

      {/* Main conversation area */}
      <div className={`grid gap-4 ${
        layoutMode === 'split' ? 'md:grid-cols-2' :
        layoutMode === 'stacked' ? 'grid-cols-1' :
        'grid-cols-1'
      }`}>
        {/* Faculty Video */}
        {facultyVideoUrl && showFacultyVideo && layoutMode !== 'student-only' && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Video className="w-4 h-4" />
                Faculty Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <ReactPlayer
                  url={facultyVideoUrl}
                  controls
                  width="100%"
                  height="100%"
                  onEnded={() => setFacultyVideoPlayed(true)}
                  config={{
                    file: {
                      attributes: {
                        controlsList: 'nodownload'
                      }
                    }
                  }}
                />
              </div>
              {!facultyVideoPlayed && (
                <Alert className="bg-blue-50 border-blue-200">
                  <AlertDescription className="text-xs">
                    Please watch the faculty prompt before recording your response.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}

        {/* Student Recording Area */}
        <Card className={layoutMode === 'student-only' ? 'md:col-span-2' : ''}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Your Response
                {isRecording && (
                  <Badge variant="destructive" className="animate-pulse">
                    ● REC
                  </Badge>
                )}
              </span>
              {isRecording && (
                <Badge variant="outline" className="font-mono">
                  {formatTime(recordingTime)} / {formatTime(timeLimit)}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Ready State */}
            {recordingPhase === 'ready' && !isRecording && (
              <div className="space-y-4">
                <div className="bg-gray-100 rounded-lg p-8 text-center aspect-video flex flex-col items-center justify-center">
                  <Video className="w-16 h-16 text-gray-400 mb-3" />
                  <p className="text-sm text-gray-600 mb-2">
                    {attempts.length === 0
                      ? 'Ready to record your response'
                      : `Record attempt ${currentAttemptNumber} of ${maxAttempts}`
                    }
                  </p>
                  <p className="text-xs text-gray-500">
                    Click the button below to start recording
                  </p>
                </div>

                <Button
                  onClick={handleStartRecording}
                  disabled={!canRecord || (facultyVideoUrl && !facultyVideoPlayed)}
                  className="w-full h-12 bg-red-600 hover:bg-red-700 text-white"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  {attempts.length === 0 ? 'Start Recording' : `Record Attempt ${currentAttemptNumber}`}
                </Button>

                {facultyVideoUrl && !facultyVideoPlayed && (
                  <Alert className="bg-amber-50 border-amber-200">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <AlertDescription className="text-sm">
                      Please watch the faculty prompt video first.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}

            {/* Recording State */}
            {recordingPhase === 'recording' && isRecording && stream && (
              <div className="space-y-4">
                {/* Live video preview */}
                <div className="relative bg-black rounded-lg overflow-hidden">
                  <video
                    ref={studentVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full aspect-video object-cover"
                  />

                  {/* Recording overlay */}
                  <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent">
                    <div className="flex items-center justify-between">
                      <Badge variant="destructive" className="animate-pulse">
                        ● RECORDING
                      </Badge>
                      <Badge variant="secondary" className="font-mono text-lg">
                        {formatTime(recordingTime)}
                      </Badge>
                    </div>
                  </div>

                  {/* Time remaining bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/30">
                    <div
                      className="h-full bg-red-600 transition-all duration-1000"
                      style={{ width: `${(recordingTime / timeLimit) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Recording info */}
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                    <span className="font-medium">Recording in progress...</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {Math.round((recordingTime / timeLimit) * 100)}% complete
                  </div>
                </div>

                {/* Stop button */}
                <Button
                  onClick={stopRecording}
                  className="w-full h-12 bg-gray-800 hover:bg-gray-900"
                >
                  <StopCircle className="w-5 h-5 mr-2" />
                  Stop Recording
                </Button>
              </div>
            )}

            {/* Reviewing State */}
            {recordingPhase === 'reviewing' && selectedAttempt && (
              <div className="space-y-4">
                {/* Playback */}
                <div className="relative bg-black rounded-lg overflow-hidden">
                  <video
                    ref={playbackRef}
                    controls
                    playsInline
                    className="w-full aspect-video"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-black/70 text-white">
                      Attempt {selectedAttempt.attemptNumber}
                    </Badge>
                  </div>
                </div>

                {/* Recording info */}
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-600">Duration</div>
                    <div className="font-bold">{formatTime(selectedAttempt.duration)}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-600">Size</div>
                    <div className="font-bold">{(selectedAttempt.blob.size / 1024 / 1024).toFixed(2)} MB</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-gray-600">Time</div>
                    <div className="font-bold">
                      {selectedAttempt.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>

                {/* All attempts tabs */}
                {attempts.length > 1 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">All Attempts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2 flex-wrap">
                        {attempts.map((attempt) => (
                          <Button
                            key={attempt.attemptNumber}
                            variant={selectedAttemptForReview === attempt.attemptNumber ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedAttemptForReview(attempt.attemptNumber)}
                          >
                            Attempt {attempt.attemptNumber}
                            <span className="ml-2 text-xs">({formatTime(attempt.duration)})</span>
                          </Button>
                        ))}
                      </div>

                      <Alert className="mt-3 bg-blue-50 border-blue-200">
                        <AlertDescription className="text-xs">
                          <strong>Evaluation Mode: {evaluationMode}</strong>
                          {evaluationMode === 'best' && ' - AI will score your best attempt'}
                          {evaluationMode === 'latest' && ' - AI will score your most recent attempt'}
                          {evaluationMode === 'average' && ' - AI will average all attempts'}
                          {evaluationMode === 'all' && ' - AI will evaluate all attempts separately'}
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>
                )}

                {/* Actions */}
                <div className="flex gap-3">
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
                      Record Another Attempt
                    </Button>
                  )}
                  <Button
                    onClick={() => handleUploadAttempt(selectedAttempt.attemptNumber)}
                    disabled={isUploading || !!selectedAttempt.videoUrl}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    {isUploading ? (
                      <>Uploading... {uploadProgress}%</>
                    ) : selectedAttempt.videoUrl ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Uploaded
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Submit This Attempt
                      </>
                    )}
                  </Button>
                </div>

                {isUploading && (
                  <Progress value={uploadProgress} className="w-full" />
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Live Transcription Panel */}
      {showTranscription && isRecording && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Live Transcription
              <Badge variant="outline" className="text-xs">Beta</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded p-3 min-h-[100px] max-h-[200px] overflow-y-auto">
              {liveTranscript || (
                <p className="text-gray-400 text-sm italic">
                  Speak into your microphone to see live transcription...
                </p>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              This is a live preview. Final transcription will be more accurate.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Question context */}
      <Alert className="bg-purple-50 border-purple-200">
        <AlertDescription className="text-sm">
          <strong>Question:</strong> {questionText}
        </AlertDescription>
      </Alert>

      {/* Error display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
