import { router } from 'expo-router';
import React, { useEffect } from 'react';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useAuthStore } from '../stores/authStore';

export default function IndexScreen() {
  const { user, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/tabs' as any);
      } else {
        router.replace('/auth/login' as any);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, isLoading]);

  return <LoadingSpinner text="Loading app..." />;
}