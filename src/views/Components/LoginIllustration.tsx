import React from 'react';
import illustrationImg from '../../assets/loginpage.png';

export const LoginIllustration: React.FC = () => {
  return (
    <div className="relative hidden lg:flex flex-col w-1/2 min-h-screen bg-brand-500 text-white overflow-visible shadow-2xl">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-36 -left-36 w-[28rem] h-[28rem] rounded-full bg-white/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6 text-left p-12 max-w-300">
        <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight">
          Sistem Informasi
          <br />
          <span className="text-brand-200">Pencatatan Pelanggaran Sekolah</span>
        </h1>
        <p className="text-base font-normal leading-relaxed text-white/80 max-w-md">
          Platform digital terintegrasi untuk mencatat, mengelola, dan memantau
          kedisiplinan siswa secara profesional, efisien, dan transparan dalam
          lingkungan pendidikan.
        </p>
      </div>

      <div className="relative z-10 flex-1 w-full overflow-visible mt-8">
        <img
          src={illustrationImg}
          alt="SIPP Sekolah Illustration"
          className="absolute inset-x-0 -top-16 w-full h-[120%] object-cover object-top"
        />
      </div>
    </div>
  );
};

export default LoginIllustration;