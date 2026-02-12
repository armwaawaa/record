import { render, screen } from '@testing-library/react';
import App from './App';
import { vi, describe, it, expect } from 'vitest';
import React from 'react';

// Mock the hook
vi.mock('./hooks/useVoiceRecorder', () => ({
  useVoiceRecorder: () => ({
    isRecording: false,
    transcript: '',
    recordingTime: 0,
    startRecording: vi.fn(),
    stopRecording: vi.fn(),
  }),
}));

describe('App', () => {
  it('renders ReadyState initially', () => {
    render(<App />);
    expect(screen.getByText(/Ready to capture/i)).toBeInTheDocument();
  });
});
