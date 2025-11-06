import { create } from 'zustand';
import { GameState, Question } from '../types/game';

interface GameStore extends GameState {
  // Additional state
  timeRemaining: number;
  gameHistory: GameResult[];
  isPaused: boolean;
  
  // Actions
  startGame: (questions: Question[]) => void;
  answerQuestion: (answerIndex: number, isCorrect: boolean) => void;
  nextQuestion: () => void;
  endGame: () => void;
  resetGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  updateTimer: (time: number) => void;
  addGameResult: (result: GameResult) => void;
}

interface GameResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  category?: string;
  difficulty?: string;
  completedAt: string;
}

const initialState: GameState = {
  currentQuestion: 0,
  score: 0,
  questions: [],
  isGameActive: false,
  timeRemaining: 30,
};

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  ...initialState,
  gameHistory: [],
  isPaused: false,

  // Actions
  startGame: (questions: Question[]) => {
    set({
      ...initialState,
      questions,
      isGameActive: true,
      timeRemaining: 30, // Default time per question
    });
  },

  answerQuestion: (answerIndex: number, isCorrect: boolean) => {
    const state = get();
    if (!state.isGameActive) return;

    set({
      score: isCorrect ? state.score + 10 : state.score,
    });
  },

  nextQuestion: () => {
    const state = get();
    if (!state.isGameActive) return;

    set({
      currentQuestion: state.currentQuestion + 1,
      timeRemaining: 30, // Reset timer for next question
    });
  },

  endGame: () => {
    const state = get();
    const result: GameResult = {
      score: state.score,
      totalQuestions: state.questions.length,
      correctAnswers: Math.floor(state.score / 10),
      timeSpent: (state.questions.length * 30) - state.timeRemaining,
      category: 'general',
      difficulty: 'medium',
      completedAt: new Date().toISOString(),
    };

    set({
      isGameActive: false,
      isPaused: false,
    });

    // Add to game history
    get().addGameResult(result);
  },

  resetGame: () => {
    set(initialState);
  },

  pauseGame: () => {
    set({ isPaused: true });
  },

  resumeGame: () => {
    set({ isPaused: false });
  },

  updateTimer: (time: number) => {
    set({ timeRemaining: time });
  },

  addGameResult: (result: GameResult) => {
    set((state) => ({
      gameHistory: [...state.gameHistory, result],
    }));
  },
}));
