import React from 'react';

interface ActiveStateProps {
  recordingTime: number;
  transcript: string;
  onStopRecording: () => void;
}

export const ActiveState: React.FC<ActiveStateProps> = ({ recordingTime, transcript, onStopRecording }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col items-center relative overflow-hidden transition-colors duration-300">
      {/* Header */}
      <header className="w-full px-8 py-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons text-xl">graphic_eq</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">EchoFlow</span>
        </div>
        <nav className="flex items-center gap-8">
          <a className="text-sm font-medium text-slate-500 hover:text-primary transition-colors" href="#">Library</a>
          <a className="text-sm font-medium text-slate-500 hover:text-primary transition-colors" href="#">Integrations</a>
          <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2"></div>
          <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-1 pl-4 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">Premium</span>
            <img alt="User Profile" className="w-8 h-8 rounded-full border border-slate-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBClkpIHB7utHSv_VGEHb8FvnKYZMktPD1m3qUkF6wsgu6vOlSUxX48SHHcByZlQfoVwiV6kk7bHvGeDND_aED5gVIuxnLlmV05VMYfrpmoh0NyWfCuaeG0lYYThi4YfpVSYxws1gar4UweOLypBf8PeUnEzEiMiibKMKx1pRYVj10XTcD8Eqp9t9Bqrw18P6QraiYB42zYHay1VzsBsRC3Yf0ytDS9zr50sk1JbGQ7k5g-QLMempX_bXWR7YMnDhN2d0x0PrH5pZmU"/>
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 relative z-10 w-full">
        {/* Status Indicator */}
        <div className="mb-8 flex items-center gap-3 px-4 py-2 bg-white dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Live Recording</span>
        </div>

        {/* Timer Display */}
        <div className="text-8xl md:text-9xl font-bold tracking-tighter text-slate-900 dark:text-white mb-12 tabular-nums">
          {formatTime(recordingTime)}<span className="text-primary animate-pulse">.</span>
        </div>

        {/* Waveform Visualization Container */}
        <div className="w-full max-w-4xl h-48 flex items-center justify-center gap-1.5 mb-16 px-8">
          {/* Simulated Waveform Bars */}
           <div className="waveform-bar w-1.5 h-12 bg-primary/20 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-20 bg-primary/30 rounded-full animate-[pulse_1.2s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-28 bg-primary/40 rounded-full animate-[pulse_1.8s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-32 bg-primary/60 rounded-full animate-[pulse_1.1s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-40 bg-primary rounded-full animate-[pulse_1.6s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-24 bg-primary rounded-full animate-[pulse_1.3s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-36 bg-primary rounded-full animate-[pulse_1.7s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-48 bg-primary rounded-full shadow-[0_0_20px_rgba(43,108,238,0.3)] animate-[pulse_2s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-40 bg-primary rounded-full animate-[pulse_1.4s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-28 bg-primary rounded-full animate-[pulse_1.9s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-44 bg-primary rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-32 bg-primary/80 rounded-full animate-[pulse_1.2s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-16 bg-primary/60 rounded-full animate-[pulse_1.6s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-36 bg-primary/40 rounded-full animate-[pulse_1.3s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-20 bg-primary/20 rounded-full animate-[pulse_1.7s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-12 bg-primary/10 rounded-full animate-[pulse_1.4s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-24 bg-primary/30 rounded-full animate-[pulse_1.8s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-32 bg-primary/50 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-40 bg-primary rounded-full animate-[pulse_1.9s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-16 bg-primary/40 rounded-full animate-[pulse_1.3s_ease-in-out_infinite]"></div>
            <div className="waveform-bar w-1.5 h-28 bg-primary/60 rounded-full animate-[pulse_1.6s_ease-in-out_infinite]"></div>
        </div>

        {/* Transcription Preview (Faded) */}
        <div className="max-w-2xl text-center mb-12 opacity-60 min-h-[3rem]">
          <p className="text-xl font-medium text-slate-600 dark:text-slate-400 italic">
            {transcript || "Listening..."}
          </p>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="w-full pb-12 flex flex-col items-center gap-8 z-10">
        {/* Action Buttons */}
        <div className="flex items-center gap-10">
          {/* Pause Button */}
          <button className="w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm">
            <span className="material-icons text-2xl">pause</span>
          </button>

          {/* Stop Button (Primary) */}
          <button
            onClick={onStopRecording}
            className="w-24 h-24 flex items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all pulse-soft cursor-pointer"
          >
            <div className="w-8 h-8 bg-white rounded-sm"></div>
          </button>

          {/* Mark Button */}
          <button className="w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm">
            <span className="material-icons text-2xl">bookmark_border</span>
          </button>
        </div>

        {/* Bottom Metadata & Settings */}
        <div className="flex items-center gap-6">
          {/* Language Selector (Dimmed) */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 rounded-full opacity-60">
            <span className="material-icons text-sm">language</span>
            <span className="text-xs font-semibold uppercase tracking-wider">English (US)</span>
          </div>
          {/* Quality Label */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 rounded-full opacity-60">
            <span className="material-icons text-sm">high_quality</span>
            <span className="text-xs font-semibold uppercase tracking-wider">48kHz WAV</span>
          </div>
          {/* Cloud Sync Status */}
          <div className="flex items-center gap-2 px-4 py-2 text-primary/70">
            <span className="material-icons text-sm">cloud_upload</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Syncing...</span>
          </div>
        </div>
      </footer>

      {/* Decorative Gradient Overlays */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
};
