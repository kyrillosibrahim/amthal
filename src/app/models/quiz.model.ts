export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Chapter {
  id: number;
  name: string;
  day: string;
  isActive: boolean;
  questions: Question[];
}

export interface PlayerResult {
  id: string;
  playerName: string;
  chapterId: number;
  score: number;
  totalQuestions: number;
  timestamp: number;
}

export interface Player {
  name: string;
  completedChapters: number[];
}
