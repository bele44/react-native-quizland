import { Alert } from 'react-native';

export class AppError extends Error {
  constructor(
    message: any,
    public statusCode?: number,
    public code?: string,
    public data?: any,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleError = (error: any) => {
  console.error('App Error:', error);

  let message = 'An unexpected error occurred';
  
  if (error.response) {
    // API error
    const { status, data } = error.response;
    switch (status) {
      case 400:
        message = data.message || 'Invalid request';
        break;
      case 401:
        message = 'Authentication required';
        break;
      case 403:
        message = 'Permission denied';
        break;
      case 404:
        message = 'Resource not found';
        break;
      case 500:
        message = 'Server error. Please try again later';
        break;
      default:
        message = data.message || 'Network error';
    }
  } else if (error.request) {
    message = 'Network error. Please check your connection';
  } else if (error instanceof AppError) {
    message = error.message;
  }

  Alert.alert('Error', message);
};