import React, { useState } from 'react';
import { GAME_MATCHING_PAIRS } from '../data/questions';
import { UserProgress } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { MascotRobot } from './MascotRobot';
import { soundFx, speakVietnameseText } from '../utils/audio';
import { recordGameCompletion } from '../utils/storage';
import { ResultModal } from './ResultModal';
import confetti from 'canvas-confetti';
import { ArrowLeft, Check, Sparkles, RefreshCw } from 'lucide-react';

interface Props {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
}

export const Game2Matching: React.FC<Props> = ({ onBack, progress, onUpdateProgress }) => {
  // Select 6 pairs for this round
  const [pairs] = useState(() => [...GAME_MATCHING_PAIRS].sort(() => 0.5 - Math.random()).slice(0, 6));

  // Shuffled functions for right column
  const [shuffledFunctions] = useState(() =>
    [...pairs].map((p) => ({ id: p.hardwareId, text: p.functionText })).sort(() => 0.5 - Math.random())
  );

  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const handleSelectDevice = (hwId: string) => {
    if (matchedIds.includes(hwId)) return;
    soundFx.playClick();
    setSelectedDevice(hwId);
  };

  const handleSelectFunction = (targetHwId: string) => {
    if (!selectedDevice || matchedIds.includes(targetHwId)) return;
    setAttempts((prev) => prev + 1);

    if (selectedDevice === targetHwId) {
      // MATCH SUCCESS!
      soundFx.playCorrect();
      confetti({ particleCount: 20, spread: 50, origin: { y: 0.6 } });
      const newMatched = [...matchedIds, targetHwId];
      setMatchedIds(newMatched);
      setScore((prev) => prev + 15);
      setSelectedDevice(null);

      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText('Chính xác! Ghép đôi tuyệt vời!');
      }

      // ALL MATCHED!
      if (newMatched.length === pairs.length) {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        soundFx.playVictory();
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });

        const totalEarned = score + 15 + 20; // +20 completion bonus

        const { updatedProgress, newBadgesUnlocked } = recordGameCompletion(
          progress,
          'game2',
          'Game 2: Ghép Đúng Bạn',
          totalEarned,
          pairs.length,
          attempts - pairs.length + 1,
          timeSpent
        );

        setNewBadges(newBadgesUnlocked);
        onUpdateProgress(updatedProgress);
        setTimeout(() => setShowResult(true), 800);
      }
    } else {
      // MATCH FAILED
      soundFx.playWrong();
      setWrongFlashId(targetHwId);
      setTimeout(() => setWrongFlashId(null), 600);
      setSelectedDevice(null);
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText('Chưa chính xác. Thử lại nào!');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Top Header */}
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
          <span className="text-xs font-black uppercase text-purple-600 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
            GAME 2: GHÉP ĐÚNG BẠN
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">
            Đã ghép: {matchedIds.length} / {pairs.length}
          </h2>
        </div>

        <div className="bg-amber-100 px-3 py-1.5 rounded-2xl border border-amber-300 font-black text-amber-900 text-sm">
          ⭐ +{score}
        </div>
      </div>

      {/* Robot Mascot Guidance */}
      <MascotRobot
        message={
          matchedIds.length === pairs.length
            ? `🎉 Hoan hô! Em đã ghép đúng toàn bộ các bạn phần cứng với chức năng của mình!`
            : selectedDevice
            ? `Bây giờ hãy nhấp vào thẻ CHỨC NĂNG tương ứng ở cột bên phải nhé!`
            : `Nhấp chọn 1 THIẾT BỊ ở cột trái, sau đó chọn CHỨC NĂNG phù hợp ở cột phải!`
        }
        mood={matchedIds.length === pairs.length ? 'excited' : 'happy'}
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Matching Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        {/* Left Column: Devices */}
        <div className="space-y-3">
          <h3 className="font-extrabold text-slate-700 text-sm uppercase tracking-wider text-center bg-purple-100 py-1.5 rounded-xl border border-purple-200">
            1. Chọn Thiết Bị 🖱️
          </h3>

          {pairs.map((item) => {
            const isMatched = matchedIds.includes(item.hardwareId);
            const isSelected = selectedDevice === item.hardwareId;

            let cardStyle = 'bg-white border-slate-200 hover:border-purple-300 hover:bg-purple-50 cursor-pointer';
            if (isMatched) {
              cardStyle = 'bg-emerald-50 border-emerald-400 opacity-60 cursor-default';
            } else if (isSelected) {
              cardStyle = 'bg-purple-500 border-purple-600 text-white font-black scale-102 ring-4 ring-purple-200';
            }

            return (
              <div
                key={item.hardwareId}
                onClick={() => handleSelectDevice(item.hardwareId)}
                className={`p-3.5 rounded-2xl border-3 transition-all duration-200 flex items-center justify-between shadow-sm ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center p-1 border border-slate-200 flex-shrink-0">
                    <HardwareIllustration id={item.hardwareId} size={40} />
                  </div>

                  <span className={`font-extrabold text-base ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                    {item.hardwareName}
                  </span>
                </div>

                {isMatched ? (
                  <Check className="w-6 h-6 text-emerald-600 font-black" />
                ) : isSelected ? (
                  <span className="text-xs bg-white text-purple-700 px-2 py-1 rounded-full font-black animate-pulse">
                    Đang chọn
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Right Column: Functions */}
        <div className="space-y-3">
          <h3 className="font-extrabold text-slate-700 text-sm uppercase tracking-wider text-center bg-indigo-100 py-1.5 rounded-xl border border-indigo-200">
            2. Chọn Chức Năng Tương Ứng 🎯
          </h3>

          {shuffledFunctions.map((fn, idx) => {
            const isMatched = matchedIds.includes(fn.id);
            const isWrongFlash = wrongFlashId === fn.id;

            let cardStyle = 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer';
            if (isMatched) {
              cardStyle = 'bg-emerald-50 border-emerald-400 opacity-60 cursor-default';
            } else if (isWrongFlash) {
              cardStyle = 'bg-rose-500 border-rose-600 text-white font-black animate-bounce';
            }

            return (
              <div
                key={`fn-${idx}-${fn.id}`}
                onClick={() => handleSelectFunction(fn.id)}
                className={`p-4 rounded-2xl border-3 transition-all duration-200 flex items-center justify-between shadow-sm ${cardStyle}`}
              >
                <p className={`font-bold text-sm sm:text-base ${isWrongFlash ? 'text-white' : 'text-slate-800'}`}>
                  {fn.text}
                </p>

                {isMatched && <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 ml-2" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Completion Modal */}
      {showResult && (
        <ResultModal
          gameTitle="Game 2: Ghép Đúng Bạn"
          score={score + 20}
          correctCount={pairs.length}
          totalQuestions={pairs.length}
          newBadges={newBadges}
          onRetry={() => {
            setMatchedIds([]);
            setSelectedDevice(null);
            setScore(0);
            setAttempts(0);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
};
