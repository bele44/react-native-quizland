import { QueryClient } from '@tanstack/react-query';

// Create a client with optimized defaults
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache data for 5 minutes by default
      staleTime: 1000 * 60 * 5,
      // Keep unused data in cache for 10 minutes
      gcTime: 1000 * 60 * 10,
      // Retry failed requests up to 3 times
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors (client errors)
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        // Retry up to 3 times for other errors
        return failureCount < 3;
      },
      // Retry delay with exponential backoff
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      // Refetch on window focus
      refetchOnWindowFocus: false,
      // Refetch on reconnect
      refetchOnReconnect: true,
    },
    mutations: {
      // Retry mutations once on failure
      retry: 1,
      // Retry delay for mutations
      retryDelay: 1000,
    },
  },
});

// Query keys factory for consistent key management
export const queryKeys = {
  // Auth queries
  auth: {
    user: ['auth', 'user'] as const,
    status: ['auth', 'status'] as const,
  },
  
  // Game queries
  game: {
    questions: (difficulty: string, category: string) => 
      ['game', 'questions', difficulty, category] as const,
    leaderboard: ['game', 'leaderboard'] as const,
    stats: (userId: string) => ['game', 'stats', userId] as const,
  },
  
  // Settings queries
  settings: {
    user: ['settings', 'user'] as const,
    game: ['settings', 'game'] as const,
  },
} as const;

// Utility functions for query management
export const queryUtils = {
  // Invalidate all auth-related queries
  invalidateAuth: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.auth.user });
    queryClient.invalidateQueries({ queryKey: queryKeys.auth.status });
  },
  
  // Invalidate all game-related queries
  invalidateGame: () => {
    queryClient.invalidateQueries({ queryKey: ['game'] });
  },
  
  // Clear all cached data
  clearAll: () => {
    queryClient.clear();
  },
  
  // Prefetch user data
  prefetchUser: async () => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.auth.user,
      queryFn: async () => {
        // This would be implemented in your auth service
        return null;
      },
    });
  },
};
