export type ScreenType = 
  | 'home'
  | 'map'
  | 'library'
  | 'game1'
  | 'game2'
  | 'game3'
  | 'game4'
  | 'game5'
  | 'achievements'
  | 'teacher'
  | 'settings';

export type HardwareCategory = 'input' | 'output' | 'storage' | 'system';

export interface HardwareItem {
  id: string;
  name: string;
  englishName: string;
  category: HardwareCategory;
  categoryName: string;
  shortDesc: string;
  fullDesc: string;
  functionText: string;
  iconName: string;
  color: string;
  bgGradient: string;
  funFact: string;
  safetyTip: string;
  districtId: string;
}

export type QuestionType = 
  | 'recognition'      // Nhận biết tên qua hình
  | 'function'         // Chức năng thiết bị
  | 'classification'   // Phân loại Nhập / Xuất / Lưu trữ
  | 'true_false'       // Đúng / Sai
  | 'multiple_select'  // Chọn nhiều đáp án
  | 'usage_safety';    // Sử dụng an toàn / bảo quản

export interface Question {
  id: string;
  type: QuestionType;
  hardwareId?: string;
  questionText: string;
  imageUrl?: string;
  options: string[];
  correctAnswer: number | number[]; // Index or indices in options
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgress {
  score: number;
  level: string;
  completedDistricts: string[];
  completedGames: string[];
  badges: string[];
  totalQuestionsAnswered: number;
  correctAnswersCount: number;
  wrongAnswersCount: number;
  hardwareMistakes: Record<string, number>; // hardwareId -> error count
  history: AttemptHistory[];
  settings: UserSettings;
}

export interface AttemptHistory {
  date: string;
  gameId: string;
  gameName: string;
  scoreGained: number;
  accuracyPercent: number;
  timeSpentSeconds: number;
}

export interface UserSettings {
  soundEnabled: boolean;
  voiceNarrationEnabled: boolean;
  fontSize: 'normal' | 'large';
  highContrast: boolean;
}

export interface NonHardwareItem {
  id: string;
  name: string;
  iconName: string;
  isHardware: false;
}
