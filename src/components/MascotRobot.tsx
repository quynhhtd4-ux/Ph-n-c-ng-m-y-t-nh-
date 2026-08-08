import React from 'react';
import { speakVietnameseText, soundFx } from '../utils/audio';
import { Volume2 } from 'lucide-react';

interface Props {
  message: string;
  mood?: 'happy' | 'thinking' | 'excited' | 'cheering';
  voiceEnabled?: boolean;
}

export const MascotRobot: React.FC<Props> = ({ message, mood = 'happy', voiceEnabled = true }) => {
  const handleReadAloud = () => {
    soundFx.playClick();
    speakVietnameseText(message, true);
  };

  const getRobotEye = () => {
    switch (mood) {
      case 'excited':
      case 'cheering':
        return '⭐ ⭐';
      case 'thinking':
        return '👀';
      case 'happy':
      default:
        return '◕ ◕';
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-[32px] sm:rounded-[40px] border-4 border-blue-100 shadow-xl relative my-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
      {/* Decorative Exclamation Badge */}
      <div className="absolute -top-3 -left-3 bg-orange-500 text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-black text-lg sm:text-xl border-4 border-white shadow-md z-10">
        !
      </div>

      {/* Robot Graphic */}
      <div className="relative flex-shrink-0 cursor-pointer group" onClick={handleReadAloud}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-500 rounded-2xl flex flex-col items-center justify-center text-3xl shadow-[0_6px_0_0_rgba(30,58,138,1)] text-white group-hover:scale-105 transition-transform">
          🤖
        </div>
      </div>

      {/* Robot Speech Bubble */}
      <div className="flex-1 w-full text-center sm:text-left">
        <p className="text-base sm:text-lg font-bold text-[#1E293B] leading-snug mb-3">
          "{message}"
        </p>

        <div className="flex items-center gap-3 bg-blue-50/70 p-2 sm:p-2.5 rounded-2xl border border-blue-100">
          <button
            onClick={handleReadAloud}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-white border-2 border-blue-300 text-blue-600 rounded-full flex items-center justify-center shadow-sm hover:bg-blue-100 transition-transform active:scale-90 flex-shrink-0"
            title="Đọc phát âm"
          >
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-blue-500 rounded-full animate-pulse" />
          </div>

          <span className="text-xs font-black text-blue-600 uppercase tracking-wider">Tin Tin</span>
        </div>
      </div>
    </div>
  );
};
