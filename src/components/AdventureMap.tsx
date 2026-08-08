import React from 'react';
import { ScreenType, UserProgress } from '../types';
import { soundFx } from '../utils/audio';
import { MascotRobot } from './MascotRobot';
import { Lock, Play, Star, CheckCircle, BookOpen } from 'lucide-react';

interface Props {
  onNavigate: (screen: ScreenType) => void;
  progress: UserProgress;
}

interface DistrictInfo {
  id: string;
  gameId: ScreenType;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  requiredGame?: ScreenType;
}

export const DISTRICTS: DistrictInfo[] = [
  {
    id: 'district_mouse',
    gameId: 'game1',
    title: '🖱️ Khu phố Chuột',
    subtitle: 'Thử thách "Ai Đây?" – Nhận biết tên các bạn thiết bị phần cứng!',
    icon: '🖱️',
    color: '#3B82F6',
    bgGradient: 'from-blue-400 via-indigo-500 to-blue-600'
  },
  {
    id: 'district_keyboard',
    gameId: 'game2',
    title: '⌨️ Khu phố Bàn phím',
    subtitle: 'Thử thách "Ghép Đúng Bạn" – Ghép thiết bị với chức năng đúng!',
    icon: '⌨️',
    color: '#8B5CF6',
    bgGradient: 'from-purple-400 via-violet-500 to-indigo-600'
  },
  {
    id: 'district_monitor',
    gameId: 'game3',
    title: '🖥️ Quảng trường Màn hình',
    subtitle: 'Thử thách "Đồ vật nào thuộc về máy tính?" – Tìm đúng phần cứng!',
    icon: '🖥️',
    color: '#06B6D4',
    bgGradient: 'from-cyan-400 via-teal-500 to-blue-600'
  },
  {
    id: 'district_audio',
    gameId: 'game4',
    title: '🔊 Công viên Âm thanh & Hình ảnh',
    subtitle: 'Thử thách "Phân Loại" – Nhập, Xuất & Lưu trữ!',
    icon: '🔊',
    color: '#EC4899',
    bgGradient: 'from-pink-400 via-rose-500 to-purple-600'
  },
  {
    id: 'district_castle',
    gameId: 'game5',
    title: '🏆 Lâu đài Siêu nhân Phần cứng',
    subtitle: 'Thử thách "Siêu nhân Phần cứng" – Vòng đấu tổng hợp 10 câu hỏi!',
    icon: '⚡',
    color: '#F59E0B',
    bgGradient: 'from-amber-400 via-orange-500 to-amber-600'
  }
];

export const AdventureMap: React.FC<Props> = ({ onNavigate, progress }) => {
  const handleSelectDistrict = (district: DistrictInfo) => {
    soundFx.playClick();
    onNavigate(district.gameId);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Map Header Banner */}
      <div className="text-center">
        <span className="bg-yellow-100 text-yellow-800 font-black px-4 py-1.5 rounded-full text-xs sm:text-sm border-2 border-yellow-300 shadow-sm inline-block mb-2">
          🗺️ BẢN ĐỒ BÀI HỌC TƯƠNG TÁC
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-blue-600 uppercase tracking-tight">
          Thành Phố Máy Tính
        </h1>
        <p className="text-slate-600 font-bold text-sm sm:text-base mt-1">
          Hoàn thành các khu phố theo thứ tự để trở thành Siêu Nhân Phần CỨNG!
        </p>
      </div>

      <MascotRobot
        message="Hãy chọn một khu phố bên dưới để bắt đầu thử thách nhé! Em hoàn thành càng nhiều khu phố thì điểm thưởng càng cao ⭐"
        mood="happy"
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Map Nodes List */}
      <div className="space-y-5 my-6 relative">
        {/* Connecting background vertical line */}
        <div className="absolute left-6 sm:left-10 top-8 bottom-8 w-2.5 bg-blue-200 rounded-full -z-10 hidden sm:block" />

        {DISTRICTS.map((district, index) => {
          const isCompleted = progress.completedGames.includes(district.gameId);
          const isUnlocked = index === 0 || progress.completedGames.includes(DISTRICTS[index - 1].gameId) || isCompleted;

          const borderColors = [
            'border-orange-400 border-b-8 border-b-orange-200',
            'border-blue-400 border-b-8 border-b-blue-200',
            'border-green-400 border-b-8 border-b-green-200',
            'border-pink-400 border-b-8 border-b-pink-200',
            'border-purple-400 border-b-8 border-b-purple-200'
          ];

          return (
            <div
              key={district.id}
              className={`relative bg-white rounded-[32px] border-4 p-5 sm:p-6 shadow-lg transition-all duration-200 flex flex-col sm:flex-row items-center justify-between gap-4 ${
                isCompleted
                  ? 'border-emerald-400 border-b-8 border-b-emerald-200 ring-4 ring-emerald-100'
                  : isUnlocked
                  ? borderColors[index % borderColors.length]
                  : 'border-slate-300 border-b-8 border-b-slate-200 opacity-80 bg-slate-50'
              }`}
            >
              {/* Left Badge Icon */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md text-white bg-gradient-to-br ${district.bgGradient} flex-shrink-0`}
                >
                  {district.icon}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      Màn 0{index + 1}
                    </span>
                    {isCompleted && (
                      <span className="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                        <CheckCircle className="w-3.5 h-3.5" /> Hoàn thành
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#1E293B] mt-1">
                    {district.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-extrabold text-slate-500 mt-0.5 max-w-md">
                    {district.subtitle}
                  </p>
                </div>
              </div>

              {/* Right Action Button */}
              <div className="w-full sm:w-auto flex justify-end">
                {isUnlocked ? (
                  <button
                    onClick={() => handleSelectDistrict(district)}
                    className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-white shadow-md flex items-center justify-center gap-2 uppercase tracking-wider transition-transform active:scale-95 ${
                      isCompleted
                        ? 'bg-emerald-500 border-b-4 border-emerald-700 hover:bg-emerald-600'
                        : 'bg-blue-600 border-b-4 border-blue-800 hover:bg-blue-700'
                    }`}
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>{isCompleted ? 'Chơi Lại' : 'Khám Phá ngay'}</span>
                  </button>
                ) : (
                  <div className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-200 text-slate-500 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-300">
                    <Lock className="w-4 h-4" />
                    <span>Chưa mở khóa</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Library Link Footer */}
      <div className="bg-white p-5 rounded-[32px] border-4 border-blue-100 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-left">
          <p className="font-black text-blue-600 text-base uppercase">📖 Muốn ôn lại kiến thức trước khi chơi?</p>
          <p className="text-xs text-slate-500 font-bold">Ghé qua Thư viện Học Cùng Thiết Bị để xem thẻ bài học rực rỡ!</p>
        </div>
        <button
          onClick={() => {
            soundFx.playClick();
            onNavigate('library');
          }}
          className="bg-yellow-400 border-b-4 border-yellow-600 hover:bg-yellow-500 text-yellow-950 font-black px-5 py-2.5 rounded-2xl shadow flex items-center gap-2 text-xs uppercase tracking-wider whitespace-nowrap active:scale-95 transition-transform"
        >
          <BookOpen className="w-4 h-4" />
          <span>Vào Thư Viện Học</span>
        </button>
      </div>
    </div>
  );
};
