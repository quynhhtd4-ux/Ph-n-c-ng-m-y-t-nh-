import React, { useState } from 'react';
import { QUESTION_BANK } from '../data/questions';
import { Question, UserProgress } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { MascotRobot } from './MascotRobot';
import { soundFx, speakVietnameseText } from '../utils/audio';
import { recordGameCompletion } from '../utils/storage';
import { ResultModal } from './ResultModal';
import confetti from 'canvas-confetti';
import { ArrowLeft, CheckCircle, XCircle, Sparkles, Flame, Clock } from 'lucide-react';

interface Props {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
}

export const Game5SuperheroArena: React.FC<Props> = ({ onBack, progress, onUpdateProgress }) => {
  // Randomly sample 10 unique questions
  const [questions] = useState<Question[]>(() =>
    [...QUESTION_BANK].sort(() => 0.5 - Math.random()).slice(0, 10)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [mistakes, setMistakes] = useState<Record<string, number>>({});
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const currentQ: Question = questions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctAnswer;

    if (isCorrect) {
      soundFx.playCorrect();
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      const newStreak = streak + 1;
      setStreak(newStreak);
      const points = 10 + (newStreak > 1 ? 5 : 0); // streak bonus!
      setScore((prev) => prev + points);
      setCorrectCount((prev) => prev + 1);

      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chính xác! Cố gắng phát huy nhé!`);
      }
    } else {
      soundFx.playWrong();
      setStreak(0);
      setWrongCount((prev) => prev + 1);
      if (currentQ.hardwareId) {
        setMistakes((prev) => ({
          ...prev,
          [currentQ.hardwareId!]: (prev[currentQ.hardwareId!] || 0) + 1
        }));
      }
      if (progress.settings.voiceNarrationEnabled) {
        speakVietnameseText(`Chưa đúng rồi. Hãy đọc lời giải thích nhé!`);
      }
    }
  };

  const handleNext = () => {
    soundFx.playClick();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Completed superhero arena!
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      soundFx.playVictory();
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });

      const totalEarned = score + 50; // +50 superhero completion bonus

      const { updatedProgress, newBadgesUnlocked } = recordGameCompletion(
        progress,
        'game5',
        'Game 5: Thử Thách Siêu Nhân',
        totalEarned,
        correctCount + (selectedOption === currentQ.correctAnswer ? 1 : 0),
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
          <span className="text-xs font-black uppercase text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            ⚡ SIÊU NHÂN PHẦN CỨNG
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-1">
            Câu {currentIndex + 1} / {questions.length}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {streak > 1 && (
            <div className="bg-orange-500 text-white px-2.5 py-1 rounded-2xl font-black text-xs flex items-center gap-1 animate-pulse shadow">
              <Flame className="w-4 h-4 fill-amber-300" />
              <span>x{streak} Streak!</span>
            </div>
          )}

          <div className="bg-amber-100 px-3 py-1.5 rounded-2xl border border-amber-300 font-black text-amber-900 text-sm">
            ⭐ +{score}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-3.5 rounded-full mb-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Mascot Guidance */}
      <MascotRobot
        message={
          !isAnswered
            ? `Hãy đọc kỹ câu hỏi và chọn đáp án chính xác nhất để ghi điểm Siêu Nhân nhé!`
            : selectedOption === currentQ.correctAnswer
            ? `🎉 Tuyệt đỉnh! Em trả lời xuất sắc lắm Siêu nhân phần cứng!`
            : `💪 Không sao! Hãy cùng đọc lời giải để hiểu rõ hơn nhé!`
        }
        mood={!isAnswered ? 'happy' : selectedOption === currentQ.correctAnswer ? 'cheering' : 'thinking'}
        voiceEnabled={progress.settings.voiceNarrationEnabled}
      />

      {/* Question Card */}
      <div className="bg-white rounded-3xl border-4 border-amber-300 p-6 shadow-xl my-4">
        {/* Hardware Illustration if present */}
        {currentQ.hardwareId && (
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 mb-4 flex items-center justify-center">
            <HardwareIllustration id={currentQ.hardwareId} size={110} />
          </div>
        )}

        <h3 className="text-xl sm:text-2xl font-black text-slate-800 text-center mb-6 leading-snug">
          "{currentQ.questionText}"
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isCorrect = idx === currentQ.correctAnswer;
            const isSelected = selectedOption === idx;

            let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-300';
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
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl border-3 font-extrabold text-base sm:text-lg transition-all duration-200 shadow-sm flex items-center justify-between text-left ${btnStyle}`}
              >
                <span>
                  <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                  {opt}
                </span>

                {isAnswered && isCorrect && <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-white flex-shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next */}
        {isAnswered && (
          <div className="mt-6 pt-4 border-t border-slate-100 animate-fade-in">
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-left mb-4">
              <p className="text-xs font-black uppercase text-amber-800 flex items-center gap-1 mb-1">
                <Sparkles className="w-4 h-4" /> Lời giải từ Robot Tin Tin:
              </p>
              <p className="text-sm font-semibold text-amber-950">{currentQ.explanation}</p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-lg py-3.5 rounded-2xl shadow-lg transition-transform active:scale-95"
            >
              {currentIndex < questions.length - 1 ? 'Câu Tiếp Theo 🚀' : 'Xem Kết Quả Đấu Trường 🏆'}
            </button>
          </div>
        )}
      </div>

      {/* Completion Modal */}
      {showResult && (
        <ResultModal
          gameTitle="Game 5: Thử Thách Siêu Nhân"
          score={score + 50}
          correctCount={correctCount}
          totalQuestions={questions.length}
          newBadges={newBadges}
          onRetry={() => {
            setCurrentIndex(0);
            setScore(0);
            setStreak(0);
            setCorrectCount(0);
            setWrongCount(0);
            setSelectedOption(null);
            setIsAnswered(false);
            setShowResult(false);
          }}
          onBack={onBack}
        />
      )}
    </div>
  );
};
