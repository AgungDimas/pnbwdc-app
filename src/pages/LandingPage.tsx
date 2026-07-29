import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-[#FAFAFB] min-h-screen pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Kolom Kiri - Teks */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-bold text-xs uppercase tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              New: AI Language Partners
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold text-[#003B40] leading-[1.1] mb-6">
              Master Any <br /> Language, Connect <br /> with the World.
            </h1>
            
            <p className="text-lg text-slate-500 mb-8 max-w-lg leading-relaxed">
              Join millions learning through immersion and community. Experience language learning redefined for the modern digital campus.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/learning" className="bg-[#007074] hover:bg-[#005C60] text-white px-8 py-4 rounded-full font-bold transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2 shadow-lg shadow-teal-900/20">
                Start Learning for Free <span>→</span>
              </Link>
              <Link to="/courses" className="text-[#007074] font-bold hover:text-[#005C60] transition-colors">
                View Syllabus
              </Link>
            </div>
          </div>

          {/* Kolom Kanan - Visual Globe Card */}
          <div className="relative">
            <div className="bg-white rounded-[2rem] p-4 shadow-xl border border-slate-100 relative">
              {/* Badge Streak */}
              <div className="absolute -top-4 left-6 bg-orange-100 border border-orange-200 text-orange-700 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-sm z-10">
                <span className="text-lg">🔥</span> Streak Bonus!
              </div>
              
              {/* Placeholder Globe 3D */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-[1.5rem] h-[350px] w-full flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #007074 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="text-9xl relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700 cursor-pointer">
                  🌍
                </div>
              </div>

              {/* Badge Bawah Kanan */}
              <div className="absolute -bottom-4 right-6 bg-white border border-slate-100 shadow-lg rounded-2xl p-3 flex items-center gap-3 z-10">
                <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center text-xl">💬</div>
                <div>
                  <p className="text-xs text-slate-500 font-bold">Tokyo, Japan</p>
                  <p className="text-sm font-extrabold text-slate-800">New Message</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURES SECTION */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#003B40] mb-4">Why choose Global Community?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Our unique approach combines cutting-edge AI with genuine human connection to accelerate your fluency.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feature Card 1 */}
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100 relative overflow-hidden group">
              <div className="w-14 h-14 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-2xl mb-6">🤖</div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-3">Conversation AI</h3>
              <p className="text-slate-500 mb-8 max-w-sm">Practice speaking anytime with our responsive AI tutors. Get instant feedback on pronunciation and grammar in a zero-pressure environment.</p>
              <Link to="/learning" className="text-[#007074] font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                Try AI Conversation <span>→</span>
              </Link>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyan-50 rounded-full opacity-50"></div>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center text-2xl mb-6">👥</div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-3">Global Community</h3>
              <p className="text-slate-500 mb-8 max-w-sm">Connect with native speakers and fellow learners in moderated study rooms.</p>
              <div className="flex -space-x-4 mt-auto pt-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-sm">👨‍</div>
                <div className="w-10 h-10 rounded-full bg-slate-300 border-2 border-white flex items-center justify-center text-sm">👩‍</div>
                <div className="w-10 h-10 rounded-full bg-slate-400 border-2 border-white flex items-center justify-center text-sm text-white">+5</div>
              </div>
            </div>
          </div>
        </div>

        {/* BANNER SECTION */}
        <div className="mt-16 bg-[#007074] rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
          <div className="relative z-10 max-w-lg mb-8 md:mb-0">
            <div className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wide mb-4 backdrop-blur-sm">
              🎓 Official Certification
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-4">Certified Courses</h2>
            <p className="text-teal-100">Follow structured curriculums designed by linguistic experts. Earn globally recognized certificates upon completion.</p>
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full md:w-72 shadow-2xl">
             <div className="w-full h-4 bg-white/30 rounded-full mb-3"></div>
             <div className="w-3/4 h-4 bg-white/30 rounded-full mb-6"></div>
             <div className="w-8 h-8 bg-orange-400 rounded-full absolute -bottom-4 -right-4 flex items-center justify-center text-white font-bold border-4 border-[#007074]">✓</div>
          </div>
        </div>

        {/* STATS SECTION */}
        <div className="mt-20 border-t border-slate-200 pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-[#003B40] mb-2">40+</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Languages</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-[#003B40] mb-2">2M+</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Learners</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-[#003B40] mb-2">4.9</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">App Store Rating</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-[#003B40] mb-2">1B+</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Lessons Completed</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;