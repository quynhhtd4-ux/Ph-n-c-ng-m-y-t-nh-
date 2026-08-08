import React from 'react';
import { ScreenType, UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import { Volume2, VolumeX, Mic, MicOff, Home, Map, BookOpen, Award, UserCheck, Settings } from 'lucide-react';

interface Props {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  progress: UserProgress;
  onToggleSound: () => void;
  onToggleVoice: () => void;
}

export const Navbar: React.FC<Props> = ({
  currentScreen,
  onNavigate,
  progress,
  onToggleSound,
  onToggleVoice
}) => {
  const handleNav = (screen: ScreenType) => {
    soundFx.playClick();
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b-4 border-blue-200 px-3 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Brand Logo & Navigation */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-[0_4px_0_0_rgba(30,58,138,1)] group-hover:scale-105 transition-transform">
              🤖
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-2xl font-black text-blue-600 uppercase tracking-tight leading-none">
                Thành Phố Máy Tính
              </h1>
              <p className="text-xs font-bold text-slate-500 mt-0.5">
                Xin chào, <span className="text-orange-500">Nhà thám hiểm nhí!</span>
              </p>
            </div>
          </button>

          {currentScreen !== 'home' && currentScreen !== 'map' && (
            <button
              onClick={() => handleNav('map')}
              className="flex items-center gap-1.5 bg-white border-4 border-blue-400 text-blue-600 hover:bg-blue-50 font-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-sm text-xs sm:text-sm uppercase tracking-wider transition-transform active:scale-95"
            >
              <Map className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Bản Đồ</span>
            </button>
          )}
        </div>

        {/* Center: Score & Level Badges */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="bg-white px-3 py-1 sm:px-5 sm:py-2 rounded-full border-3 sm:border-4 border-yellow-400 flex items-center gap-1.5 sm:gap-2 shadow-sm">
            <span className="text-base sm:text-xl">⭐</span>
            <span className="font-black text-sm sm:text-xl text-yellow-600">{progress.score}</span>
          </div>

          <div className="bg-white px-3 py-1 sm:px-5 sm:py-2 rounded-full border-3 sm:border-4 border-orange-400 flex items-center gap-1.5 sm:gap-2 shadow-sm">
            <span className="text-base sm:text-xl">🏆</span>
            <span className="font-black text-sm sm:text-xl text-orange-600">
              0{progress.completedGames.length}/05
            </span>
          </div>
        </div>

        {/* Right: Controls & Quick Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Audio FX Toggle */}
          <button
            onClick={() => {
              soundFx.playClick();
              onToggleSound();
            }}
            title={progress.settings.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className={`w-9 h-9 sm:w-11 sm:h-11 rounded-2xl border-2 sm:border-3 flex items-center justify-center transition-all shadow-sm ${
              progress.settings.soundEnabled
                ? 'bg-emerald-500 border-emerald-600 text-white'
                : 'bg-slate-200 border-slate-300 text-slate-500'
            }`}
          >
            {progress.settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* Voice Narration Toggle */}
          <button
            onClick={() => {
              soundFx.playClick();
              onToggleVoice();
            }}
            title={progress.settings.voiceNarrationEnabled ? 'Tắt giọng đọc' : 'Bật giọng đọc'}
            className={`w-9 h-9 sm:w-11 sm:h-11 rounded-2xl border-2 sm:border-3 flex items-center justify-center transition-all shadow-sm ${
              progress.settings.voiceNarrationEnabled
                ? 'bg-purple-500 border-purple-600 text-white'
                : 'bg-slate-200 border-slate-300 text-slate-500'
            }`}
          >
            {progress.settings.voiceNarrationEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          {/* Nav Icons */}
          <button
            onClick={() => handleNav('library')}
            title="Thư viện học"
            className="w-9 h-9 sm:w-11 sm:h-11 bg-white border-2 sm:border-3 border-blue-300 hover:bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm transition-transform active:scale-95"
          >
            <BookOpen className="w-5 h-5" />
          </button>

          <button
            onClick={() => handleNav('teacher')}
            title="Dành cho Giáo viên"
            className="w-9 h-9 sm:w-11 sm:h-11 bg-white border-2 sm:border-3 border-pink-300 hover:bg-pink-50 text-pink-600 rounded-2xl hidden md:flex items-center justify-center shadow-sm transition-transform active:scale-95"
          >
            <UserCheck className="w-5 h-5" />
          </button>

          <button
            onClick={() => handleNav('settings')}
            title="Cài đặt"
            className="w-9 h-9 sm:w-11 sm:h-11 bg-white border-2 sm:border-3 border-slate-300 hover:bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center shadow-sm transition-transform active:scale-95"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
