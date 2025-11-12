import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin, Shield, CreditCard, FileText, Calculator, Trophy } from 'lucide-react';

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-2xl font-bold">LUXIWAY™</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              {language === 'fr'
                ? 'Votre conciergerie premium entre l\'Europe et l\'Afrique. Services VIP, boutique digitale et expériences uniques.'
                : 'Your premium concierge between Europe and Africa. VIP services, digital shop and unique experiences.'
              }
            </p>

            <div className="bg-slate-800 p-4 rounded-lg space-y-2 text-sm mb-4">
              <p className="text-slate-300">
                <strong className="text-white">LUXIWAY™</strong> {language === 'fr' ? 'est une marque de' : 'is a brand of'} <strong className="text-white">SOUTH BUYER SASU</strong>
              </p>
              <p><strong className="text-white">{language === 'fr' ? 'Capital' : 'Capital'}:</strong> 100 000 €</p>
              <p><strong className="text-white">RCS:</strong> POITIERS 888 173 937</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-xs font-medium">RGPD</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
                <CreditCard className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-medium">PCI-DSS</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-3" />
              </div>
              <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png" alt="PayPal" className="h-3" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">{t('footer.services')}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#service-personal_shopping" className="text-slate-400 hover:text-amber-400 transition">
                  Personal Shopping
                </a>
              </li>
              <li>
                <a href="#service-logistics" className="text-slate-400 hover:text-amber-400 transition">
                  Logistique
                </a>
              </li>
              <li>
                <a href="#service-gastronomy" className="text-slate-400 hover:text-amber-400 transition">
                  Gastronomie
                </a>
              </li>
              <li>
                <a href="#service-lifestyle" className="text-slate-400 hover:text-amber-400 transition">
                  Lifestyle
                </a>
              </li>
              <li>
                <a href="#shop" className="text-slate-400 hover:text-amber-400 transition">
                  {language === 'fr' ? 'Boutique Digitale' : 'Digital Shop'}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-amber-400 transition">
                  Contact
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <h5 className="text-sm font-semibold mb-3 text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                {language === 'fr' ? 'Offres Spéciales' : 'Special Offers'}
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#can2025" className="text-slate-400 hover:text-amber-400 transition inline-flex items-center gap-2">
                    <span className="text-xs">⚽</span>
                    <span>Packs CAN 2025</span>
                  </a>
                </li>
                <li>
                  <a href="#calculator" className="text-slate-400 hover:text-amber-400 transition inline-flex items-center gap-2">
                    <Calculator className="w-3 h-3" />
                    <span>{language === 'fr' ? 'Calculateur de prix' : 'Price calculator'}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
              <FileText className="w-4 h-4" />
              {language === 'fr' ? 'Informations Légales' : 'Legal Information'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/legal-notice" className="text-slate-400 hover:text-amber-400 transition">
                  {t('footer.legal')}
                </a>
              </li>
              <li>
                <a href="/terms-of-sale" className="text-slate-400 hover:text-amber-400 transition">
                  {language === 'fr' ? 'CGV' : 'Terms of Sale'}
                </a>
              </li>
              <li>
                <a href="/terms-of-use" className="text-slate-400 hover:text-amber-400 transition">
                  {language === 'fr' ? 'CGU' : 'Terms of Use'}
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-slate-400 hover:text-amber-400 transition">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="/cookies" className="text-slate-400 hover:text-amber-400 transition">
                  {language === 'fr' ? 'Cookies' : 'Cookies'}
                </a>
              </li>
              <li>
                <a href="/dpa" className="text-slate-400 hover:text-amber-400 transition">
                  DPA (B2B)
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <h5 className="text-sm font-semibold mb-3 text-white">{t('footer.contact')}</h5>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>81 Boulevard du Grand Cerf<br />86000 Poitiers, France</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:hello@luxiway.com" className="text-slate-400 hover:text-amber-400 transition">
                    hello@luxiway.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href="tel:+33601963352" className="text-slate-400 hover:text-amber-400 transition">
                    +33 6 01 96 33 52
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} LUXIWAY™ —
              {language === 'fr'
                ? " Marque de SOUTH BUYER SASU. Tous droits réservés."
                : " Trademark of SOUTH BUYER SASU. All rights reserved."
              }
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">
                {language === 'fr' ? 'Paiements sécurisés' : 'Secure payments'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
