import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Efek ini akan berjalan setiap kali URL (pathname) berubah
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // Komponen ini tidak menampilkan UI apapun (invisible)
};

export default ScrollToTop;