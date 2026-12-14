import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useHLE } from '../context/hleContextDef';

const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useHLE();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    navigate('/learning');
  };

  const handleDemoSignIn = () => {
    loginAsDemo();
    navigate('/learning');
  };

  return (
    <div className="min-h-screen flex font-sans bg-white selection:bg-cyan-200 selection:text-cyan-900">
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          @keyframes orbit1 {
            0% { transform: rotate(0deg) translateY(-35px) rotate(0deg); }
            100% { transform: rotate(360deg) translateY(-35px) rotate(-360deg); }
          }
          @keyframes orbit2 {
            0% { transform: rotate(120deg) translateY(-45px) rotate(-120deg); }
            100% { transform: rotate(480deg) translateY(-45px) rotate(-480deg); }
          }
          @keyframes orbit3 {
            0% { transform: rotate(240deg) translateY(-30px) rotate(-240deg); }
            100% { transform: rotate(600deg) translateY(-30px) rotate(-600deg); }
          }
          .orbit-1 { animation: orbit1 4s linear infinite; position: absolute; }
          .orbit-2 { animation: orbit2 6s linear infinite; position: absolute; }
          .orbit-3 { animation: orbit3 5s linear infinite; position: absolute; }
        `}
      </style>

      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative flex items-center justify-center lg:justify-start mb-6 w-full h-24">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 bg-cyan-100 rounded-full blur-xl opacity-60 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full orbit-1 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <div className="w-1.5 h-1.5 bg-teal-500 rounded-full orbit-2 shadow-[0_0_6px_rgba(20,184,166,0.8)]" />
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full orbit-3 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </div>
                <img
                  src="/images/HLE_Logo.png"
                  alt="Hennesey Logo"
                  className="relative z-10 w-16 h-16 object-contain drop-shadow-md animate-float"
                  style={{ animationDuration: '4s' }}
                />
              </div>
            </div>

            <h2 className="text-3xl font-extrabold text-[#003B40] mb-2">Welcome Back</h2>
            <p className="text-slate-500 font-medium">Please enter your details to log in to your Hennesey account.</p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@email.com"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074] cursor-pointer" />
                <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors select-none">Remember Me</span>
              </label>
              <Link to="/help" className="text-xs font-extrabold text-[#007074] hover:text-[#005C60] transition-colors">
                Need Help?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-extrabold py-4 rounded-2xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98] flex justify-center items-center gap-2"
            >
              Sign In Now <span>→</span>
            </button>

            <button
              type="button"
              onClick={handleDemoSignIn}
              className="w-full bg-cyan-50 hover:bg-cyan-100 text-[#007074] border border-cyan-200 font-extrabold py-3.5 rounded-2xl transition-all active:scale-[0.98] text-sm"
            >
              ⚡ Quick Demo Sign In (Agung Dimas)
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-slate-100">
            <p className="text-sm font-medium text-slate-500">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="font-extrabold text-[#007074] hover:text-[#005C60] transition-colors underline underline-offset-4 decoration-cyan-200 hover:decoration-[#007074]">
                Sign Up here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex w-1/2 bg-[#003B40] relative items-center justify-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 2px, transparent 2px), linear-gradient(90deg, #ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#007074] rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-cyan-600 rounded-full blur-3xl opacity-30 pointer-events-none" />

        <div className="relative z-10 text-center px-12 text-white max-w-lg">
          <div className="flex justify-center mb-10">
            <div className="w-28 h-28 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center shadow-2xl border border-white/20 transform rotate-12 animate-float">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 bg-cyan-100 rounded-full blur-xl opacity-60 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full orbit-1 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <div className="w-1.5 h-1.5 bg-teal-500 rounded-full orbit-2 shadow-[0_0_6px_rgba(20,184,166,0.8)]" />
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full orbit-3 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </div>
                <img
                  src="/images/HLE_Logo.png"
                  alt="Hennesey Logo"
                  className="relative z-10 w-16 h-16 object-contain drop-shadow-md animate-float"
                  style={{ animationDuration: '4s' }}
                />
              </div>
            </div>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight drop-shadow-md">
            Connecting With The<br />World Through Language.
          </h2>

          <p className="text-teal-50/80 text-lg font-medium leading-relaxed mb-12">
            Continue your learning progress and collect more Energy Points (⚡) to advance to the Diamond League this week.
          </p>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] text-left flex items-start gap-5 transform hover:-translate-y-2 transition-all cursor-default shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner border border-orange-300/50">
              <ChatIcon />
            </div>
            <div>
              <h4 className="font-extrabold text-white mb-1">&ldquo;The best learning platform!&rdquo;</h4>
              <p className="text-sm text-cyan-100/80 font-medium leading-relaxed">
                This AI-based conversation simulation really helped me prepare for job interviews at international companies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
