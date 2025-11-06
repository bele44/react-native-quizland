import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { env } from '../config/env';
import { SecureStorage } from './secureStorage';

const BASE_URL = env.API_URL;

class ApiClient {
  private client: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (error?: any) => void;
  }> = [];

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: env.API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async (config) => {
        const { accessToken } = await SecureStorage.getTokens();
        if (accessToken) {
          const headers: any = config.headers || {};
          if (typeof headers.set === 'function') {
            headers.set('x-access-token', accessToken);
          } else {
            config.headers = { ...headers, 'x-access-token': accessToken } as any;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        type RetriableRequest = AxiosRequestConfig & { _retry?: boolean };
        const originalRequest = error.config as RetriableRequest;

        // Avoid attempting refresh for the refresh endpoint itself
        const isRefreshRequest = typeof originalRequest?.url === 'string' && originalRequest.url.includes('/auth/refresh');
        if (error.response?.status === 401 && !originalRequest._retry && !isRefreshRequest) {
          if (this.isRefreshing) {
            // If already refreshing, queue the request
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            }).then(() => {
              return this.client(originalRequest);
            }).catch(err => {
              return Promise.reject(err);
            });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            // Call refresh token endpoint
            const { refreshToken } = await SecureStorage.getTokens();
            if (!refreshToken) {
              throw new Error('No refresh token available');
            }

            // Use a bare axios call to avoid interceptor recursion
            const response = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken }, {
              headers: { 'Content-Type': 'application/json' },
              timeout: 10000,
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data.tokens;
            await SecureStorage.storeTokens({ accessToken, refreshToken: newRefreshToken });

            // Ensure the retried request has the new Authorization header
            const reqHeaders: any = originalRequest.headers || {};
            if (typeof reqHeaders.set === 'function') {
              reqHeaders.set('Authorization', `Bearer ${accessToken}`);
            } else {
              originalRequest.headers = { ...reqHeaders, Authorization: `Bearer ${accessToken}` } as any;
            }

            this.processQueue(null);
            return this.client(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError);
            await SecureStorage.clearTokens();
            // You can emit an event here to notify the app to redirect to login
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private processQueue(error: any) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });

    this.failedQueue = [];
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.client.get(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.client.post(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.client.put(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.client.delete(url, config);
    return response.data;
  }
}

export const apiClient = new ApiClient();