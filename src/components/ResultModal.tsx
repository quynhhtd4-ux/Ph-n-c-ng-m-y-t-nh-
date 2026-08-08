import React from 'react';
import { INITIAL_BADGES } from '../utils/storage';
import { soundFx } from '../utils/audio';
import { Trophy, Star, RefreshCw, Home, Award } from 'lucide-react';

interface Props {
  gameTitle: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  newBadges: string[];
  onRetry: () => void;
  onBack: () => void;
}

export const ResultModal: React.FC<Props> = ({
  gameTitle,
  score,
  correctCount,
  totalQuestions,
  newBadges,
  onRetry,
  onBack
}) => {
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const getStarRating = () => {
    if (percentage >= 80) return 3;
    if (percentage >= 50) return 2;
    return 1;
  };

  const stars = getStarRating();

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl border-4 border-amber-300 p-6 sm:p-8 max-w-lg w-full text-center shadow-2xl relative overflow-hidden">
        {/* Top Header Badge */}
        <div className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-3 shadow">
          {gameTitle} – Hoàn Thành!
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">
          🎉 TẬP TỬ XUẤT SẮC!
        </h2>

        {/* 3 Stars Display */}
        <div className="flex items-center justify-center gap-2 my-4">
          {[1, 2, 3].map((starIdx) => (
            <div
              key={starIdx}
              className={`transform transition-all duration-500 ${
                starIdx <= stars
                  ? 'scale-110 text-amber-400 fill-amber-400 animate-bounce'
                  : 'text-slate-200 fill-slate-200'
              }`}
            >
              <Star className="w-12 h-12 sm:w-16 sm:h-16 stroke-[1.5]" />
            </div>
          ))}
        </div>

        {/* Score & Accuracy Box */}
        <div className="bg-amber-50 rounded-2xl border-2 border-amber-200 p-4 my-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-extrabold text-amber-800 uppercase">Điểm Nhận Được</p>
            <p className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">+{score} ⭐</p>
          </div>

          <div>
            <p className="text-xs font-extrabold text-amber-800 uppercase">Số Câu Đúng</p>
            <p className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">
              {correctCount} / {totalQuestions}
            </p>
          </div>
        </div>

        {/* New Badges Earned Section */}
        {newBadges.length > 0 && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border-2 border-purple-200 p-4 my-4 text-left">
            <h4 className="text-xs font-black uppercase text-purple-800 flex items-center gap-1 mb-2">
              <Award className="w-4 h-4 text-purple-600" /> Nhận Được Huy Hiệu Mới!
            </h4>

            <div className="space-y-2">
              {newBadges.map((bId) => {
                const bInfo = INITIAL_BADGES.find((b) => b.id === bId);
                return (
                  <div key={bId} className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-purple-200 shadow-sm">
                    <span className="text-2xl">{bInfo?.icon || '🏅'}</span>
                    <div>
                      <h5 className="font-extrabold text-sm text-purple-950">{bInfo?.title}</h5>
                      <p className="text-xs text-purple-700 font-medium">{bInfo?.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={() => {
              soundFx.playClick();
              onRetry();
            }}
            className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold py-3 rounded-2xl shadow transition active:scale-95 text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Chơi Lại</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              onBack();
            }}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold py-3 rounded-2xl shadow-lg transition active:scale-95 text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Thành Phố</span>
          </button>
        </div>
      </div>
    </div>
  );
};
