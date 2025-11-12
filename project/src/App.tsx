import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import DigitalShop from './components/DigitalShop';
import CAN2025Packs from './components/CAN2025Packs';
import PriceCalculator from './components/PriceCalculator';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import LegalNotice from './pages/LegalNotice';
import TermsOfSale from './pages/TermsOfSale';
import TermsOfUse from './pages/TermsOfUse';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import DPA from './pages/DPA';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import Shop from './pages/Shop';
import Checkout from './pages/Checkout';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const cleanHash = hash.split('?')[0];
      setCurrentPage(cleanHash || hash);
    } else {
      const path = window.location.pathname;
      if (path === '/legal-notice') setCurrentPage('legal-notice');
      else if (path === '/terms-of-sale') setCurrentPage('terms-of-sale');
      else if (path === '/terms-of-use') setCurrentPage('terms-of-use');
      else if (path === '/privacy') setCurrentPage('privacy');
      else if (path === '/cookies') setCurrentPage('cookies');
      else if (path === '/dpa') setCurrentPage('dpa');
      else setCurrentPage('home');
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1);
      if (newHash) {
        const cleanHash = newHash.split('?')[0];
        const isServiceLink = cleanHash.startsWith('service-');
        const isScrollSection = ['shop', 'can2025', 'calculator'].includes(cleanHash);

        if (isServiceLink) {
          setCurrentPage('home');
          setTimeout(() => {
            const serviceId = cleanHash.replace('service-', '');
            const element = document.getElementById(serviceId);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 100);
        } else if (isScrollSection) {
          setCurrentPage('home');
          setTimeout(() => {
            const element = document.getElementById(cleanHash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 100);
        } else {
          setCurrentPage(cleanHash || newHash);
        }
      } else {
        setCurrentPage('home');
      }
    };

    const handlePopState = () => {
      const newPath = window.location.pathname;
      if (newPath === '/legal-notice') setCurrentPage('legal-notice');
      else if (newPath === '/terms-of-sale') setCurrentPage('terms-of-sale');
      else if (newPath === '/terms-of-use') setCurrentPage('terms-of-use');
      else if (newPath === '/privacy') setCurrentPage('privacy');
      else if (newPath === '/cookies') setCurrentPage('cookies');
      else if (newPath === '/dpa') setCurrentPage('dpa');
      else setCurrentPage('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.href) {
        const url = new URL(anchor.href);
        if (url.origin === window.location.origin) {
          const path = url.pathname;
          if (path === '/legal-notice' || path === '/terms-of-sale' || path === '/terms-of-use' ||
              path === '/privacy' || path === '/cookies' || path === '/dpa') {
            e.preventDefault();
            window.history.pushState({}, '', path);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (path === '/legal-notice') setCurrentPage('legal-notice');
            else if (path === '/terms-of-sale') setCurrentPage('terms-of-sale');
            else if (path === '/terms-of-use') setCurrentPage('terms-of-use');
            else if (path === '/privacy') setCurrentPage('privacy');
            else if (path === '/cookies') setCurrentPage('cookies');
            else if (path === '/dpa') setCurrentPage('dpa');
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'legal-notice':
        return (
          <>
            <Navbar />
            <LegalNotice />
            <Footer />
          </>
        );
      case 'terms-of-sale':
        return (
          <>
            <Navbar />
            <TermsOfSale />
            <Footer />
          </>
        );
      case 'terms-of-use':
        return (
          <>
            <Navbar />
            <TermsOfUse />
            <Footer />
          </>
        );
      case 'privacy':
        return (
          <>
            <Navbar />
            <PrivacyPolicy />
            <Footer />
          </>
        );
      case 'cookies':
        return (
          <>
            <Navbar />
            <CookiePolicy />
            <Footer />
          </>
        );
      case 'dpa':
        return (
          <>
            <Navbar />
            <DPA />
            <Footer />
          </>
        );
      case 'login':
        return (
          <>
            <Navbar />
            <Login />
            <Footer />
          </>
        );
      case 'signup':
        return (
          <>
            <Navbar />
            <Signup />
            <Footer />
          </>
        );
      case 'dashboard':
        return (
          <>
            <Navbar />
            <Dashboard />
            <Footer />
          </>
        );
      case 'contact':
        return (
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        );
      case 'shop':
      case 'all-products':
        return (
          <>
            <Navbar />
            <Shop />
            <Footer />
          </>
        );
      case 'checkout':
        return (
          <>
            <Navbar />
            <Checkout />
            <Footer />
          </>
        );
      default:
        return (
          <>
            <Navbar />
            <Hero />
            <Services />
            <DigitalShop />
            <CAN2025Packs />
            <PriceCalculator />
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {renderPage()}
      <CookieBanner />
    </div>
  );
}

export default App;
