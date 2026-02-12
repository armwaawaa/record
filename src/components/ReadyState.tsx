import React from 'react';

interface ReadyStateProps {
  onStartRecording: () => void;
}

export const ReadyState: React.FC<ReadyStateProps> = ({ onStartRecording }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center relative font-display text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 h-20 flex items-center justify-between px-8 md:px-16 z-50 backdrop-blur-md bg-background-light/70 dark:bg-background-dark/70">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons-round text-white text-xl">mic</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-white">Voice Record</span>
        </div>
        <div className="flex items-center gap-6">
          <a className="text-sm font-medium text-slate-500 hover:text-primary transition-colors" href="#">Library</a>
          <button className="bg-slate-200/50 dark:bg-white/10 p-2 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/20 transition-all">
            <span className="material-icons-round text-lg">settings</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 w-full">
        <div className="max-w-4xl w-full text-center space-y-12">
          {/* Hero Header */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ready to capture.
            </h1>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
              High-quality transcription in Korean and English. Start recording your thoughts with a single click.
            </p>
          </div>

          {/* Central Interaction Hub */}
          <div className="flex flex-col items-center gap-10">
            {/* Language Toggle */}
            <div className="bg-slate-200/60 dark:bg-white/5 p-1 rounded-full flex items-center gap-1 w-64 soft-shadow">
              <button className="flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all bg-white dark:bg-primary text-primary dark:text-white shadow-sm">
                English
              </button>
              <button className="flex-1 py-2.5 px-4 rounded-full text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all">
                한국어
              </button>
            </div>

            {/* Record Button Section */}
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <button
                onClick={onStartRecording}
                className="relative w-32 h-32 md:w-40 md:h-40 bg-primary text-white rounded-full flex items-center justify-center record-button-glow hover:scale-105 transition-transform active:scale-95 cursor-pointer"
              >
                <span className="material-icons-round text-5xl md:text-6xl">mic</span>
              </button>
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-sm font-medium text-slate-400 uppercase tracking-widest">Tap to Record</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer / Badge Section */}
        <div className="fixed bottom-12 left-0 right-0 px-12 flex flex-col md:flex-row items-center justify-between gap-6 pointer-events-none">
          <div className="flex items-center gap-3 bg-white/80 dark:bg-white/5 backdrop-blur px-5 py-3 rounded-full soft-shadow pointer-events-auto">
            <span className="material-icons-round text-primary text-sm">verified_user</span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">On-device processing</span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-background-light dark:border-background-dark bg-slate-300 overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRyLsVu-_877SAmCBGZHa9CW9iXsY3DRN7PAvJxqXq3HZYevCtKw7gARMQHwUEF3RewyCYAOudRC5-XfZrn6-x2f8yu0NUFOSzcbXPPRSwMM7xxzu8V8TOv5H_p9CF1phd4O_9x8rZJjMm2rQOYxqJk76iFpWd8kjwOWDKA4uO0FSLdbMbDULvQVTiJpATO9Ri5vAC5BXlG-gxEfTR_6gKogXfHRDEgzyBrYuW71Pqr2VXFkwRwJHrMDWVlOZw05qCmAlR22nk00cl" alt="User 1" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-background-light dark:border-background-dark bg-slate-300 overflow-hidden">
                 <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSKd_khyVvLxQ5v-TvU04D8djGPj_MsztwBw9vaONmD4IGtbFyEbHLaat8xaEjzbeuXF2EyXkG-gWU0hZ6UltG7mp0GIdWYSUsJYq0zZuWhXS7JI2Une7LKBUotf4fMgebZy_xApSbLzP-uHxn6FrRzBrjeyARvvCSLMU1a_5pPKglMhTHdYCE7C-UoOVeUAkVaLiLUrUV6gPEgkc8thdOtmmBhq1HpjuGvynoVZLVm9SjtLxw4YBxGgEhyp_MaaSBH8s4x7rUF4ex" alt="User 2" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-background-light dark:border-background-dark bg-slate-200 flex items-center justify-center">
                <span className="text-[10px] font-bold text-slate-500">+12</span>
              </div>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Join 12k+ users</span>
          </div>
        </div>
      </main>

      {/* Side Decoration Elements */}
      <div className="fixed top-1/2 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed top-1/3 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
    </div>
  );
};
