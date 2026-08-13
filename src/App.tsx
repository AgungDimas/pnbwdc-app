import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom"; // Jangan lupa import Outlet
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
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/rank" element={<RankPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/contact" element={<ContactPage />} />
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