import Constants from 'expo-constants';

export const env = {
  // API Configuration
  API_URL: Constants.expoConfig?.extra?.apiUrl || 'https://your-api-base-url.com/api',
  API_TIMEOUT: Constants.expoConfig?.extra?.apiTimeout || 10000,
  API_RETRY_ATTEMPTS: Constants.expoConfig?.extra?.apiRetryAttempts || 3,
  
  // App Configuration
  APP_NAME: Constants.expoConfig?.extra?.appName || 'Trivia Game',
  APP_VERSION: Constants.expoConfig?.version || '1.0.0',
  APP_ENVIRONMENT: Constants.expoConfig?.extra?.appEnvironment || 'development',
  
  // Feature Flags
  ENABLE_SOUND: Constants.expoConfig?.extra?.enableSound !== false,
  ENABLE_VIBRATION: Constants.expoConfig?.extra?.enableVibration !== false,
  ENABLE_ANALYTICS: Constants.expoConfig?.extra?.enableAnalytics === true,
  ENABLE_CRASH_REPORTING: Constants.expoConfig?.extra?.enableCrashReporting === true,
  
  // Game Configuration
  DEFAULT_QUESTIONS_PER_GAME: Constants.expoConfig?.extra?.defaultQuestionsPerGame || 10,
  DEFAULT_TIME_PER_QUESTION: Constants.expoConfig?.extra?.defaultTimePerQuestion || 30,
  DEFAULT_DIFFICULTY: Constants.expoConfig?.extra?.defaultDifficulty || 'medium',
} as const;

export type Env = typeof env;
