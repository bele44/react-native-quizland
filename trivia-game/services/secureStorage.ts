import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as Keychain from 'react-native-keychain';

// Secure storage keys
const SECURE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_CREDENTIALS: 'user_credentials',
} as const;

// Non-sensitive data keys
const STORAGE_KEYS = {
  SETTINGS: 'trivia_settings',
  LEADERBOARD: 'trivia_leaderboard',
  PLAYER_STATS: 'trivia_player_stats',
  GAME_HISTORY: 'trivia_game_history',
  THEME_PREFERENCES: 'theme_preferences',
} as const;

export class SecureStorage {
  // Secure storage for sensitive data using Keychain (most secure)
  static async setSecureItem(key: string, value: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        // Fallback to AsyncStorage for web
        await AsyncStorage.setItem(key, value);
      } else {
        // Use Keychain for maximum security on mobile
        // Fallback to AsyncStorage if keychain fails
        try {
          await Keychain.setInternetCredentials(key, key, value);
        } catch (keychainError) {
          console.warn('Keychain not available, falling back to AsyncStorage:', keychainError);
          await AsyncStorage.setItem(key, value);
        }
      }
    } catch (error) {
      console.error(`Failed to store secure item ${key}:`, error);
      throw error;
    }
  }

  static async getSecureItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        return await AsyncStorage.getItem(key);
      } else {
        // Use Keychain for maximum security on mobile
        // Fallback to AsyncStorage if keychain fails
        try {
          const credentials = await Keychain.getInternetCredentials(key);
          return credentials ? credentials.password : null;
        } catch (keychainError) {
          console.warn('Keychain not available, falling back to AsyncStorage:', keychainError);
          return await AsyncStorage.getItem(key);
        }
      }
    } catch (error) {
      console.error(`Failed to retrieve secure item ${key}:`, error);
      return null;
    }
  }

  static async removeSecureItem(key: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await AsyncStorage.removeItem(key);
      } else {
        // Fallback to AsyncStorage if keychain fails
        try {
          await Keychain.resetInternetCredentials({ service: key });
        } catch (keychainError) {
          console.warn('Keychain not available, falling back to AsyncStorage:', keychainError);
          await AsyncStorage.removeItem(key);
        }
      }
    } catch (error) {
      console.error(`Failed to remove secure item ${key}:`, error);
      throw error;
    }
  }

  // Token management
  static async storeTokens(tokens: { accessToken: string; refreshToken: string }): Promise<void> {
    await Promise.all([
      this.setSecureItem(SECURE_KEYS.ACCESS_TOKEN, tokens.accessToken),
      this.setSecureItem(SECURE_KEYS.REFRESH_TOKEN, tokens.refreshToken),
    ]);
  }

  static async getTokens(): Promise<{ accessToken: string | null; refreshToken: string | null }> {
    const [accessToken, refreshToken] = await Promise.all([
      this.getSecureItem(SECURE_KEYS.ACCESS_TOKEN),
      this.getSecureItem(SECURE_KEYS.REFRESH_TOKEN),
    ]);
    return { accessToken, refreshToken };
  }

  static async clearTokens(): Promise<void> {
    await Promise.all([
      this.removeSecureItem(SECURE_KEYS.ACCESS_TOKEN),
      this.removeSecureItem(SECURE_KEYS.REFRESH_TOKEN),
    ]);
  }

  // User credentials
  static async storeUserCredentials(credentials: { email: string; password: string }): Promise<void> {
    const encryptedCredentials = JSON.stringify(credentials);
    await this.setSecureItem(SECURE_KEYS.USER_CREDENTIALS, encryptedCredentials);
  }
  

  static async getUserCredentials(): Promise<{ email: string; password: string } | null> {
    const credentials = await this.getSecureItem(SECURE_KEYS.USER_CREDENTIALS);
    return credentials ? JSON.parse(credentials) : null;
  }

  static async clearUserCredentials(): Promise<void> {
    await this.removeSecureItem(SECURE_KEYS.USER_CREDENTIALS);
  }

  // Non-sensitive data storage
  static async setItem(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Failed to store item ${key}:`, error);
      throw error;
    }
  }

  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Failed to retrieve item ${key}:`, error);
      return null;
    }
  }

  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove item ${key}:`, error);
      throw error;
    }
  }

  // Clear all data
  static async clearAllData(): Promise<void> {
    try {
      // Clear secure storage
      await Promise.all([
        this.clearTokens(),
        this.clearUserCredentials(),
      ]);

      // Clear regular storage
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Failed to clear all data:', error);
      throw error;
    }
  }

  // Settings management
  static async saveSettings(settings: any): Promise<void> {
    await this.setItem(STORAGE_KEYS.SETTINGS, settings);
  }

  static async getSettings(): Promise<any> {
    return await this.getItem(STORAGE_KEYS.SETTINGS);
  }

  // Leaderboard management
  static async saveLeaderboard(leaderboard: any[]): Promise<void> {
    await this.setItem(STORAGE_KEYS.LEADERBOARD, leaderboard);
  }

  static async getLeaderboard(): Promise<any[]> {
    return await this.getItem(STORAGE_KEYS.LEADERBOARD) || [];
  }

  // Player stats management
  static async savePlayerStats(stats: any): Promise<void> {
    await this.setItem(STORAGE_KEYS.PLAYER_STATS, stats);
  }

  static async getPlayerStats(): Promise<any> {
    return await this.getItem(STORAGE_KEYS.PLAYER_STATS);
  }

  // Game history management
  static async saveGameHistory(history: any[]): Promise<void> {
    await this.setItem(STORAGE_KEYS.GAME_HISTORY, history);
  }

  static async getGameHistory(): Promise<any[]> {
    return await this.getItem(STORAGE_KEYS.GAME_HISTORY) || [];
  }
}

// Export storage keys for external use
export { SECURE_KEYS, STORAGE_KEYS };
