import React from 'react';

interface TranscriptionStateProps {
  transcript: string;
  onNewRecording: () => void;
}

export const TranscriptionState: React.FC<TranscriptionStateProps> = ({ transcript, onNewRecording }) => {
  // Use current date for the header
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      {/* Navigation Header */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
            <span className="material-icons-round">mic</span>
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">Voice Record</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Transcription Tool</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-round text-slate-600 dark:text-slate-300">history</span>
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-round text-slate-600 dark:text-slate-300">settings</span>
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pb-20">
        {/* Status Hero */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-widest">Transcription Complete</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-3">New Recording</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">{timeStr} • {dateStr}</p>
        </header>

        {/* Main Transcription Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl lg:rounded-lg soft-shadow overflow-hidden border border-slate-100 dark:border-slate-800">
          {/* Audio Visualization Preview */}
          <div className="px-10 pt-10 pb-6 border-b border-slate-50 dark:border-slate-800">
            <div className="flex items-end justify-center gap-[3px] h-12">
              {/* Fake Waveform */}
              <div className="w-1.5 h-4 bg-primary/20 rounded-full"></div>
              <div className="w-1.5 h-6 bg-primary/30 rounded-full"></div>
              <div className="w-1.5 h-10 bg-primary/40 rounded-full"></div>
              <div className="w-1.5 h-5 bg-primary/50 rounded-full"></div>
              <div className="w-1.5 h-12 bg-primary rounded-full"></div>
              <div className="w-1.5 h-8 bg-primary/60 rounded-full"></div>
              <div className="w-1.5 h-4 bg-primary/40 rounded-full"></div>
              <div className="w-1.5 h-10 bg-primary/30 rounded-full"></div>
              <div className="w-1.5 h-6 bg-primary/50 rounded-full"></div>
              <div className="w-1.5 h-9 bg-primary/70 rounded-full"></div>
              <div className="w-1.5 h-12 bg-primary rounded-full"></div>
              <div className="w-1.5 h-7 bg-primary/50 rounded-full"></div>
              <div className="w-1.5 h-5 bg-primary/30 rounded-full"></div>
              <div className="w-1.5 h-11 bg-primary/60 rounded-full"></div>
              <div className="w-1.5 h-8 bg-primary/40 rounded-full"></div>
              <div className="w-1.5 h-6 bg-primary/20 rounded-full"></div>
              <div className="w-1.5 h-10 bg-primary/30 rounded-full"></div>
              <div className="w-1.5 h-4 bg-primary/10 rounded-full"></div>
            </div>
          </div>

          {/* Language & Header Controls */}
          <div className="px-10 pt-8 flex items-center justify-between">
            <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
              <button className="px-4 py-1.5 rounded-full text-sm font-medium transition-all bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white">English (US)</button>
              <button className="px-4 py-1.5 rounded-full text-sm font-medium transition-all text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">Korean</button>
            </div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">Confidence: 99.2%</div>
          </div>

          {/* Transcription Content */}
          <div className="px-10 py-10">
            <article className="prose prose-slate dark:prose-invert max-w-none">
              <div className="mb-8 flex gap-6">
                <span className="text-primary font-mono text-sm shrink-0 mt-1">00:00</span>
                <p className="text-xl leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
                    {transcript || "No transcription text available."}
                </p>
              </div>
            </article>
          </div>

          {/* Action Footer */}
          <div className="px-10 py-8 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 transition-all active:scale-95">
                <span className="material-icons-round text-[20px]">content_copy</span>
                Copy Text
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 transition-all active:scale-95">
                <span className="material-icons-round text-[20px]">ios_share</span>
                Share
              </button>
            </div>
            <button
              onClick={onNewRecording}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-semibold hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-primary/20 cursor-pointer"
            >
              <span className="material-icons-round text-[20px]">add</span>
              New Recording
            </button>
          </div>
        </div>

        {/* Secondary Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-primary/5 dark:bg-primary/10 rounded-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons-round">description</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Summary</p>
              <p className="text-sm font-medium">Auto-generated summary available</p>
            </div>
          </div>
          <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
              <span className="material-icons-round">language</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Language</p>
              <p className="text-sm font-medium">Bilingual Detected</p>
            </div>
          </div>
          <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
              <span className="material-icons-round">cloud_done</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Storage</p>
              <p className="text-sm font-medium">Synced to Cloud</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-10 opacity-30 text-xs tracking-widest uppercase font-medium">
        © 2024 Voice Record AI Inc.
      </footer>
    </div>
  );
};
