import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import type { IAuthService } from '../api/AuthService';

export interface UseLoginFormProps {
  authService: IAuthService;
  onSuccess?: (response: any) => void;
}

export function useLoginForm({ authService, onSuccess }: UseLoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const validateField = (name: 'email' | 'password', value: string) => {
    const errors = { ...validationErrors };

    if (name === 'email') {
      if (!value) {
        errors.email = 'Alamat email wajib diisi.';
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        errors.email = 'Format email tidak valid (contoh: nama@domain.com).';
      } else {
        delete errors.email;
      }
    }

    if (name === 'password') {
      if (!value) {
        errors.password = 'Kata sandi wajib diisi.';
      } else if (value.length < 6) {
        errors.password = 'Kata sandi harus minimal 6 karakter.';
      } else {
        delete errors.password;
      }
    }

    setValidationErrors(errors);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setGeneralError(null);
    validateField('email', value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setGeneralError(null);
    validateField('password', value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGeneralError(null);

    const errors: { email?: string; password?: string } = {};
    if (!email) {
      errors.email = 'Alamat email wajib diisi.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Format email tidak valid.';
    }

    if (!password) {
      errors.password = 'Kata sandi wajib diisi.';
    } else if (password.length < 6) {
      errors.password = 'Kata sandi harus minimal 6 karakter.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      if (response.success) {
        if (onSuccess) {
          onSuccess(response);
        }
      } else {
        setGeneralError(response.message);
      }
    } catch (err) {
      setGeneralError('Terjadi kesalahan koneksi. Silakan coba beberapa saat lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    password,
    showPassword,
    isLoading,
    generalError,
    validationErrors,
    handleEmailChange,
    handlePasswordChange,
    toggleShowPassword,
    handleSubmit,
  };
}
