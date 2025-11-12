import { useState } from 'react';
import { Menu, X, Globe, ChevronDown, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  const { language, setLanguage, t } = useLanguage();
  const { user, signOut } = useAuth();

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  return (
    <nav className="fixed w-full bg-white/98 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                LUXIWAY
              </span>
            </a>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            <div
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                {t('nav.services')}
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="#service-personal_shopping" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Personal Shopping</div>
                    <div className="text-xs text-slate-500 mt-0.5">Shopping personnel & mode</div>
                  </a>
                  <a href="#service-logistics" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Logistique</div>
                    <div className="text-xs text-slate-500 mt-0.5">Transport & livraison</div>
                  </a>
                  <a href="#service-gastronomy" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Gastronomie</div>
                    <div className="text-xs text-slate-500 mt-0.5">Expériences culinaires</div>
                  </a>
                  <a href="#service-lifestyle" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Lifestyle</div>
                    <div className="text-xs text-slate-500 mt-0.5">Services VIP</div>
                  </a>
                </div>
              )}
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                {t('nav.shop')}
                <ChevronDown className={`w-4 h-4 transition-transform ${shopOpen ? 'rotate-180' : ''}`} />
              </button>
              {shopOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="#shop?cat=streaming" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Streaming</div>
                    <div className="text-xs text-slate-500 mt-0.5">Netflix, Disney+, Spotify...</div>
                  </a>
                  <a href="#shop?cat=gaming" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Gaming</div>
                    <div className="text-xs text-slate-500 mt-0.5">PlayStation, Xbox, Steam...</div>
                  </a>
                  <a href="#shop?cat=ecommerce" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">E-commerce</div>
                    <div className="text-xs text-slate-500 mt-0.5">Amazon, Zalando...</div>
                  </a>
                  <a href="#shop?cat=telecom" className="block px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                    <div className="font-medium">Télécom</div>
                    <div className="text-xs text-slate-500 mt-0.5">Recharges mobiles</div>
                  </a>
                </div>
              )}
            </div>

          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 transition-colors"
              title="Change language / Changer de langue"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase text-sm font-semibold">{language}</span>
            </button>

            {user ? (
              <>
                <a
                  href="#dashboard"
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-slate-900 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="font-medium">Dashboard</span>
                </a>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-slate-700 hover:text-slate-900 font-medium transition-colors"
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <a
                  href="#login"
                  className="px-4 py-2 text-slate-700 hover:text-slate-900 font-medium transition-colors"
                >
                  {t('nav.login')}
                </a>
                <a
                  href="#signup"
                  className="px-5 py-2.5 bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  {t('nav.signup')}
                </a>
              </>
            )}
          </div>

          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-2 text-slate-600"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase text-sm font-semibold">{language}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-slate-900 p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="px-4 py-3 space-y-1">
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between px-3 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
              >
                {t('nav.services')}
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  <a href="#service-personal_shopping" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Personal Shopping
                  </a>
                  <a href="#service-logistics" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Logistique
                  </a>
                  <a href="#service-gastronomy" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Gastronomie
                  </a>
                  <a href="#service-lifestyle" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Lifestyle
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
                className="w-full flex items-center justify-between px-3 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
              >
                {t('nav.shop')}
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileShopOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileShopOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  <a href="#shop?cat=streaming" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Streaming
                  </a>
                  <a href="#shop?cat=gaming" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Gaming
                  </a>
                  <a href="#shop?cat=ecommerce" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    E-commerce
                  </a>
                  <a href="#shop?cat=telecom" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">
                    Télécom
                  </a>
                </div>
              )}
            </div>


            <div className="border-t border-slate-100 pt-3 mt-3">
              {user ? (
                <>
                  <a href="#dashboard" className="block px-3 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium">
                    Dashboard
                  </a>
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left px-3 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
                  >
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <a href="#login" className="block px-3 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium">
                    {t('nav.login')}
                  </a>
                  <a href="#signup" className="block px-3 py-3 bg-gradient-to-r from-slate-900 to-slate-700 text-white hover:shadow-lg rounded-lg font-medium text-center">
                    {t('nav.signup')}
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
