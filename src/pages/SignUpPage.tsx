import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();

  // Fungsi untuk mensimulasikan proses pendaftaran
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Setelah mendaftar, langsung arahkan pengguna ke Dashboard (Learning Page)
    navigate('/learning');
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      
      {/* =========================================
          BAGIAN KIRI: FORM REGISTER
          ========================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative py-12">

        <div className="max-w-md w-full mx-auto mt-12 lg:mt-0">
          <div className="mb-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Logo Brand */}
            <Link to="/signup" className="inline-block mb-6 hover:opacity-80 transition-opacity">
              <img 
                src="./src/assets/images/HLE_Logo.png" 
                alt="Hennesey Learning Education" 
                className="h-18 sm:h-20 w-auto object-contain drop-shadow-sm" 
              />
            </Link>

            <p className="text-slate-500 font-medium">
              Create your free account and start your language journey.
            </p>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your full name" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-teal-900/10 outline-none transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-teal-900/10 outline-none transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <input 
                type="password" 
                placeholder="Create a strong password" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-teal-900/10 outline-none transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>

            {/* Checkbox Syarat & Ketentuan */}
            <div className="flex items-start gap-3 mt-2">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074] cursor-pointer" 
                required 
              />
              <label htmlFor="terms" className="text-sm font-medium text-slate-500 leading-relaxed cursor-pointer">
                I agree to the <a href="#" className="font-bold text-[#007074] hover:underline">Terms of Service</a> and <a href="#" className="font-bold text-[#007074] hover:underline">Privacy Policy</a>.
              </label>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit" 
              className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98] flex justify-center items-center gap-2 mt-4"
            >
              Create Account <span>→</span>
            </button>
          </form>
          {/* Link ke Halaman Sign In */}
          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-slate-500">
              Already have an account?{' '}
              <Link to="/signin" className="font-bold text-[#007074] hover:text-[#005C60] transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          BAGIAN KANAN: VISUAL BRANDING (Desktop Only)
          ========================================= */}
      <div className="hidden lg:flex w-1/2 bg-[#003B40] relative items-center justify-center overflow-hidden">
        
        {/* Ornamen Latar Belakang (Pola Kotak) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 2px, transparent 2px), linear-gradient(90deg, #ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#007074] rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-orange-500 rounded-full blur-3xl opacity-20"></div>

        {/* Konten Promosi */}
        <div className="relative z-10 text-center px-12 text-white max-w-lg">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center text-5xl shadow-2xl border border-white/20 transform rotate-12 hover:rotate-0 transition-transform duration-500">
              🚀
            </div>
          </div>
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">Unlock Your Global<br/>Potential.</h2>
          <p className="text-teal-100 text-lg font-medium leading-relaxed mb-10">
            Get access to native speakers, structured courses, and an AI tutor available 24/7.
          </p>
          
          {/* Fitur Grid Bawah */}
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl transform hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🤖</div>
              <h4 className="font-bold text-sm">Smart AI Tutors</h4>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl transform hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🏆</div>
              <h4 className="font-bold text-sm">Gamified Learning</h4>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl transform hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">👥</div>
              <h4 className="font-bold text-sm">Global Forums</h4>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl transform hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">📜</div>
              <h4 className="font-bold text-sm">Certifications</h4>
            </div>
          </div>
        </div>
        
      </div>
      
    </div>
  );
};

export default SignUpPage;
