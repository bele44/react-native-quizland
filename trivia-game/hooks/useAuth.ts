import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { useAuthStore } from '../stores/authStore';
import { LoginResponse, Tokens } from '../types/auth';

// Auth mutations
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      return await authService.login(email, password);
    },
    onSuccess: async (data: LoginResponse) => {
      await authService.storeTokens(data.tokens);
      // Update store directly since we already have the data
      useAuthStore.setState({ 
        user: data.user, 
        isAuthenticated: true, 
        isLoading: false,
        error: null 
      });
      queryClient.setQueryData(['user'], data.user);
    },
    onError: (error) => {
      console.error('Login error:', error);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      name, 
      email, 
      password 
    }: { 
      name: string; 
      email: string; 
      password: string 
    }) => {
      return await authService.register(name, email, password);
    },
    onSuccess: async (data: LoginResponse) => {
      await authService.storeTokens(data.tokens);
      // Update store directly since we already have the data
      useAuthStore.setState({ 
        user: data.user, 
        isAuthenticated: true, 
        isLoading: false,
        error: null 
      });
      queryClient.setQueryData(['user'], data.user);
    },
    onError: (error) => {
      console.error('Registration error:', error);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      return await authService.logout();
    },
    onSuccess: () => {
      // Clear store state directly
      useAuthStore.setState({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        error: null 
      });
      queryClient.clear();
    },
    onError: (error) => {
      console.error('Logout error:', error);
      // Even if logout fails, clear local data
      useAuthStore.setState({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        error: null 
      });
      queryClient.clear();
    },
  });
};

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: async () => {
      return await authService.refreshToken();
    },
    onSuccess: async (tokens: Tokens) => {
      await authService.storeTokens(tokens);
      // No need to update store state for token refresh
    },
    onError: (error) => {
      console.error('Token refresh error:', error);
      // If refresh fails, logout user by clearing store state
      useAuthStore.setState({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        error: 'Session expired' 
      });
    },
  });
};

// Auth queries
export const useCurrentUser = () => {
  const { user, isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      if (user) return user;
      return await authService.getCurrentUser();
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: (failureCount, error) => {
      if (failureCount >= 3) return false;
      return true;
    },
  });
};

export const useAuthStatus = () => {
  const { isAuthenticated, isLoading } = useAuthStore();
  
  return {
    isAuthenticated,
    isLoading,
  };
};
