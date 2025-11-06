export interface Question {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    category: string;
    difficulty: 'easy' | 'medium' | 'hard';
  }
  
  export interface GameState {
    currentQuestion: number;
    score: number;
    questions: Question[];
    isGameActive: boolean;
    timeRemaining: number;
  }
  
  export interface GameResult {
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    timeSpent: number;
    category?: string;
    difficulty?: string;
  }
  
  export interface Player {
    id: string;
    name: string;
    score: number;
    gamesPlayed: number;
  }