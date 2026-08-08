import React, { useState } from 'react';
import { HARDWARE_LIST } from '../data/hardware';
import { HardwareItem, UserProgress, HardwareCategory } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { MascotRobot } from './MascotRobot';
import { soundFx, speakVietnameseText } from '../utils/audio';
import { recordGameCompletion } from '../utils/storage';
import { ResultModal } from './ResultModal';
import confetti from 'canvas-confetti';
import { ArrowLeft, CheckCircle, ArrowDown, Sparkles } from 'lucide-react';

interface Props {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
}

export const Game4Classifier: React.FC<Props> = ({ onBack, progress, onUpdateProgress }) => {
  // Take 8 items for classification
  const [itemsToClassify] = useState<HardwareItem[]>(() =>
    [...HARDWARE_LIST].sort(() => 0.5 - Math.random()).slice(0, 8)
  );

  const [selectedHW, setSelectedHW] = useState<HardwareItem | null>(null);
  const [classifiedMap, setClassifiedMap] = useState<Record<string, HardwareCategory>>({});
  const [score, setScore] = useState(0);
  const [wrongFlashBox, setWrongFlashBox] = useState<HardwareCategory | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const unclassifiedItems = itemsToClassify.filter((hw) => !classifiedMap[hw.id]);

  const handleSelectHardware = (hw: HardwareItem) => {
    soundFx.playClick();
    setSelectedHW(hw);
  };

  const handleSelectBox = (targetCategory: HardwareCategory) => {
    if (!selectedHW) return;

    // Check if category matches
    let isCorrect = selectedHW.category === targetCategory;
    // Treat 'system' as storage/processing box
    if (selectedHW.category === 'system' && targetCategory === 'storage') {
      isCorrect = true;
    }

    if (isCorrect) {
      soundFx.playCorrect();
      confetti({ particleCount: 20, spread: 50, origin: { y: 0.7 } });
      const updatedMap = { ...classifiedMap, [selectedHW.id]: targetCategory };
      setClassifiedMap(updatedMap);
      setScore((prev) => prev + 15);
      setSelectedHW(null);

      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chính xác! ${selectedHW.name} thuộc nhóm ${getCategoryTitle(targetCategory)}.`);
      }

      // ALL CLASSIFIED!
      if (Object.keys(updatedMap).length === itemsToClassify.length) {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        soundFx.playVictory();
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });

        const totalEarned = score + 15 + 20;

        const { updatedProgress, newBadgesUnlocked } = recordGameCompletion(
          progress,
          'game4',
          'Game 4: Phân Loại Thiết Bị',
          totalEarned,
          itemsToClassify.length,
          0,
          timeSpent
        );

        setNewBadges(newBadgesUnlocked);
        onUpdateProgress(updatedProgress);
        setTimeout(() => setShowResult(true), 800);
      }
    } else {
      soundFx.playWrong();
      setWrongFlashBox(targetCategory);
      setTimeout(() => setWrongFlashBox(null), 600);
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chưa đúng nhóm rồi. Hãy suy nghĩ lại xem nhé!`);
      }
    }
  };

  const getCategoryTitle = (cat: HardwareCategory): string => {
    switch (cat) {
      case 'input':
        return 'Thiết Bị Nhập';
      case 'output':
        return 'Thiết Bị Xuất';
      case 'storage':
      case 'system':
        return 'Lưu Trữ & Xử Lý';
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
          <span className="text-xs font-black uppercase text-pink-600 bg-pink-100 px-3 py-1 rounded-full border border-pink-200">
            GAME 4: PHÂN LOẠI THIẾT BỊ
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">
            Đã phân loại: {Object.keys(classifiedMap).length} / {itemsToClassify.length}
          </h2>
        </div>

        <div className="bg-amber-100 px-3 py-1.5 rounded-2xl border border-amber-300 font-black text-amber-900 text-sm">
          ⭐ +{score}
        </div>
      </div>

      {/* Mascot Guidance */}
      <MascotRobot
        message={
          unclassifiedItems.length === 0
            ? `🎉 Xuất sắc! Em đã xếp đúng tất cả thiết bị vào 3 chiếc chiếc chiếc hộp ma thuật!`
            : selectedHW
            ? `Em vừa chọn "${selectedHW.name}". Hãy chọn 1 trong 3 chiếc chiếc chiếc chiếc chiếc chiếc chiếc chiếc chiếc HỘP MA THUẬT bên dưới nhé!`
            : `Nhấp chọn một THIẾT BỊ ở khay trên, sau đó nhấp vào HỘP MA THUẬT tương ứng bên dưới!`
        }
        mood={unclassifiedItems.length === 0 ? 'excited' : 'happy'}
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Unclassified Items Tray */}
      <div className="my-4 bg-slate-100 p-4 rounded-3xl border-2 border-slate-300 min-h-[120px]">
        <h3 className="font-extrabold text-slate-700 text-xs sm:text-sm uppercase tracking-wider mb-2 flex items-center gap-1">
          <span>📦 KHAY THIẾT BỊ CẦN PHÂN LOẠI</span>
          <ArrowDown className="w-4 h-4 text-slate-500 animate-bounce" />
        </h3>

        {unclassifiedItems.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {unclassifiedItems.map((hw) => {
              const isSelected = selectedHW?.id === hw.id;
              return (
                <button
                  key={hw.id}
                  onClick={() => handleSelectHardware(hw)}
                  className={`p-3 rounded-2xl border-3 bg-white transition-all duration-200 flex items-center gap-2 shadow-sm ${
                    isSelected
                      ? 'border-pink-500 bg-pink-50 text-pink-900 font-black scale-105 ring-4 ring-pink-200'
                      : 'border-slate-200 hover:border-pink-300 hover:bg-slate-50'
                  }`}
                >
                  <HardwareIllustration id={hw.id} size={40} />
                  <span className="font-extrabold text-sm sm:text-base text-slate-800">{hw.name}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center font-extrabold text-emerald-600 py-4 flex items-center justify-center gap-2">
            <CheckCircle className="w-6 h-6" />
            <span>Khay trống! Em đã phân loại xong toàn bộ rồi!</span>
          </div>
        )}
      </div>

      {/* 3 Magic Sorter Containers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        {/* Box 1: INPUT */}
        <div
          onClick={() => handleSelectBox('input')}
          className={`p-4 rounded-3xl border-4 transition-all duration-200 cursor-pointer text-center relative shadow-lg ${
            wrongFlashBox === 'input'
              ? 'bg-rose-500 border-rose-600 text-white animate-bounce'
              : 'bg-gradient-to-b from-blue-50 to-indigo-100 border-blue-400 hover:border-blue-600 hover:scale-102'
          }`}
        >
          <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-md mb-2">
            📥
          </div>
          <h4 className="font-black text-lg text-blue-950">1. THIẾT BỊ NHẬP</h4>
          <p className="text-xs font-extrabold text-blue-700 mb-3">(Input Devices)</p>

          <div className="space-y-1.5 min-h-[80px]">
            {Object.entries(classifiedMap)
              .filter(([_, cat]) => cat === 'input')
              .map(([hwId]) => {
                const hw = HARDWARE_LIST.find((h) => h.id === hwId);
                return (
                  <div key={hwId} className="bg-white p-2 rounded-xl text-xs font-black text-blue-900 shadow-sm border border-blue-200 flex items-center gap-2">
                    <HardwareIllustration id={hwId} size={24} />
                    <span>{hw?.name}</span>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Box 2: OUTPUT */}
        <div
          onClick={() => handleSelectBox('output')}
          className={`p-4 rounded-3xl border-4 transition-all duration-200 cursor-pointer text-center relative shadow-lg ${
            wrongFlashBox === 'output'
              ? 'bg-rose-500 border-rose-600 text-white animate-bounce'
              : 'bg-gradient-to-b from-purple-50 to-pink-100 border-purple-400 hover:border-purple-600 hover:scale-102'
          }`}
        >
          <div className="w-14 h-14 bg-purple-500 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-md mb-2">
            📤
          </div>
          <h4 className="font-black text-lg text-purple-950">2. THIẾT BỊ XUẤT</h4>
          <p className="text-xs font-extrabold text-purple-700 mb-3">(Output Devices)</p>

          <div className="space-y-1.5 min-h-[80px]">
            {Object.entries(classifiedMap)
              .filter(([_, cat]) => cat === 'output')
              .map(([hwId]) => {
                const hw = HARDWARE_LIST.find((h) => h.id === hwId);
                return (
                  <div key={hwId} className="bg-white p-2 rounded-xl text-xs font-black text-purple-900 shadow-sm border border-purple-200 flex items-center gap-2">
                    <HardwareIllustration id={hwId} size={24} />
                    <span>{hw?.name}</span>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Box 3: STORAGE & SYSTEM */}
        <div
          onClick={() => handleSelectBox('storage')}
          className={`p-4 rounded-3xl border-4 transition-all duration-200 cursor-pointer text-center relative shadow-lg ${
            wrongFlashBox === 'storage'
              ? 'bg-rose-500 border-rose-600 text-white animate-bounce'
              : 'bg-gradient-to-b from-teal-50 to-emerald-100 border-teal-400 hover:border-teal-600 hover:scale-102'
          }`}
        >
          <div className="w-14 h-14 bg-teal-500 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-md mb-2">
            💾
          </div>
          <h4 className="font-black text-lg text-teal-950">3. LƯU TRỮ & XỬ LÝ</h4>
          <p className="text-xs font-extrabold text-teal-700 mb-3">(Storage & Processing)</p>

          <div className="space-y-1.5 min-h-[80px]">
            {Object.entries(classifiedMap)
              .filter(([_, cat]) => cat === 'storage' || cat === 'system')
              .map(([hwId]) => {
                const hw = HARDWARE_LIST.find((h) => h.id === hwId);
                return (
                  <div key={hwId} className="bg-white p-2 rounded-xl text-xs font-black text-teal-900 shadow-sm border border-teal-200 flex items-center gap-2">
                    <HardwareIllustration id={hwId} size={24} />
                    <span>{hw?.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      {showResult && (
        <ResultModal
          gameTitle="Game 4: Phân Loại Thiết Bị"
          score={score + 20}
          correctCount={itemsToClassify.length}
          totalQuestions={itemsToClassify.length}
          newBadges={newBadges}
          onRetry={() => {
            setClassifiedMap({});
            setSelectedHW(null);
            setScore(0);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
};
