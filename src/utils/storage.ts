import { UserProgress, Badge, UserSettings, AttemptHistory } from '../types';

const STORAGE_KEY = 'computer_hardware_grade3_progress_v2';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge_explorer',
    title: 'Nhà Khám Phá',
    description: 'Bắt đầu hành trình khám phá Thành phố Máy tính',
    icon: '🧭',
    unlocked: true,
    unlockedAt: new Date().toLocaleDateString('vi-VN')
  },
  {
    id: 'badge_mouse',
    title: 'Bạn Của Chuột',
    description: 'Hoàn thành thử thách "Ai Đây?" (Game 1)',
    icon: '🖱️',
    unlocked: false
  },
  {
    id: 'badge_keyboard',
    title: 'Bậc Thầy Bàn Phím',
    description: 'Hoàn thành thử thách "Ghép Đúng Bạn" (Game 2)',
    icon: '⌨️',
    unlocked: false
  },
  {
    id: 'badge_finder',
    title: 'Mắt Thần Tìm Kiếm',
    description: 'Tìm chính xác các đồ vật thuộc về máy tính (Game 3)',
    icon: '🔍',
    unlocked: false
  },
  {
    id: 'badge_classifier',
    title: 'Chuyên Gia Phân Loại',
    description: 'Phân loại xuất sắc Thiết bị Nhập, Xuất & Lưu trữ (Game 4)',
    icon: '📦',
    unlocked: false
  },
  {
    id: 'badge_superhero',
    title: 'Siêu Nhân Phần Cứng',
    description: 'Vượt qua bài thi Siêu nhân Phần cứng với điểm số ấn tượng',
    icon: '⚡',
    unlocked: false
  },
  {
    id: 'badge_master',
    title: 'Bậc Thầy Máy Tính',
    description: 'Mở khóa toàn bộ các khu phố trong Thành phố Máy tính',
    icon: '🏆',
    unlocked: false
  }
];

export const DEFAULT_SETTINGS: UserSettings = {
  soundEnabled: true,
  voiceNarrationEnabled: true,
  fontSize: 'normal',
  highContrast: false
};

export const DEFAULT_PROGRESS: UserProgress = {
  score: 0,
  level: 'Người mới khám phá',
  completedDistricts: [],
  completedGames: [],
  badges: ['badge_explorer'],
  totalQuestionsAnswered: 0,
  correctAnswersCount: 0,
  wrongAnswersCount: 0,
  hardwareMistakes: {},
  history: [],
  settings: DEFAULT_SETTINGS
};

export function loadUserProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) }
    };
  } catch (e) {
    console.error('Failed to load user progress:', e);
    return DEFAULT_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save user progress:', e);
  }
}

export function calculateLevelTitle(score: number): string {
  if (score >= 500) return '🏆 Bậc Thầy Máy Tính';
  if (score >= 250) return '🥇 Siêu Nhân Phần Cứng';
  if (score >= 100) return '🥈 Bạn Thân Của Máy Tính';
  return '🥉 Người Mới Khám Phá';
}

export function recordGameCompletion(
  currentProgress: UserProgress,
  gameId: string,
  gameName: string,
  scoreEarned: number,
  correctCount: number,
  wrongCount: number,
  timeSpentSeconds: number,
  mistakes: Record<string, number> = {}
): { updatedProgress: UserProgress; newBadgesUnlocked: string[] } {
  const newScore = currentProgress.score + scoreEarned;
  const newLevel = calculateLevelTitle(newScore);

  const completedGames = Array.from(new Set([...currentProgress.completedGames, gameId]));
  
  // District unlocks
  const completedDistricts = [...currentProgress.completedDistricts];
  if (gameId === 'game1' && !completedDistricts.includes('district_mouse')) {
    completedDistricts.push('district_mouse');
  }
  if (gameId === 'game2' && !completedDistricts.includes('district_keyboard')) {
    completedDistricts.push('district_keyboard');
  }
  if (gameId === 'game3' && !completedDistricts.includes('district_monitor')) {
    completedDistricts.push('district_monitor');
  }
  if (gameId === 'game4' && !completedDistricts.includes('district_audio')) {
    completedDistricts.push('district_audio');
  }
  if (gameId === 'game5' && !completedDistricts.includes('district_storage')) {
    completedDistricts.push('district_storage', 'district_castle');
  }

  // Check Badge unlocks
  const currentBadgeIds = new Set(currentProgress.badges);
  const newBadgesUnlocked: string[] = [];

  const unlockBadge = (bId: string) => {
    if (!currentBadgeIds.has(bId)) {
      currentBadgeIds.add(bId);
      newBadgesUnlocked.push(bId);
    }
  };

  if (gameId === 'game1') unlockBadge('badge_mouse');
  if (gameId === 'game2') unlockBadge('badge_keyboard');
  if (gameId === 'game3') unlockBadge('badge_finder');
  if (gameId === 'game4') unlockBadge('badge_classifier');
  if (gameId === 'game5') unlockBadge('badge_superhero');
  if (completedDistricts.length >= 6 || newScore >= 500) unlockBadge('badge_master');

  // Merge mistakes
  const updatedMistakes = { ...currentProgress.hardwareMistakes };
  Object.entries(mistakes).forEach(([hwId, count]) => {
    updatedMistakes[hwId] = (updatedMistakes[hwId] || 0) + count;
  });

  const totalQuestions = correctCount + wrongCount;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

  const newHistoryItem: AttemptHistory = {
    date: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
    gameId,
    gameName,
    scoreGained: scoreEarned,
    accuracyPercent,
    timeSpentSeconds
  };

  const updatedProgress: UserProgress = {
    ...currentProgress,
    score: newScore,
    level: newLevel,
    completedGames,
    completedDistricts,
    badges: Array.from(currentBadgeIds),
    totalQuestionsAnswered: currentProgress.totalQuestionsAnswered + totalQuestions,
    correctAnswersCount: currentProgress.correctAnswersCount + correctCount,
    wrongAnswersCount: currentProgress.wrongAnswersCount + wrongCount,
    hardwareMistakes: updatedMistakes,
    history: [newHistoryItem, ...currentProgress.history].slice(0, 20) // Keep last 20 attempts
  };

  saveUserProgress(updatedProgress);

  return { updatedProgress, newBadgesUnlocked };
}
