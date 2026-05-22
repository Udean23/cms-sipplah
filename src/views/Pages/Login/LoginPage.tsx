import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LoginIllustration } from '../../Components/LoginIllustration';
import { InputField } from '../../Components/InputField';
import { Button } from '../../Components/Button';
import { Alert } from '../../Components/Alert';
import { useLoginForm } from '../../../core/hooks/useLoginForm';
import { MockAuthService } from '../../../core/dummy/MockAuthService';

const authService = new MockAuthService();

export const LoginPage = () => {
  const navigate = useNavigate();

  const {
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
  } = useLoginForm({
    authService,
    onSuccess: (response) => {
      sessionStorage.setItem('user', JSON.stringify(response.user));
      navigate('/dashboard');
    },
  });

  return (
    <div className="h-screen w-full flex bg-[#fafafa] font-sans overflow-hidden">
      <LoginIllustration />
      <div className="flex-1 flex h-full flex-col justify-center items-center px-6 py-12 lg:px-16 w-full lg:w-[52%] overflow-hidden">
        <div className="w-full max-w-[420px] flex flex-col gap-8 animate-fadeIn">
          <div className="text-left space-y-2.5">
            <h2 className="text-3xl lg:text-[34px] font-extrabold font-display text-slate-900 tracking-tight leading-none">
              Selamat Datang
            </h2>
            <p className="text-[14px] leading-relaxed text-slate-500 font-medium">
              Silakan masuk menggunakan akun administrator Anda untuk mengelola data sekolah.
            </p>
          </div>
          <Alert
            title="Peringatan Keamanan"
            message="Halaman ini hanya untuk penggunaan internal administrator. Segala upaya akses ilegal akan tercatat dalam log sistem dan dapat ditindaklanjuti secara hukum."
            icon={ShieldAlert}
            variant="warning"
          />
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Gunakan akun dummy: <span className="font-semibold text-slate-900">admin@sekolah.sch.id</span> / <span className="font-semibold text-slate-900">password123</span>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            {generalError && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-left">
                <ShieldAlert size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-semibold text-red-500 leading-normal">
                  {generalError}
                </span>
              </div>
            )}
            <InputField
              label="Alamat Email"
              type="email"
              placeholder="admin@sekolah.sch.id"
              value={email}
              onChange={handleEmailChange}
              error={validationErrors.email}
              icon={Mail}
              disabled={isLoading}
              required
            />
            <InputField
              label="Kata Sandi"
              type={showPassword ? 'text' : 'password'}
              placeholder="password123"
              value={password}
              onChange={handlePasswordChange}
              error={validationErrors.password}
              icon={Lock}
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={toggleShowPassword}
              disabled={isLoading}
              required
            />
            <div className="pt-2">
              <Button
                type="submit"
                isLoading={isLoading}
                icon={ArrowRight}
                iconPosition="right"
              >
                Masuk ke Dashboard
              </Button>
            </div>
          </form>
        </div>
        <div className="relative z-10 text-left mt-5 text-sm font-medium text-black/60 tracking-wider px-12">
          <span>© 2026 SIPP Sekolah</span>
          <span className="mx-2">•</span>
          <span>v2.0.0</span>
          <span className="mx-2">•</span>
          <span>Layanan Administrasi Digital</span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
