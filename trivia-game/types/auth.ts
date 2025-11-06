export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    createdAt: string;
  }
  
  export interface Tokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }
  
  export interface LoginResponse {
    user: User;
    tokens: Tokens;
  }
  
  export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
  }