import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from "react-router-dom"; // Jangan lupa import Outlet dan Navigate
import LandingPage from "./pages/LandingPage";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import LearningPage from "./pages/LearningPage";
import CommunityPage from "./pages/CommunityPage";
import Navbar from "./component/Navbar"; 
import RankPage from "./pages/RankPage";
import CoursesPage from "./pages/CoursesPage";
import Footer from "./component/Footer";
import ScrollToTop from "./component/ScrollToTop";
import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';
import HelpCenterPage from './pages/HelpCenterPage';
import ContactPage from './pages/ContactPage';

// =========================================
// PROTECTED ROUTE
// =========================================
const ProtectedRoute = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const navigate = useNavigate();
  
  if (!isLoggedIn) {
    return (
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="bg-white rounded-[2rem] p-8 shadow-2xl text-center max-w-sm border border-slate-100">
          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6"><span className="text-4xl">🔒</span></div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Akses Terbatas</h2>
          <p className="text-slate-500 font-medium text-sm mb-8">Anda harus masuk (login) terlebih dahulu untuk mengakses halaman ini.</p>
          <div className="flex flex-col gap-3">
             <button onClick={() => navigate('/signin')} className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 transition-colors rounded-xl shadow-lg">Masuk Sekarang</button>
             <button onClick={() => navigate(-1)} className="w-full px-6 py-3.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors rounded-xl">Kembali</button>
          </div>
        </div>
      </div>
    );
  }
  return <Outlet />;
};

// =========================================
// 1. LAYOUT UTAMA (Dengan Navbar & Footer)
// =========================================
const MainLayout = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-grow">
        {/* <Outlet /> adalah tempat komponen halaman (seperti LandingPage) akan dirender */}
        <Outlet /> 
      </div>
      <Footer />
    </main>
  );
};

// =========================================
// 2. LAYOUT AUTH (Tanpa Navbar & Footer)
// =========================================
const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-grow">
        <Outlet />
      </div>
    </main>
  );
};

function App() {
  useEffect(() => {
    AOS.init({
      once: false, // Animasi hanya berjalan sekali saat di-scroll ke bawah
      mirror: true, // Tidak membalikkan animasi saat di-scroll ke atas
      offset: 50, // Muncul sedikit lebih cepat
      duration: 800, // Durasi animasi standar
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <Router>
      <ScrollToTop /> 
      
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Rute yang Dilindungi */}
          <Route element={<ProtectedRoute />}>
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/rank" element={<RankPage />} />
          </Route>
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      
    </Router>
  );
}

export default App;