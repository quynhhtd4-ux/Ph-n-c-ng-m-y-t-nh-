import React, { useState } from 'react';
import { HARDWARE_LIST, NON_HARDWARE_ITEMS } from '../data/hardware';
import { UserProgress } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { MascotRobot } from './MascotRobot';
import { soundFx, speakVietnameseText } from '../utils/audio';
import { recordGameCompletion } from '../utils/storage';
import { ResultModal } from './ResultModal';
import confetti from 'canvas-confetti';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';

interface MixedItem {
  id: string;
  name: string;
  isHardware: boolean;
}

interface Props {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
}

export const Game3FindHardware: React.FC<Props> = ({ onBack, progress, onUpdateProgress }) => {
  // Pick 6 computer hardware items + 6 non-hardware items
  const [mixedList] = useState<MixedItem[]>(() => {
    const hwSlice = [...HARDWARE_LIST].sort(() => 0.5 - Math.random()).slice(0, 6);
    const nonHwSlice = [...NON_HARDWARE_ITEMS].sort(() => 0.5 - Math.random()).slice(0, 6);

    const merged: MixedItem[] = [
      ...hwSlice.map((h) => ({ id: h.id, name: h.name, isHardware: true })),
      ...nonHwSlice.map((nh) => ({ id: nh.id, name: nh.name, isHardware: false }))
    ];

    return merged.sort(() => 0.5 - Math.random());
  });

  const totalHardwareCount = mixedList.filter((item) => item.isHardware).length;

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [correctFoundIds, setCorrectFoundIds] = useState<string[]>([]);
  const [wrongClickedId, setWrongClickedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const handleTapItem = (item: MixedItem) => {
    if (correctFoundIds.includes(item.id)) return;

    if (item.isHardware) {
      // CORRECT HARDWARE ITEM TAP!
      soundFx.playCorrect();
      confetti({ particleCount: 20, spread: 50, origin: { y: 0.7 } });
      const newFound = [...correctFoundIds, item.id];
      setCorrectFoundIds(newFound);
      setScore((prev) => prev + 10);

      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chính xác! ${item.name} là thiết bị phần cứng máy tính.`);
      }

      // Check if ALL hardware found!
      if (newFound.length === totalHardwareCount) {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        soundFx.playVictory();
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });

        const totalEarned = score + 10 + 20; // +20 completion bonus

        const { updatedProgress, newBadgesUnlocked } = recordGameCompletion(
          progress,
          'game3',
          'Game 3: Đồ Vật Nào Thuộc Về Máy Tính?',
          totalEarned,
          totalHardwareCount,
          selectedIds.length - newFound.length,
          timeSpent
        );

        setNewBadges(newBadgesUnlocked);
        onUpdateProgress(updatedProgress);
        setTimeout(() => setShowResult(true), 800);
      }
    } else {
      // WRONG NON-HARDWARE ITEM TAP!
      soundFx.playWrong();
      setWrongClickedId(item.id);
      setTimeout(() => setWrongClickedId(null), 800);
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`${item.name} là đồ vật hàng ngày, không phải phần cứng máy tính nhé!`);
      }
    }

    if (!selectedIds.includes(item.id)) {
      setSelectedIds((prev) => [...prev, item.id]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => {
            soundFx.playClick();
            onBack();
          }}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold px-3 py-1.5 rounded-2xl text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Thoát</span>
        </button>

        <div className="text-center">
          <span className="text-xs font-black uppercase text-cyan-600 bg-cyan-100 px-3 py-1 rounded-full border border-cyan-200">
            GAME 3: ĐỒ VẬT MÁY TÍNH
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">
            Tìm thấy: {correctFoundIds.length} / {totalHardwareCount} thiết bị
          </h2>
        </div>

        <div className="bg-amber-100 px-3 py-1.5 rounded-2xl border border-amber-300 font-black text-amber-900 text-sm">
          ⭐ +{score}
        </div>
      </div>

      {/* Robot Mascot Guidance */}
      <MascotRobot
        message={
          correctFoundIds.length === totalHardwareCount
            ? `🎉 Tuyệt vời! Em đã tìm thấy đủ ${totalHardwareCount} thiết bị phần cứng của máy tính rồi!`
            : `Hãy tìm và nhấp chọn những đồ vật là PHẦN CỨNG MÁY TÍNH nhé! Tránh chọn những đồ vật bình thường nha!`
        }
        mood={correctFoundIds.length === totalHardwareCount ? 'excited' : 'happy'}
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Grid of 12 Objects */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-6">
        {mixedList.map((item) => {
          const isFound = correctFoundIds.includes(item.id);
          const isWrong = wrongClickedId === item.id;

          let cardStyle = 'bg-white border-slate-200 hover:border-cyan-300 hover:bg-cyan-50 cursor-pointer';
          if (isFound) {
            cardStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md scale-102';
          } else if (isWrong) {
            cardStyle = 'bg-rose-500 border-rose-600 text-white font-black animate-bounce';
          }

          return (
            <div
              key={item.id}
              onClick={() => handleTapItem(item)}
              className={`p-4 rounded-3xl border-4 transition-all duration-200 flex flex-col items-center justify-center text-center shadow-sm relative ${cardStyle}`}
            >
              <div className="p-2 mb-2">
                <HardwareIllustration id={item.id} size={70} />
              </div>

              <span className={`font-extrabold text-sm sm:text-base ${isFound || isWrong ? 'text-white' : 'text-slate-800'}`}>
                {item.name}
              </span>

              {isFound && (
                <div className="absolute top-2 right-2 bg-white text-emerald-600 p-1 rounded-full shadow">
                  <Check className="w-5 h-5 font-black" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion Modal */}
      {showResult && (
        <ResultModal
          gameTitle="Game 3: Đồ Vật Máy Tính"
          score={score + 20}
          correctCount={totalHardwareCount}
          totalQuestions={totalHardwareCount}
          newBadges={newBadges}
          onRetry={() => {
            setSelectedIds([]);
            setCorrectFoundIds([]);
            setScore(0);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
};
