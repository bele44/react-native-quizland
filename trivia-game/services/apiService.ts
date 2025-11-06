import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from './apiClient';
import { queryKeys, queryUtils } from './queryClient';

// Types for API responses
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Note: Auth mutations are now handled in hooks/useAuth.ts
// This service focuses on non-auth API operations

// Game API hooks
export const useGameAPI = () => {
  const queryClient = useQueryClient();

  const getQuestions = (difficulty: string, category: string, count: number = 10) => {
    return useQuery({
      queryKey: queryKeys.game.questions(difficulty, category),
      queryFn: async () => {
        return await apiClient.get<ApiResponse<any[]>>(
          `/questions?difficulty=${difficulty}&category=${category}&count=${count}`
        );
      },
      staleTime: 1000 * 60 * 10, // 10 minutes
    });
  };

  const getLeaderboard = () => {
    return useQuery({
      queryKey: queryKeys.game.leaderboard,
      queryFn: async () => {
        return await apiClient.get<ApiResponse<any[]>>('/leaderboard');
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
    });
  };

  const submitScore = useMutation({
    mutationFn: async (scoreData: { userId: string; score: number; timeSpent: number }) => {
      return await apiClient.post<ApiResponse<any>>('/scores', scoreData);
    },
    onSuccess: () => {
      queryUtils.invalidateGame();
    },
  });

  const getUserStats = (userId: string) => {
    return useQuery({
      queryKey: queryKeys.game.stats(userId),
      queryFn: async () => {
        return await apiClient.get<ApiResponse<any>>(`/users/${userId}/stats`);
      },
      enabled: !!userId,
    });
  };

  return {
    getQuestions,
    getLeaderboard,
    submitScore,
    getUserStats,
  };
};

// Settings API hooks
export const useSettingsAPI = () => {
  const queryClient = useQueryClient();

  const getSettings = () => {
    return useQuery({
      queryKey: queryKeys.settings.user,
      queryFn: async () => {
        return await apiClient.get<ApiResponse<any>>('/settings');
      },
    });
  };

  const updateSettings = useMutation({
    mutationFn: async (settings: any) => {
      return await apiClient.put<ApiResponse<any>>('/settings', settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.settings.user });
    },
  });

  return {
    getSettings,
    updateSettings,
  };
};

// Utility hooks for common operations
export const useAPIUtils = () => {
  const queryClient = useQueryClient();

  const invalidateAll = () => {
    queryUtils.clearAll();
  };

  const prefetchUserData = async () => {
    await queryUtils.prefetchUser();
  };

  const getCachedData = <T>(queryKey: any[]): T | undefined => {
    return queryClient.getQueryData<T>(queryKey);
  };

  const setCachedData = <T>(queryKey: any[], data: T) => {
    queryClient.setQueryData(queryKey, data);
  };

  return {
    invalidateAll,
    prefetchUserData,
    getCachedData,
    setCachedData,
  };
};
