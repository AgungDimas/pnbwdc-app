import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-dark flex items-center gap-2">
              <span className="text-3xl">🌍</span>
              GlobalComm
            </Link>
          </div>

          {/* Menu Tengah */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-slate-600 hover:text-primary transition-colors">Beranda</Link>
            <Link to="/learning" className="text-slate-600 hover:text-primary transition-colors">Ruang Belajar</Link>
            <Link to="/community" className="text-slate-600 hover:text-primary transition-colors">Komunitas</Link>
          </div>

          {/* Tombol Auth */}
          <div className="flex items-center space-x-4">
            <Link to="/signin" className="text-primary-dark font-medium hover:text-primary transition-colors">
              Masuk
            </Link>
            <Link to="/signup" className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg">
              Daftar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;