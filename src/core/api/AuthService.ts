import { apiClient } from './apiClient';

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    email: string;
    role: string;
    name: string;
  };
}

export interface IAuthService {
  login(email: string, password: string): Promise<AuthResponse>;
}

export class RealAuthService implements IAuthService {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/login', { email, password });
      if (response.success && response.token) {
        sessionStorage.setItem('token', response.token);
        sessionStorage.setItem('user', JSON.stringify(response.user));
      }
      return response;
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Alamat email atau kata sandi Anda salah. Silakan coba lagi.'
      };
    }
  }
}
