import React from 'react';
import { ScreenType, UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import { MascotRobot } from './MascotRobot';
import { Play, BookOpen, Trophy, UserCheck, Settings, Sparkles } from 'lucide-react';

interface Props {
  onNavigate: (screen: ScreenType) => void;
  progress: UserProgress;
}

export const HomeScreen: React.FC<Props> = ({ onNavigate, progress }) => {
  const handleNav = (screen: ScreenType) => {
    soundFx.playClick();
    onNavigate(screen);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Hero Welcome Header */}
      <div className="text-center my-2">
        <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 font-black px-4 py-1.5 rounded-full text-xs sm:text-sm border-2 border-yellow-300 shadow-sm mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Môn Tin Học Lớp 3 – Trò Chơi Tương Tác</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-blue-600 uppercase tracking-tight leading-tight">
          Thành Phố Máy Tính
        </h1>

        <p className="text-base sm:text-xl font-bold text-slate-600 max-w-2xl mx-auto mt-1">
          Xin chào, <span className="text-orange-500">Nhà thám hiểm nhí!</span> Cùng khám phá những người bạn phần cứng máy tính nhé!
        </p>
      </div>

      {/* Main Grid Section: Mascot Left (4 cols), Game Cards Right (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Mascot & User Badges */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <MascotRobot
            message="“Chào mừng em đến với thành phố! Em đã sẵn sàng khám phá những người bạn phần cứng chưa?”"
            mood="excited"
            voiceEnabled={progress.settings.voiceNarrationEnabled}
          />

          {/* User Status Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-100 p-4 rounded-3xl border-4 border-green-400 text-center shadow-sm">
              <p className="text-xs font-black text-green-700 uppercase tracking-wider mb-1">Cấp Độ</p>
              <p className="text-lg sm:text-xl font-black text-green-900 truncate">{progress.level}</p>
            </div>

            <div className="bg-pink-100 p-4 rounded-3xl border-4 border-pink-400 text-center shadow-sm">
              <p className="text-xs font-black text-pink-700 uppercase tracking-wider mb-1">Huy Hiệu</p>
              <p className="text-lg sm:text-xl font-black text-pink-900">
                {progress.badges.length > 0 ? 'SIÊU NHÂN' : 'TẬP SỰ'}
              </p>
            </div>
          </div>

          {/* Quick Action Navigation Strip */}
          <div className="bg-white p-4 rounded-3xl border-4 border-blue-100 shadow-md space-y-3">
            <h3 className="font-black text-xs uppercase tracking-wider text-slate-400">Lối Tắt Khám Phá</h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNav('library')}
                className="bg-white border-3 border-yellow-400 text-yellow-700 hover:bg-yellow-50 py-2.5 px-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
              >
                <span>📚</span> Thư Viện
              </button>

              <button
                onClick={() => handleNav('achievements')}
                className="bg-white border-3 border-orange-400 text-orange-700 hover:bg-orange-50 py-2.5 px-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
              >
                <span>🏆</span> Thành Tích
              </button>

              <button
                onClick={() => handleNav('teacher')}
                className="bg-white border-3 border-pink-400 text-pink-700 hover:bg-pink-50 py-2.5 px-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
              >
                <span>👩‍🏫</span> Giáo Viên
              </button>

              <button
                onClick={() => handleNav('settings')}
                className="bg-white border-3 border-slate-300 text-slate-700 hover:bg-slate-100 py-2.5 px-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
              >
                <span>⚙️</span> Cài Đặt
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 4 Main Game Portal Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Game 1 Card */}
          <div
            onClick={() => handleNav('game1')}
            className="group bg-white rounded-[36px] border-b-8 border-orange-200 p-1.5 flex flex-col shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className="bg-orange-400 min-h-[150px] sm:min-h-[170px] rounded-[30px] sm:rounded-[32px] flex flex-col items-center justify-center text-white p-4 text-center">
              <div className="text-6xl sm:text-7xl mb-2 drop-shadow-md group-hover:scale-110 transition-transform">
                ❓
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Ai Đây?</h3>
            </div>
            <div className="flex-1 flex items-center justify-between px-5 py-3 bg-white">
              <span className="font-extrabold text-sm text-slate-500">Nhận diện thiết bị</span>
              <span className="w-9 h-9 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black text-sm group-hover:bg-orange-500 group-hover:text-white transition-colors">
                ▶
              </span>
            </div>
          </div>

          {/* Game 2 Card */}
          <div
            onClick={() => handleNav('game2')}
            className="group bg-white rounded-[36px] border-b-8 border-blue-200 p-1.5 flex flex-col shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className="bg-blue-400 min-h-[150px] sm:min-h-[170px] rounded-[30px] sm:rounded-[32px] flex flex-col items-center justify-center text-white p-4 text-center">
              <div className="text-6xl sm:text-7xl mb-2 drop-shadow-md group-hover:scale-110 transition-transform">
                🧩
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Ghép Đôi</h3>
            </div>
            <div className="flex-1 flex items-center justify-between px-5 py-3 bg-white">
              <span className="font-extrabold text-sm text-slate-500">Chức năng thiết bị</span>
              <span className="w-9 h-9 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-black text-sm group-hover:bg-blue-500 group-hover:text-white transition-colors">
                ▶
              </span>
            </div>
          </div>

          {/* Game 4 Card */}
          <div
            onClick={() => handleNav('game4')}
            className="group bg-white rounded-[36px] border-b-8 border-green-200 p-1.5 flex flex-col shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className="bg-green-400 min-h-[150px] sm:min-h-[170px] rounded-[30px] sm:rounded-[32px] flex flex-col items-center justify-center text-white p-4 text-center">
              <div className="text-6xl sm:text-7xl mb-2 drop-shadow-md group-hover:scale-110 transition-transform">
                📥
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Phân Loại</h3>
            </div>
            <div className="flex-1 flex items-center justify-between px-5 py-3 bg-white">
              <span className="font-extrabold text-sm text-slate-500">Nhập hay Xuất?</span>
              <span className="w-9 h-9 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-black text-sm group-hover:bg-green-500 group-hover:text-white transition-colors">
                ▶
              </span>
            </div>
          </div>

          {/* Game 5 Card */}
          <div
            onClick={() => handleNav('game5')}
            className="group bg-white rounded-[36px] border-b-8 border-purple-200 p-1.5 flex flex-col shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className="bg-purple-400 min-h-[150px] sm:min-h-[170px] rounded-[30px] sm:rounded-[32px] flex flex-col items-center justify-center text-white p-4 text-center">
              <div className="text-6xl sm:text-7xl mb-2 drop-shadow-md group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Thử Thách</h3>
            </div>
            <div className="flex-1 flex items-center justify-between px-5 py-3 bg-white">
              <span className="font-extrabold text-sm text-slate-500">Ôn tập tổng hợp</span>
              <span className="w-9 h-9 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-black text-sm group-hover:bg-purple-500 group-hover:text-white transition-colors">
                ▶
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button Hero Bar at Bottom */}
      <div className="flex flex-col sm:flex-row items-center justify-between bg-white/80 backdrop-blur-md p-4 sm:p-6 rounded-[32px] border-4 border-blue-100 shadow-lg gap-4">
        <div className="text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-black text-blue-600 uppercase">Hành Trình Khám Phá Toàn Diện</h3>
          <p className="text-xs sm:text-sm font-bold text-slate-500">Sẵn sàng chinh phục tất cả 6 khu phố cùng Robot Tin Tin?</p>
        </div>

        <button
          onClick={() => handleNav('map')}
          className="w-full sm:w-auto bg-blue-600 border-b-4 border-blue-800 hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-black text-lg uppercase tracking-wider flex items-center justify-center gap-3 shadow-md transition-transform active:scale-95 whitespace-nowrap"
        >
          <span>🚀</span>
          <span>Bắt Đầu Bằng Bản Đồ</span>
        </button>
      </div>
    </div>
  );
};
