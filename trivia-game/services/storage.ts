import { Player } from '../types/game';
import { SecureStorage } from './secureStorage';

// Settings
export const getSettings = async () => {
  return await SecureStorage.getSettings();
};

export const saveSettings = async (settings: any) => {
  await SecureStorage.saveSettings(settings);
};

// Leaderboard
export const getLeaderboard = async (): Promise<Player[]> => {
  const players = await SecureStorage.getLeaderboard();
  return players.sort((a: Player, b: Player) => b.score - a.score);
};

export const updatePlayerScore = async (playerName: string, score: number) => {
  const players = await getLeaderboard();
  const existingPlayerIndex = players.findIndex(p => p.name === playerName);
  
  if (existingPlayerIndex >= 0) {
    // Update existing player
    players[existingPlayerIndex].score = Math.max(players[existingPlayerIndex].score, score);
    players[existingPlayerIndex].gamesPlayed += 1;
  } else {
    // Add new player
    const newPlayer: Player = {
      id: Date.now().toString(),
      name: playerName,
      score,
      gamesPlayed: 1,
    };
    players.push(newPlayer);
  }
  
  await SecureStorage.saveLeaderboard(players);
};

// Player Stats
export const getPlayerStats = async () => {
  return await SecureStorage.getPlayerStats();
};

export const savePlayerStats = async (stats: any) => {
  await SecureStorage.savePlayerStats(stats);
};

// Game History
export const getGameHistory = async () => {
  return await SecureStorage.getGameHistory();
};

export const saveGameHistory = async (history: any[]) => {
  await SecureStorage.saveGameHistory(history);
};

// Clear all data
export const clearAllData = async () => {
  await SecureStorage.clearAllData();
};