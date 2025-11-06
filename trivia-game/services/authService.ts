import { LoginResponse, Tokens, User } from '../types/auth';
import { SecureStorage } from './secureStorage';

// Mock data for testing
const MOCK_USERS = [
  {
    id: '1',
    name: 'bele',
    email: 'bele@gmail.com',
    password: 'password',
    avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=5D5CDE&color=fff',
    createdAt: new Date().toISOString(),
  },
];

class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 0)); 
      
      const user = MOCK_USERS.find(u => u.email === email && u.password === password);
      if (!user) {
        throw new Error('Invalid credentials');
      }

      const tokens: Tokens = {
        accessToken: `mock_access_token_${Date.now()}`,
        refreshToken: `mock_refresh_token_${Date.now()}`,
        expiresIn: 3600,
      };

      const userResponse: User = {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        createdAt: user.createdAt,
      };

      return { user: userResponse, tokens };

      // Real implementation (uncomment when backend is ready):
      // const response = await apiClient.post<LoginResponse>('/auth/login', {
      //   email,
      //   password,
      // });
      // return response;
    } catch (error) {
      throw new Error('Login failed');
    }
  }

  async register(name: string, email: string, password: string): Promise<LoginResponse> {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      
      // Check if user already exists
      const existingUser = MOCK_USERS.find(u => u.email === email);
      if (existingUser) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=5D5CDE&color=fff`,
        createdAt: new Date().toISOString(),
      };

      MOCK_USERS.push(newUser);

      const tokens: Tokens = {
        accessToken: `mock_access_token_${Date.now()}`,
        refreshToken: `mock_refresh_token_${Date.now()}`,
        expiresIn: 3600,
      };

      const userResponse: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        avatar: newUser.avatar,
        createdAt: newUser.createdAt,
      };

      return { user: userResponse, tokens };

      // Real implementation (uncomment when backend is ready):
      // const response = await apiClient.post<LoginResponse>('/auth/register', {
      //   name,
      //   email,
      //   password,
      // });
      // return response;
    } catch (error) {
      throw new Error('Registration failed');
    }
  }

  async refreshToken(): Promise<Tokens> {
    try {
      const { refreshToken } = await SecureStorage.getTokens();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const tokens: Tokens = {
        accessToken: `mock_access_token_${Date.now()}`,
        refreshToken: `mock_refresh_token_${Date.now()}`,
        expiresIn: 3600,
      };

      return tokens;

      // Real implementation (uncomment when backend is ready):
      // const response = await apiClient.post<{ tokens: Tokens }>('/auth/refresh', {
      //   refreshToken,
      // });
      // return response.tokens;
    } catch (error) {
      throw new Error('Token refresh failed');
    }
  }

  async logout(): Promise<void> {
    try {
      const { refreshToken } = await SecureStorage.getTokens();
      if (refreshToken) {
        // Mock implementation - just log it
        console.log('Logging out with refresh token:', refreshToken);
        
        // Real implementation (uncomment when backend is ready):
        // await apiClient.post('/auth/logout', { refreshToken });
      }
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      await this.clearUserData();
    }
  }

  async storeTokens(tokens: Tokens): Promise<void> {
    await SecureStorage.storeTokens(tokens);
  }

  async getAccessToken(): Promise<string | null> {
    const { accessToken } = await SecureStorage.getTokens();
    return accessToken;
  }

  async getRefreshToken(): Promise<string | null> {
    const { refreshToken } = await SecureStorage.getTokens();
    return refreshToken;
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      // If no stored user, check if we have a token and fetch from API
      const { accessToken } = await SecureStorage.getTokens();
      if (!accessToken) return null;

      // Mock implementation - return demo user
      const user: User = {
        id: '1',
        name: 'Demo User',
        email: 'demo@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=5D5CDE&color=fff',
        createdAt: new Date().toISOString(),
      };

      return user;

      // Real implementation (uncomment when backend is ready):
      // const user = await apiClient.get<User>('/auth/me');
      // return user;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  async clearUserData(): Promise<void> {
    await SecureStorage.clearTokens();
  }
}

export const authService = new AuthService();

