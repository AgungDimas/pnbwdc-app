import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- DUMMY DATA ---
const categories = ["Popular", "New Releases", "Business", "Travel & Culture", "Grammar Focused"];

const courses = [
  {
    id: 1,
    title: "Conversational French for Beginners",
    instructor: "Prof. Amélie Roche",
    rating: 4.8,
    reviews: "10.4k students",
    price: "$49.99",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80",
    badge: "Bestseller",
    badgeColor: "bg-cyan-100 text-cyan-800"
  },
  {
    id: 2,
    title: "Advanced Business Japanese",
    instructor: "Kenji Tanaka",
    rating: 5.0,
    reviews: "3.1k students",
    price: "$74.99",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=500&q=80",
    badge: null
  },
  {
    id: 3,
    title: "Spanish for Travelers: Essentials",
    instructor: "Elena Garcia",
    rating: 4.2,
    reviews: "18k students",
    price: "Free",
    image: "https://images.unsplash.com/photo-1539037116277-4db20202d03e?auto=format&fit=crop&w=500&q=80",
    badge: "Free",
    badgeColor: "bg-orange-100 text-orange-800"
  },
  {
    id: 4,
    title: "German B1: Intermediate Mastery",
    instructor: "Dr. Hans Weber",
    rating: 4.6,
    reviews: "6.2k students",
    price: "$59.99",
    image: "https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=500&q=80",
    badge: null
  },
  {
    id: 5,
    title: "Everyday Korean: Level 1",
    instructor: "Ji-won Kim",
    rating: 4.9,
    reviews: "16.7k students",
    price: "$39.99",
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=500&q=80",
    badge: null
  }
];

const CoursesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Popular");

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        
        {/* =========================================
            HERO SECTION
            ========================================= */}
        <div className="bg-[#007074] rounded-[2rem] p-8 md:p-12 mb-10 text-white relative overflow-hidden">
          {/* Ornamen Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-600 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">Master a New Language</h1>
            <p className="text-teal-100 mb-8 font-medium text-sm md:text-base">
              Join 5 million learners worldwide. Expert-led courses designed for real-world fluency and cultural mastery.
            </p>
            
            {/* Search Bar */}
            <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 w-full max-w-xl shadow-lg">
              <div className="pl-3 pr-2 text-white/70">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
              <input 
                type="text" 
                placeholder="What do you want to learn today?" 
                className="w-full bg-transparent border-none text-white placeholder-white/70 outline-none px-2 text-sm"
              />
              <button className="bg-orange-400 hover:bg-orange-500 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-colors shadow-sm ml-2 whitespace-nowrap">
                Explore Now
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* =========================================
              LEFT SIDEBAR (FILTERS)
              ========================================= */}
          <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-8">
            
            {/* Difficulty Filter */}
            <div>
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Difficulty</h3>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074]" />
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Beginner</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074]" />
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Intermediate</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074]" />
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Advanced</span>
                </label>
              </div>
            </div>

            {/* Languages Filter */}
            <div>
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Languages</h3>
              <div className="flex flex-col gap-3">
                {['Spanish', 'French', 'Japanese', 'German', 'Korean'].map((lang, idx) => (
                  <label key={lang} className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="language" defaultChecked={idx === 0} className="w-4 h-4 border-slate-300 text-[#007074] focus:ring-[#007074]" />
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{lang}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Promo Box */}
            <div className="bg-slate-100 rounded-[1.5rem] p-6 border border-slate-200 mt-4 text-center shadow-inner">
              <h4 className="font-extrabold text-slate-800 text-sm mb-2">Want a custom plan?</h4>
              <p className="text-xs text-slate-500 mb-4 font-medium leading-relaxed">Take our quick placement test to find your perfect starting point.</p>
              <button className="w-full bg-white text-[#007074] border border-slate-200 font-bold py-2.5 rounded-xl text-xs hover:bg-slate-50 transition-colors shadow-sm">
                Start Test
              </button>
            </div>
          </aside>

          {/* =========================================
              MAIN CONTENT (COURSE GRID)
              ========================================= */}
          <main className="flex-1">
            
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
                    activeCategory === cat 
                      ? "bg-[#007074] text-white border-transparent" 
                      : "bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col">
                  {/* Thumbnail */}
                  <div className="relative h-40 overflow-hidden bg-slate-200">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {course.badge && (
                      <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${course.badgeColor}`}>
                        {course.badge}
                      </span>
                    )}
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-extrabold text-slate-800 text-sm leading-snug mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-1.5">
                      <span className="text-slate-300">👤</span> {course.instructor}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      <div className="flex text-orange-400 text-[10px]">
                        ★★★★★
                      </div>
                      <span className="text-xs font-extrabold text-slate-700 ml-1">{course.rating}</span>
                      <span className="text-[10px] text-slate-400 font-medium">({course.reviews})</span>
                    </div>
                    
                    {/* Price & Action */}
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                      <span className={`font-extrabold text-lg ${course.price === 'Free' ? 'text-orange-500' : 'text-slate-800'}`}>
                        {course.price}
                      </span>
                      <button className="w-10 h-10 rounded-xl bg-cyan-400 hover:bg-cyan-500 text-white flex items-center justify-center transition-colors shadow-sm shadow-cyan-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Special CTA Card */}
              <div className="bg-indigo-600 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4 mx-auto text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                  </div>
                  <h3 className="font-extrabold text-white text-lg mb-2">Can't find what you're looking for?</h3>
                  <p className="text-indigo-200 text-xs font-medium leading-relaxed mb-6">
                    Suggest a language or request a specific course topic from our global instructors.
                  </p>
                  <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-md">
                    Request Course
                  </button>
                </div>
              </div>

            </div>

            {/* =========================================
                PAGINATION
                ========================================= */}
            <div className="flex justify-center items-center gap-2 mt-12">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 bg-slate-100 hover:bg-slate-200 transition-colors font-bold text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white bg-[#007074] shadow-md font-bold text-sm">1</button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors font-bold text-sm">2</button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors font-bold text-sm">3</button>
              <span className="text-slate-400">...</span>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors font-bold text-sm">12</button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 bg-slate-100 hover:bg-slate-200 transition-colors font-bold text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;