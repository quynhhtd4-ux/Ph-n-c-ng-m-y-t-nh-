import React, { useState } from 'react';
import { HARDWARE_LIST } from '../data/hardware';
import { HardwareItem, UserProgress } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { MascotRobot } from './MascotRobot';
import { soundFx, speakVietnameseText } from '../utils/audio';
import { recordGameCompletion } from '../utils/storage';
import { ResultModal } from './ResultModal';
import confetti from 'canvas-confetti';
import { ArrowLeft, CheckCircle, XCircle, Sparkles } from 'lucide-react';

interface Props {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
}

export const Game1WhoAmI: React.FC<Props> = ({ onBack, progress, onUpdateProgress }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [mistakes, setMistakes] = useState<Record<string, number>>({});
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const currentHW: HardwareItem = HARDWARE_LIST[currentIndex];

  // Generate 4 randomized unique options including the correct answer
  const getOptions = (correctItem: HardwareItem): string[] => {
    const wrongList = HARDWARE_LIST.filter((h) => h.id !== correctItem.id);
    const shuffledWrong = [...wrongList].sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [correctItem.name, ...shuffledWrong.map((h) => h.name)];
    return options.sort(() => 0.5 - Math.random());
  };

  const [options, setOptions] = useState<string[]>(() => getOptions(HARDWARE_LIST[0]));

  const handleSelectOption = (optName: string) => {
    if (isAnswered) return;
    setSelectedOption(optName);
    setIsAnswered(true);

    if (optName === currentHW.name) {
      soundFx.playCorrect();
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chính xác! Đây là ${currentHW.name}.`);
      }
    } else {
      soundFx.playWrong();
      setWrongCount((prev) => prev + 1);
      setMistakes((prev) => ({
        ...prev,
        [currentHW.id]: (prev[currentHW.id] || 0) + 1
      }));
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chưa chính xác rồi. Đây là ${currentHW.name} nhé!`);
      }
    }
  };

  const handleNext = () => {
    soundFx.playClick();
    if (currentIndex < HARDWARE_LIST.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setOptions(getOptions(HARDWARE_LIST[nextIdx]));
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Game Complete!
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      const totalScoreGained = score + 20; // +20 completion bonus
      soundFx.playVictory();
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });

      const { updatedProgress, newBadgesUnlocked } = recordGameCompletion(
        progress,
        'game1',
        'Game 1: Ai Đây?',
        totalScoreGained,
        correctCount + (selectedOption === currentHW.name ? 1 : 0),
        wrongCount,
        timeSpent,
        mistakes
      );

      setNewBadges(newBadgesUnlocked);
      onUpdateProgress(updatedProgress);
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      {/* Top Bar */}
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
          <span className="text-xs font-black uppercase text-blue-600 bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            GAME 1: AI ĐÂY?
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">
            Câu {currentIndex + 1} / {HARDWARE_LIST.length}
          </h2>
        </div>

        <div className="bg-amber-100 px-3 py-1.5 rounded-2xl border border-amber-300 font-black text-amber-900 text-sm">
          ⭐ +{score}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-3 rounded-full mb-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / HARDWARE_LIST.length) * 100}%` }}
        />
      </div>

      {/* Robot Guidance */}
      <MascotRobot
        message={
          !isAnswered
            ? `Hãy quan sát hình bên dưới và chọn tên gọi đúng của người bạn phần cứng này nhé!`
            : selectedOption === currentHW.name
            ? `🎉 Hoan hô! Chính xác rồi! Đây chính là ${currentHW.name.toUpperCase()}!`
            : `💪 Gần đúng rồi! Đây là ${currentHW.name} nhé em!`
        }
        mood={!isAnswered ? 'happy' : selectedOption === currentHW.name ? 'excited' : 'thinking'}
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl border-4 border-blue-200 p-6 shadow-xl my-4 text-center">
        <div className="inline-block bg-indigo-50 border border-indigo-200 px-4 py-1 rounded-full text-xs font-black text-indigo-700 mb-2">
          Gợi ý: {currentHW.shortDesc}
        </div>

        {/* Big Illustration */}
        <div className="my-4 p-6 bg-gradient-to-b from-blue-50 to-indigo-50 rounded-3xl border-2 border-blue-100 flex items-center justify-center">
          <HardwareIllustration id={currentHW.id} size={160} />
        </div>

        <h3 className="text-lg sm:text-2xl font-black text-slate-800 mb-4">
          "Bạn phần cứng này có tên là gì?"
        </h3>

        {/* Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((opt, idx) => {
            const isCorrect = opt === currentHW.name;
            const isSelected = selectedOption === opt;

            let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300';
            if (isAnswered) {
              if (isCorrect) {
                btnStyle = 'bg-emerald-500 border-emerald-600 text-white font-black scale-102';
              } else if (isSelected) {
                btnStyle = 'bg-rose-500 border-rose-600 text-white font-black';
              } else {
                btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(opt)}
                disabled={isAnswered}
                className={`p-4 rounded-2xl border-3 font-extrabold text-base sm:text-lg transition-all duration-200 shadow-sm flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt}</span>
                {isAnswered && isCorrect && <CheckCircle className="w-6 h-6 text-white" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-white" />}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Button */}
        {isAnswered && (
          <div className="mt-6 pt-4 border-t border-slate-100 animate-fade-in">
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200 text-left mb-4">
              <p className="text-xs font-black uppercase text-blue-700 flex items-center gap-1 mb-1">
                <Sparkles className="w-4 h-4" /> Giải thích từ Robot Tin Tin:
              </p>
              <p className="text-sm font-semibold text-slate-800">{currentHW.fullDesc}</p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-lg py-3.5 rounded-2xl shadow-lg transition-transform active:scale-95"
            >
              {currentIndex < HARDWARE_LIST.length - 1 ? 'Câu Tiếp Theo 🚀' : 'Xem Kết Quả 🏆'}
            </button>
          </div>
        )}
      </div>

      {/* Completion Modal */}
      {showResult && (
        <ResultModal
          gameTitle="Game 1: Ai Đây?"
          score={score + 20}
          correctCount={correctCount}
          totalQuestions={HARDWARE_LIST.length}
          newBadges={newBadges}
          onRetry={() => {
            setCurrentIndex(0);
            setScore(0);
            setCorrectCount(0);
            setWrongCount(0);
            setSelectedOption(null);
            setIsAnswered(false);
            setShowResult(false);
            setOptions(getOptions(HARDWARE_LIST[0]));
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
};
