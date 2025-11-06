import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { mockService } from '../services/mockService';
import { useGameStore } from '../stores/gameStore';
import { GameResult, Question } from '../types/game';

// Game mutations
export const useStartGame = () => {
  const queryClient = useQueryClient();
  const { startGame } = useGameStore();

  return useMutation({
    mutationFn: async ({ 
      category, 
      difficulty, 
      count 
    }: { 
      category?: string; 
      difficulty?: string; 
      count: number 
    }) => {
      return await mockService.getQuestions(category, difficulty, count);
    },
    onSuccess: (questions: Question[]) => {
      startGame(questions);
      queryClient.setQueryData(['currentGame'], questions);
    },
    onError: (error) => {
      console.error('Failed to start game:', error);
    },
  });
};

export const useSubmitGameResult = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (result: GameResult) => {
      return await mockService.submitGameResult(result);
    },
    onSuccess: () => {
      // Invalidate leaderboard queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      queryClient.invalidateQueries({ queryKey: ['gameHistory'] });
    },
    onError: (error) => {
      console.error('Failed to submit game result:', error);
    },
  });
};

// Game queries
export const useGameQuestions = (category?: string, difficulty?: string, count: number = 10) => {
  return useQuery({
    queryKey: ['questions', category, difficulty, count],
    queryFn: async () => {
      return await mockService.getQuestions(category, difficulty, count);
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 2,
  });
};

export const useLeaderboard = () => {
  return useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      // This would be replaced with actual API call
      return [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useGameHistory = () => {
  const { gameHistory } = useGameStore();

  return useQuery({
    queryKey: ['gameHistory'],
    queryFn: async () => {
      return gameHistory;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

// Game state hooks
export const useGameState = () => {
  const {
    currentQuestion,
    score,
    questions,
    isGameActive,
    timeRemaining,
    isPaused,
    gameHistory,
  } = useGameStore();

  return {
    currentQuestion,
    score,
    questions,
    isGameActive,
    timeRemaining,
    isPaused,
    gameHistory,
  };
};

export const useGameActions = () => {
  const {
    answerQuestion,
    nextQuestion,
    endGame,
    resetGame,
    pauseGame,
    resumeGame,
    updateTimer,
    addGameResult,
  } = useGameStore();

  return {
    answerQuestion,
    nextQuestion,
    endGame,
    resetGame,
    pauseGame,
    resumeGame,
    updateTimer,
    addGameResult,
  };
};
