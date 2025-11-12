import { useState, useEffect } from 'react';
import { X, Cookie, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

export default function CookieBanner() {
  const { language } = useLanguage();
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowBanner(true);
    }

    const handleOpenSettings = () => {
      setShowSettings(true);
      setShowBanner(true);
    };

    window.addEventListener('openCookieSettings', handleOpenSettings);
    return () => window.removeEventListener('openCookieSettings', handleOpenSettings);
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem('cookieConsent', JSON.stringify(prefs));
    setShowBanner(false);
    setShowSettings(false);
  };

  const acceptAll = () => {
    const allAccepted = { necessary: true, analytics: true, marketing: true };
    savePreferences(allAccepted);
  };

  const acceptNecessaryOnly = () => {
    savePreferences({ necessary: true, analytics: false, marketing: false });
  };

  const saveCustom = () => {
    savePreferences(preferences);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full pointer-events-auto border border-slate-200">
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Cookie className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {language === 'fr' ? 'Gestion des Cookies' : 'Cookie Management'}
                </h3>
                <p className="text-sm text-slate-600">
                  {language === 'fr' ? 'Nous utilisons des cookies pour améliorer votre expérience' : 'We use cookies to improve your experience'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowBanner(false);
                setShowSettings(false);
              }}
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!showSettings ? (
            <>
              <p className="text-slate-700 leading-relaxed mb-6">
                {language === 'fr'
                  ? 'Nous utilisons des cookies pour garantir le bon fonctionnement du site, analyser le trafic et personnaliser votre expérience. Vous pouvez accepter tous les cookies ou personnaliser vos préférences.'
                  : 'We use cookies to ensure the proper functioning of the site, analyze traffic, and personalize your experience. You can accept all cookies or customize your preferences.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={acceptAll}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
                >
                  {language === 'fr' ? 'Accepter tout' : 'Accept all'}
                </button>
                <button
                  onClick={acceptNecessaryOnly}
                  className="flex-1 bg-slate-100 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-200 transition-all"
                >
                  {language === 'fr' ? 'Nécessaires uniquement' : 'Necessary only'}
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="flex items-center justify-center gap-2 bg-white text-slate-700 px-6 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-all border border-slate-200"
                >
                  <Settings className="w-4 h-4" />
                  {language === 'fr' ? 'Personnaliser' : 'Customize'}
                </button>
              </div>

              <p className="text-xs text-slate-500 mt-4 text-center">
                {language === 'fr' ? 'En savoir plus sur notre' : 'Learn more about our'}{' '}
                <a href="/cookies" className="text-amber-600 hover:text-amber-700 underline">
                  {language === 'fr' ? 'Politique Cookies' : 'Cookie Policy'}
                </a>
              </p>
            </>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {language === 'fr' ? 'Cookies nécessaires' : 'Necessary cookies'}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {language === 'fr'
                          ? 'Indispensables au fonctionnement du site (authentification, panier, sécurité)'
                          : 'Essential for site functionality (authentication, cart, security)'}
                      </p>
                    </div>
                    <div className="ml-4">
                      <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1 cursor-not-allowed">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    {language === 'fr' ? 'Toujours actifs' : 'Always active'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {language === 'fr' ? 'Cookies analytiques' : 'Analytics cookies'}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {language === 'fr'
                          ? 'Nous aident à comprendre comment les visiteurs utilisent le site'
                          : 'Help us understand how visitors use the site'}
                      </p>
                    </div>
                    <button
                      onClick={() => setPreferences({ ...preferences, analytics: !preferences.analytics })}
                      className={`ml-4 w-12 h-6 rounded-full flex items-center transition-colors ${
                        preferences.analytics ? 'bg-green-500 justify-end' : 'bg-slate-300 justify-start'
                      } px-1`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {language === 'fr' ? 'Cookies marketing' : 'Marketing cookies'}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {language === 'fr'
                          ? 'Utilisés pour afficher des publicités pertinentes'
                          : 'Used to display relevant advertisements'}
                      </p>
                    </div>
                    <button
                      onClick={() => setPreferences({ ...preferences, marketing: !preferences.marketing })}
                      className={`ml-4 w-12 h-6 rounded-full flex items-center transition-colors ${
                        preferences.marketing ? 'bg-green-500 justify-end' : 'bg-slate-300 justify-start'
                      } px-1`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={saveCustom}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
                >
                  {language === 'fr' ? 'Enregistrer mes préférences' : 'Save my preferences'}
                </button>
                <button
                  onClick={() => setShowSettings(false)}
                  className="bg-slate-100 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-200 transition-all"
                >
                  {language === 'fr' ? 'Retour' : 'Back'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
