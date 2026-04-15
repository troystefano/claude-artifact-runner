import { useState, useRef, useCallback, useEffect } from 'react';

interface UseVideoRecorderOptions {
  onDataAvailable?: (blob: Blob) => void;
  onError?: (error: Error) => void;
  timeLimit?: number; // seconds
  mimeType?: string;
  autoSaveInterval?: number; // seconds (for chunked recording)
}

interface VideoRecorderState {
  isRecording: boolean;
  isPaused: boolean;
  recordingTime: number;
  stream: MediaStream | null;
  recordedBlob: Blob | null;
  error: string | null;
}

export function useVideoRecorder({
  onDataAvailable,
  onError,
  timeLimit,
  mimeType = 'video/webm;codecs=vp9,opus',
  autoSaveInterval = 10 // 10 seconds for recovery chunks
}: UseVideoRecorderOptions = {}) {
  const [state, setState] = useState<VideoRecorderState>({
    isRecording: false,
    isPaused: false,
    recordingTime: 0,
    stream: null,
    recordedBlob: null,
    error: null
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const autoSaveTimerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Timer useEffect - manages recording time
  useEffect(() => {
    if (state.isRecording) {
      console.log('[TIMER EFFECT] Recording started, setting up timer');
      startTimeRef.current = Date.now();

      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - (startTimeRef.current || Date.now())) / 1000);
        console.log('[TIMER EFFECT] Tick:', elapsed, 'seconds');

        setState(prev => ({ ...prev, recordingTime: elapsed }));

        // Auto-stop at time limit
        if (timeLimit && elapsed >= timeLimit) {
          console.log('[TIMER EFFECT] Time limit reached');
          if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
          }
        }
      }, 1000);

      console.log('[TIMER EFFECT] Timer interval created:', timerRef.current);
    } else {
      // Clean up timer when recording stops
      if (timerRef.current) {
        console.log('[TIMER EFFECT] Clearing timer:', timerRef.current);
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      startTimeRef.current = null;
    }

    return () => {
      if (timerRef.current) {
        console.log('[TIMER EFFECT] Cleanup: clearing timer');
        window.clearInterval(timerRef.current);
      }
    };
  }, [state.isRecording, timeLimit]);

  // Check browser support
  const isSupported = useCallback(() => {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }, []);

  // Get supported mime types
  const getSupportedMimeType = useCallback(() => {
    const types = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4'
    ];

    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }

    return types[0]; // Fallback
  }, []);

  // Start recording
  const startRecording = useCallback(async () => {
    if (!isSupported()) {
      const error = new Error('Video recording is not supported in this browser');
      setState(prev => ({ ...prev, error: error.message }));
      onError?.(error);
      return;
    }

    try {
      // Request camera and microphone permissions
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });

      setState(prev => ({ ...prev, stream: mediaStream, error: null }));

      // Determine best mime type
      const supportedMimeType = getSupportedMimeType();

      // Create MediaRecorder
      const mediaRecorder = new MediaRecorder(mediaStream, {
        mimeType: supportedMimeType,
        videoBitsPerSecond: 2500000 // 2.5 Mbps for good quality
      });

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      // Handle data available (chunked recording for recovery)
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);

          // Save chunk to IndexedDB for recovery (optional)
          // This allows recovery if browser crashes
        }
      };

      // Handle recording stop
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: supportedMimeType });
        setState(prev => ({ ...prev, recordedBlob: blob, isRecording: false }));
        onDataAvailable?.(blob);

        // Clean up stream
        mediaStream.getTracks().forEach(track => track.stop());
        setState(prev => ({ ...prev, stream: null }));
      };

      // Handle errors
      mediaRecorder.onerror = (event: any) => {
        const error = new Error(`Recording error: ${event.error}`);
        setState(prev => ({ ...prev, error: error.message, isRecording: false }));
        onError?.(error);
      };

      // Start recording with chunking (request data every autoSaveInterval seconds)
      mediaRecorder.start(autoSaveInterval * 1000);
      setState(prev => ({ ...prev, isRecording: true, recordingTime: 0 }));
      console.log('[TIMER HOOK] Set isRecording to true, useEffect will handle timer');

    } catch (error: any) {
      const errorMessage = error.name === 'NotAllowedError'
        ? 'Camera/microphone access denied. Please grant permissions.'
        : error.name === 'NotFoundError'
          ? 'No camera or microphone found.'
          : `Failed to start recording: ${error.message}`;

      setState(prev => ({ ...prev, error: errorMessage }));
      onError?.(error);
    }
  }, [isSupported, getSupportedMimeType, onDataAvailable, onError, timeLimit, autoSaveInterval]);

  // Stop recording
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && state.isRecording) {
      mediaRecorderRef.current.stop();

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
    }
  }, [state.isRecording]);

  // Pause recording (not recommended for assessments, but available)
  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && state.isRecording && !state.isPaused) {
      mediaRecorderRef.current.pause();
      setState(prev => ({ ...prev, isPaused: true }));

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, [state.isRecording, state.isPaused]);

  // Resume recording
  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && state.isPaused) {
      mediaRecorderRef.current.resume();
      setState(prev => ({ ...prev, isPaused: false }));

      // Resume timer
      timerRef.current = setInterval(() => {
        setState(prev => {
          const newTime = prev.recordingTime + 1;
          if (timeLimit && newTime >= timeLimit) {
            stopRecording();
          }
          return { ...prev, recordingTime: newTime };
        });
      }, 1000);
    }
  }, [state.isPaused, stopRecording, timeLimit]);

  // Reset state
  const reset = useCallback(() => {
    if (state.stream) {
      state.stream.getTracks().forEach(track => track.stop());
    }
    setState({
      isRecording: false,
      isPaused: false,
      recordingTime: 0,
      stream: null,
      recordedBlob: null,
      error: null
    });
    chunksRef.current = [];
  }, [state.stream]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (state.stream) {
        state.stream.getTracks().forEach(track => track.stop());
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
      }
    };
  }, [state.stream]);

  return {
    ...state,
    isSupported,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    reset
  };
}
