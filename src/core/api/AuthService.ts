export interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    email: string;
    role: string;
    name: string;
  };
}

export interface IAuthService {
  login(email: string, password: string): Promise<AuthResponse>;
}
