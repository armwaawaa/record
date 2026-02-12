import { useState, useEffect } from 'react';
import { useVoiceRecorder } from './hooks/useVoiceRecorder';
import { ReadyState } from './components/ReadyState';
import { ActiveState } from './components/ActiveState';
import { TranscriptionState } from './components/TranscriptionState';
import './App.css';

function App() {
  const { isRecording, transcript, recordingTime, startRecording, stopRecording } = useVoiceRecorder();
  const [viewState, setViewState] = useState<'ready' | 'recording' | 'review'>('ready');

  // Sync viewState with isRecording for the recording phase
  useEffect(() => {
    if (isRecording) {
      setViewState('recording');
    } else if (viewState === 'recording') {
      // If we were recording and now we are not, it means we stopped.
      // Move to review.
      setViewState('review');
    }
  }, [isRecording, viewState]);

  const handleStart = () => {
    startRecording();
    // viewState will update via useEffect when isRecording becomes true
  };

  const handleStop = () => {
    stopRecording();
    // viewState will update via useEffect when isRecording becomes false
  };

  const handleNew = () => {
    setViewState('ready');
  };

  return (
    <>
      {viewState === 'ready' && <ReadyState onStartRecording={handleStart} />}
      {viewState === 'recording' && (
        <ActiveState
          recordingTime={recordingTime}
          transcript={transcript}
          onStopRecording={handleStop}
        />
      )}
      {viewState === 'review' && (
        <TranscriptionState
          transcript={transcript}
          onNewRecording={handleNew}
        />
      )}
    </>
  );
}

export default App;
