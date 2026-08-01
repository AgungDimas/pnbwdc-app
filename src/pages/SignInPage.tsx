import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignInPage: React.FC = () => {
  const navigate = useNavigate();

  // Fungsi untuk mensimulasikan proses login
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    // Saat tombol ditekan, pengguna langsung diarahkan ke Ruang Belajar (Dashboard)
    navigate('/learning');
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      
      {/* =========================================
          BAGIAN KIRI: FORM LOGIN
          ========================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative">
        
        {/* Tombol Back to Home (Absolute di pojok kiri atas) */}
        <Link to="/" className="absolute top-8 left-8 sm:left-16 md:left-24 xl:left-32 text-sm font-bold text-slate-400 hover:text-[#007074] transition-colors flex items-center gap-2">
          <span>←</span> Back to Home
        </Link>

        <div className="max-w-md w-full mx-auto mt-20 lg:mt-0">
          {/* Header Form */}
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#003B40] mb-3">Welcome back! 👋</h1>
            <p className="text-slate-500 font-medium">Please enter your details to sign in to your account.</p>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSignIn} className="space-y-6">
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
                placeholder="Enter your password" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-teal-900/10 outline-none transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>

            {/* Fitur Ekstra (Remember Me & Forgot Password) */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074] cursor-pointer" />
                <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm font-bold text-[#007074] hover:text-[#005C60] transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit" 
              className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98] flex justify-center items-center gap-2"
            >
              Sign In <span>→</span>
            </button>
          </form>

          {/* Link ke Halaman Sign Up */}
          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-slate-500">
              Don't have an account?{' '}
              <Link to="/signup" className="font-bold text-[#007074] hover:text-[#005C60] transition-colors">
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          BAGIAN KANAN: VISUAL BRANDING (Desktop Only)
          ========================================= */}
      <div className="hidden lg:flex w-1/2 bg-[#007074] relative items-center justify-center overflow-hidden">
        
        {/* Ornamen Latar Belakang Geometris */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-teal-600 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-cyan-400 rounded-full blur-3xl opacity-30"></div>

        {/* Konten Promosi */}
        <div className="relative z-10 text-center px-12 text-white max-w-lg">
          <div className="text-7xl mb-8 drop-shadow-2xl animate-bounce" style={{ animationDuration: '3s' }}>🌍</div>
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">Master Any Language,<br/>Connect with the World.</h2>
          <p className="text-teal-100 text-lg font-medium leading-relaxed">
            Join millions of learners in the most interactive global community. Start your journey to fluency today.
          </p>
          
          {/* Elemen Testimonial / Social Proof */}
          <div className="mt-12 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-left flex items-start gap-4 transform hover:-translate-y-1 transition-transform cursor-default">
            <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center text-xl flex-shrink-0 shadow-inner">💬</div>
            <div>
              <h4 className="font-bold text-white mb-1">"The best language platform!"</h4>
              <p className="text-sm text-teal-100">Simulasi percakapan berbasis AI ini sangat membantu saya mempersiapkan pertukaran pelajar ke Tokyo.</p>
            </div>
          </div>
        </div>
        
      </div>
      
    </div>
  );
};

export default SignInPage;