import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Video,
  Camera,
  StopCircle,
  PlayCircle,
  RotateCcw,
  Upload,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useVideoRecorder } from '@/hooks/useVideoRecorder';

interface VideoRecorderProps {
  questionId: string;
  submissionId: string;
  timeLimit?: number; // seconds
  onRecordingComplete?: (blob: Blob) => void;
  onUploadComplete?: (videoUrl: string) => void;
}

export function VideoRecorder({
  questionId,
  submissionId,
  timeLimit = 180, // 3 minutes default
  onRecordingComplete,
  onUploadComplete
}: VideoRecorderProps) {
  const [recordingState, setRecordingState] = useState<'idle' | 'recording' | 'reviewing' | 'uploading'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);
  const videoPreviewRef = useRef<HTMLVideoElement>(null);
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
      setRecordingState('reviewing');
      onRecordingComplete?.(blob);
    },
    onError: (err) => {
      console.error('Recording error:', err);
    }
  });

  // Show video preview when stream is available
  useEffect(() => {
    if (stream && videoPreviewRef.current) {
      videoPreviewRef.current.srcObject = stream;
    }
  }, [stream]);

  // Show playback when recording is complete
  useEffect(() => {
    if (recordedBlob && playbackRef.current) {
      const url = URL.createObjectURL(recordedBlob);
      playbackRef.current.src = url;
      return () => URL.revokeObjectURL(url);
    }
  }, [recordedBlob]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle video upload
  const handleUpload = async () => {
    if (!recordedBlob) return;

    setRecordingState('uploading');
    setUploadProgress(0);

    try {
      // Get signed upload URL from backend
      const response = await fetch('http://localhost:3001/api/videos/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          questionId,
          fileSize: recordedBlob.size,
          mimeType: recordedBlob.type
        })
      });

      const { uploadUrl, videoUrl, videoId } = await response.json();

      // Upload video with progress tracking
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = Math.round((event.loaded / event.total) * 100);
            setUploadProgress(progress);
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve();
          } else {
            reject(new Error(`Upload failed: ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => reject(new Error('Network error')));

        xhr.open('PUT', uploadUrl);
        xhr.setRequestHeader('Content-Type', recordedBlob.type);
        xhr.send(recordedBlob);
      });

      // Complete upload and trigger AI processing
      const completeResponse = await fetch('http://localhost:3001/api/videos/complete-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          questionId,
          videoId,
          videoPath: videoUrl,
          triggerAI: true // Enable AI processing
        })
      });

      const completeData = await completeResponse.json();
      console.log('Upload complete:', completeData);

      onUploadComplete?.(videoUrl);
    } catch (error: any) {
      console.error('Upload error:', error);
      setRecordingState('reviewing');
      alert('Upload failed. Please try again.');
    }
  };

  // Handle retake
  const handleRetake = () => {
    reset();
    setRecordingState('idle');
    setUploadProgress(0);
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

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="w-4 h-4" />
        <AlertDescription>
          {error}
          <Button
            variant="outline"
            size="sm"
            onClick={handleRetake}
            className="ml-4"
          >
            Try Again
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Recording State: Idle - Ready to record */}
      {recordingState === 'idle' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Camera className="w-5 h-5" />
              Ready to Record
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-100 rounded-lg p-6 text-center">
              <Video className="w-16 h-16 mx-auto text-gray-400 mb-3" />
              <p className="text-sm text-gray-600">
                Click "Start Recording" to begin your video response
              </p>
              {timeLimit && (
                <p className="text-xs text-gray-500 mt-2">
                  Time limit: {formatTime(timeLimit)}
                </p>
              )}
            </div>
            <Button
              onClick={startRecording}
              className="w-full h-12 bg-red-600 hover:bg-red-700 text-white"
            >
              <Camera className="w-5 h-5 mr-2" />
              Start Recording
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Recording State: Recording */}
      {recordingState === 'idle' && isRecording && stream && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
                Recording
              </div>
              <Badge variant="destructive" className="ml-auto">
                {formatTime(recordingTime)} / {formatTime(timeLimit || 180)}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Video Preview */}
            <div className="relative bg-black rounded-lg overflow-hidden">
              <video
                ref={videoPreviewRef}
                autoPlay
                muted
                playsInline
                className="w-full aspect-video"
              />
              {/* Recording indicator */}
              <div className="absolute top-4 right-4">
                <Badge variant="destructive" className="animate-pulse">
                  ● REC
                </Badge>
              </div>
            </div>

            {/* Progress bar */}
            {timeLimit && (
              <div>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Time elapsed</span>
                  <span>{Math.round((recordingTime / timeLimit) * 100)}%</span>
                </div>
                <Progress value={(recordingTime / timeLimit) * 100} className="h-2" />
              </div>
            )}

            <Button
              onClick={stopRecording}
              className="w-full h-12 bg-gray-800 hover:bg-gray-900"
            >
              <StopCircle className="w-5 h-5 mr-2" />
              Stop Recording
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Recording State: Reviewing */}
      {recordingState === 'reviewing' && recordedBlob && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Review Your Recording
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Playback */}
            <div className="relative bg-black rounded-lg overflow-hidden">
              <video
                ref={playbackRef}
                controls
                playsInline
                className="w-full aspect-video"
              />
            </div>

            {/* Recording info */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Duration: {formatTime(recordingTime)}</span>
              <span>Size: {(recordedBlob.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleRetake}
                variant="outline"
                className="flex-1"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake
              </Button>
              <Button
                onClick={handleUpload}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Submit Response
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recording State: Uploading */}
      {recordingState === 'uploading' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Upload className="w-5 h-5 animate-pulse" />
              Uploading Video...
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={uploadProgress} className="w-full" />
            <div className="text-center text-sm text-gray-600">
              {uploadProgress}% complete
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
