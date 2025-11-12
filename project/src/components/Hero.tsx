import { useState, useEffect } from 'react';
import { Calendar, ArrowRight, Play, Shield, CreditCard, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const can2025Date = new Date('2025-12-21').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = can2025Date - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxury lifestyle - premium concierge services between Europe and Africa"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-slate-800/90"></div>
      </div>

      <div className="absolute top-24 right-8 bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-sm border border-amber-500/30 rounded-2xl px-6 py-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-5 h-5 text-amber-400" />
          <span className="text-xs text-amber-200 font-semibold uppercase tracking-wider">
            {language === 'fr' ? 'CAN 2025 dans' : 'CAN 2025 in'}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{timeLeft.days}</div>
            <div className="text-xs text-amber-200 mt-1">{t('can2025.days')}</div>
          </div>
          <div className="text-amber-400">:</div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{timeLeft.hours}</div>
            <div className="text-xs text-amber-200 mt-1">{t('can2025.hours')}</div>
          </div>
          <div className="text-amber-400">:</div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{timeLeft.minutes}</div>
            <div className="text-xs text-amber-200 mt-1">{t('can2025.minutes')}</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-8 border border-white/20">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">
              {language === 'fr' ? 'Packs exclusifs CAN 2025 disponibles' : 'Exclusive CAN 2025 packs available'}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            {language === 'fr' ? (
              <>
                Votre conciergerie{' '}
                <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
                  premium
                </span>
                <br />
                entre l'Europe et l'Afrique
              </>
            ) : (
              <>
                Your{' '}
                <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent">
                  premium
                </span>{' '}
                concierge
                <br />
                between Europe and Africa
              </>
            )}
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-3xl">
            {language === 'fr' ? (
              <>
                Shopping personnel, logistique internationale, expériences gastronomiques et produits digitaux.
                <br />
                <span className="text-white font-medium">Fiable. Rapide. Sans friction.</span> Profitez de nos packs exclusifs pour la CAN 2025.
              </>
            ) : (
              <>
                Personal shopping, international logistics, gastronomic experiences and digital products.
                <br />
                <span className="text-white font-medium">Reliable. Fast. Frictionless.</span> Enjoy our exclusive CAN 2025 packs.
              </>
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="#calculator"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-8 py-4 rounded-xl font-semibold hover:from-amber-400 hover:to-amber-500 transition-all shadow-xl hover:shadow-2xl hover:shadow-amber-500/50 transform hover:-translate-y-1"
            >
              <span>{language === 'fr' ? 'Commander maintenant' : 'Order now'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#can2025"
              className="group inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20 hover:border-white/40"
            >
              <Play className="w-5 h-5" />
              <span>{language === 'fr' ? 'Découvrir les packs CAN 2025' : 'Discover CAN 2025 packs'}</span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:gap-8">
            <div className="flex items-center gap-3 text-slate-300">
              <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm md:text-base">
                  {language === 'fr' ? 'Sécurisé' : 'Secure'}
                </div>
                <div className="text-xs text-slate-400">100% {language === 'fr' ? 'confidentiel' : 'confidential'}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Zap className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm md:text-base">
                  {language === 'fr' ? 'Rapide' : 'Fast'}
                </div>
                <div className="text-xs text-slate-400">24/7</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <CreditCard className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm md:text-base">
                  {language === 'fr' ? 'Flexible' : 'Flexible'}
                </div>
                <div className="text-xs text-slate-400">{language === 'fr' ? 'Tous moyens' : 'All methods'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
