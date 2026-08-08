import React from 'react';
import { UserProgress } from '../types';
import { INITIAL_BADGES } from '../utils/storage';
import { soundFx } from '../utils/audio';
import { Trophy, Award, Lock, ArrowLeft, Star, ShieldCheck } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onBack: () => void;
}

export const AchievementsScreen: React.FC<Props> = ({ progress, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            soundFx.playClick();
            onBack();
          }}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold px-4 py-2 rounded-2xl transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay Lại</span>
        </button>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-800 flex items-center gap-2">
          🏆 BẢNG THÀNH TÍCH
        </h1>

        <div className="w-20" />
      </div>

      {/* Level & Points Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-4 border-amber-200">
        <div className="text-center sm:text-left">
          <span className="bg-white/20 text-white font-black px-3 py-1 rounded-full text-xs uppercase tracking-wider">
            Cấp Độ Hiện Tại
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-2">{progress.level}</h2>
          <p className="text-amber-100 font-bold text-sm mt-1">
            Tổng số điểm tích lũy: <strong className="text-white text-lg">{progress.score} ⭐</strong>
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl text-center border border-white/30 min-w-[160px]">
          <span className="text-3xl">🏅</span>
          <p className="font-extrabold text-sm uppercase mt-1">Huy Hiệu Đạt Được</p>
          <p className="text-2xl font-black">{progress.badges.length} / {INITIAL_BADGES.length}</p>
        </div>
      </div>

      {/* Badges Grid Showcase */}
      <div className="space-y-4">
        <h3 className="font-black text-xl text-slate-800 flex items-center gap-2">
          <Award className="w-6 h-6 text-amber-500" />
          <span>BỘ SUY TẬP HUY HIỆU (7 HUY HIỆU)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {INITIAL_BADGES.map((badge) => {
            const isUnlocked = progress.badges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-5 rounded-3xl border-3 transition-all duration-300 relative flex flex-col justify-between shadow-sm ${
                  isUnlocked
                    ? 'bg-gradient-to-b from-amber-50 to-orange-50 border-amber-300 shadow-md'
                    : 'bg-slate-100 border-slate-300 opacity-60 grayscale'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
                      {badge.icon}
                    </span>

                    {isUnlocked ? (
                      <span className="bg-emerald-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow">
                        <ShieldCheck className="w-3 h-3" /> Đã mở
                      </span>
                    ) : (
                      <span className="bg-slate-300 text-slate-600 text-[10px] font-black px-2.5 py-1 rounded-full uppercase flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Khóa
                      </span>
                    )}
                  </div>

                  <h4 className="font-black text-lg text-slate-800">{badge.title}</h4>
                  <p className="text-xs font-semibold text-slate-600 mt-1 leading-snug">
                    {badge.description}
                  </p>
                </div>

                {isUnlocked && (
                  <div className="mt-4 pt-2 border-t border-amber-200/60 text-[10px] font-extrabold text-amber-800">
                    ⭐ Đã nhận huy hiệu
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
