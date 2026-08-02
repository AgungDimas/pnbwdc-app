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
        
        {/* Tombol Back to Home */}
        <Link to="/" className="absolute top-8 left-8 sm:left-16 md:left-24 xl:left-32 text-sm font-bold text-slate-400 hover:text-[#007074] transition-colors flex items-center gap-2">
          <span>←</span> Back to Home
        </Link>

        <div className="max-w-md w-full mx-auto mt-12 lg:mt-0">
          {/* Header Form */}
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#003B40] mb-3">Join us today! 🚀</h1>
            <p className="text-slate-500 font-medium">Create your free account and start your language journey.</p>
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
