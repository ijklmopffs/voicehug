import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import BookCallPage from './pages/BookCallPage';
import ManageBookingPage from './pages/ManageBookingPage';
import ContactPage from './pages/ContactPage';

const VALID_PAGES = new Set([
  'home',
  'about',
  'services',
  'book',
  'manage',
  'contact',
]);

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [bookingPreset, setBookingPreset] = useState({
    occasionId: 'birthday',
    callTypeId: 'special',
  });
  const [manageRefCode, setManageRefCode] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_PAGES.has(next)) {
        setPage(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target) => {
    const safeTarget = VALID_PAGES.has(target) ? target : 'home';
    setPage(safeTarget);
    if (window.location.hash !== `#${safeTarget}`) {
      window.location.hash = safeTarget;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartBooking = (preset = {}) => {
    setBookingPreset({
      occasionId: preset.occasionId || 'birthday',
      callTypeId: preset.callTypeId || 'special',
    });
    navigate('book');
  };

  const handleOpenManage = (refCode = '') => {
    setManageRefCode(refCode);
    navigate('manage');
  };

  return (
    <>
      <Navbar currentPage={page} onNavigate={navigate} />

      <main style={{ flex: 1 }}>
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onStartBooking={handleStartBooking}
          />
        )}
        {page === 'about' && (
          <AboutPage onStartBooking={handleStartBooking} />
        )}
        {page === 'services' && (
          <ServicesPage onStartBooking={handleStartBooking} />
        )}
        {page === 'book' && (
          <BookCallPage
            key={`${bookingPreset.occasionId}-${bookingPreset.callTypeId}`}
            initialOccasionId={bookingPreset.occasionId}
            initialCallTypeId={bookingPreset.callTypeId}
            onOpenManage={handleOpenManage}
          />
        )}
        {page === 'manage' && (
          <ManageBookingPage
            key={manageRefCode || 'manage-default'}
            initialRefCode={manageRefCode}
            onStartBooking={handleStartBooking}
          />
        )}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </>
  );
}
