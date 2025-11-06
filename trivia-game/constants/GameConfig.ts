import { env } from '../config/env';

export const GameConfig = {
  // Game Settings
  DEFAULT_QUESTIONS_PER_GAME: env.DEFAULT_QUESTIONS_PER_GAME,
  DEFAULT_TIME_PER_QUESTION: env.DEFAULT_TIME_PER_QUESTION,
  DEFAULT_DIFFICULTY: env.DEFAULT_DIFFICULTY,
  
  // Scoring
  POINTS_PER_CORRECT_ANSWER: 10,
  BONUS_POINTS_HARD: 5,
  BONUS_POINTS_TIME_REMAINING: 2,
  
  // Time Limits (in seconds)
  TIME_LIMITS: {
    easy: 45,
    medium: 30,
    hard: 20,
  },
  
  // Question Categories
  CATEGORIES: [
    { value: 'general', label: 'General Knowledge' },
    { value: 'science', label: 'Science' },
    { value: 'history', label: 'History' },
    { value: 'geography', label: 'Geography' },
    { value: 'sports', label: 'Sports' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'technology', label: 'Technology' },
    { value: 'art', label: 'Art & Literature' },
  ],
  
  // Difficulty Levels
  DIFFICULTY_LEVELS: [
    { value: 'easy', label: 'Easy', color: '#4CAF50' },
    { value: 'medium', label: 'Medium', color: '#FF9800' },
    { value: 'hard', label: 'Hard', color: '#F44336' },
  ],
  
  // Question Count Options
  QUESTION_COUNTS: [5, 10, 15, 20, 25],
  
  // Time Per Question Options
  TIME_OPTIONS: [15, 30, 45, 60],
  
  // Leaderboard Settings
  LEADERBOARD_LIMIT: 50,
  MIN_GAMES_FOR_LEADERBOARD: 1,
  
  // Animation Durations (in milliseconds)
  ANIMATIONS: {
    ANSWER_FEEDBACK: 2000,
    QUESTION_TRANSITION: 500,
    BUTTON_PRESS: 150,
    LOADING_SPINNER: 1000,
  },
  
  // API Settings
  API: {
    TIMEOUT: 10000,
    RETRY_ATTEMPTS: 3,
    BASE_URL: env.API_URL,
  },
  
  // Storage Keys
  STORAGE_KEYS: {
    SETTINGS: 'trivia_settings',
    LEADERBOARD: 'trivia_leaderboard',
    PLAYER_STATS: 'trivia_player_stats',
    GAME_HISTORY: 'trivia_game_history',
  },
  
  // Feature Flags
  FEATURES: {
    SOUND_EFFECTS: true,
    VIBRATION: true,
    ACHIEVEMENTS: true,
    DAILY_CHALLENGES: false,
    MULTIPLAYER: false,
    OFFLINE_MODE: true,
  },
  
  // UI Settings
  UI: {
    CARD_ELEVATION: 4,
    BORDER_RADIUS: 12,
    BUTTON_HEIGHT: 48,
    INPUT_HEIGHT: 48,
    ICON_SIZE: 24,
    AVATAR_SIZE: 40,
  },
} as const;

export type Difficulty = typeof GameConfig.DIFFICULTY_LEVELS[number]['value'];
export type Category = typeof GameConfig.CATEGORIES[number]['value'];
