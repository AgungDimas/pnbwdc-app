import AOS from 'aos';
import 'aos/dist/aos.css';
import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { HLEProvider } from './context/HLEProvider';
import { useHLE } from './context/hleContextDef';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import MobileBottomNav from './component/MobileBottomNav';
import ScrollToTop from './component/ScrollToTop';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const SignUpPage = lazy(() => import('./pages/SignUpPage'));
const SignInPage = lazy(() => import('./pages/SignInPage'));
const LearningPage = lazy(() => import('./pages/LearningPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const RankPage = lazy(() => import('./pages/RankPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const HelpCenterPage = lazy(() => import('./pages/HelpCenterPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const PageLoadingFallback = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 pt-24">
    <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-100 flex items-center justify-center animate-pulse shadow-sm">
      <div className="w-6 h-6 border-3 border-[#007074] border-t-transparent rounded-full animate-spin" />
    </div>
    <p className="text-xs font-extrabold text-slate-400 tracking-wider uppercase">Loading Hennesey...</p>
  </div>
);

const ProtectedRoute = () => {
  const { isLoggedIn } = useHLE();
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (!isLoggedIn) {
    return (
      <div className="flex-grow flex items-center justify-center p-4 pt-28 pb-20">
        <div className="bg-white rounded-[2rem] p-8 shadow-2xl text-center max-w-sm border border-slate-100">
          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🔒</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{t('login_required_title')}</h2>
          <p className="text-slate-500 font-medium text-sm mb-8">{t('login_required_desc')}</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/signin')}
              className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 transition-colors rounded-xl shadow-lg"
            >
              {t('login_now')}
            </button>
            <button
              onClick={() => navigate(-1)}
              className="w-full px-6 py-3.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors rounded-xl"
            >
              {t('later_btn')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  return <Outlet />;
};

const MainLayout = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <Suspense fallback={<PageLoadingFallback />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
      <MobileBottomNav />
    </main>
  );
};

const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-grow">
        <Suspense fallback={<PageLoadingFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </main>
  );
};

function App() {
  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
      offset: 50,
      duration: 800,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <HLEProvider>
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
    </HLEProvider>
  );
}

export default App;
