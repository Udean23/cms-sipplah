import type { IAuthService, AuthResponse } from '../api/AuthService';
import { DUMMY_USERS } from './users';

export class MockAuthService implements IAuthService {
  async login(email: string, password: string): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!email) {
      return { success: false, message: 'Alamat email wajib diisi.' };
    }
    if (!password) {
      return { success: false, message: 'Kata sandi wajib diisi.' };
    }

    const matchingUser = DUMMY_USERS.find(
      (user) => user.email === email && user.password === password,
    );

    if (matchingUser) {
      return {
        success: true,
        message: 'Login berhasil! Selamat datang kembali.',
        user: {
          email: matchingUser.email,
          role: matchingUser.role,
          name: matchingUser.name,
        },
      };
    }

    return {
      success: false,
      message: 'Alamat email atau kata sandi Anda salah. Silakan coba lagi.',
    };
  }
}
