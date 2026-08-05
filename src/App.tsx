import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import LearningPage from "./pages/LearningPage";
import CommunityPage from "./pages/CommunityPage";
import Navbar from "./component/Navbar"; 
import RankPage from "./pages/RankPage";
import CoursesPage from "./pages/CoursesPage";
import Footer from "./component/Footer";
import ScrollToTop from "./component/ScrollToTop"; // 1. Import komponen baru

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* 2. Letakkan di dalam Router, di atas Navbar */}
      <Navbar />
      
      {/* Tambahan flex & flex-col agar footer selalu di bawah */}
      <main className="min-h-screen bg-background flex flex-col">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/rank" element={<RankPage />} />
            <Route path="/courses" element={<CoursesPage />} />
          </Routes>
        </div>
        <Footer />
      </main>
    </Router>
  );
}

export default App;