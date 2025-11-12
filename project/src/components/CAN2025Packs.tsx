import { useState, useEffect } from 'react';
import { Check, Star, Trophy, Crown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface Package {
  id: string;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  tier: string;
  price: number;
  features: string[];
  max_persons: number;
  duration_days: number;
}

const tierIcons: Record<string, any> = {
  basic: Star,
  premium: Trophy,
  vip: Crown,
};

const tierColors: Record<string, string> = {
  basic: 'from-blue-500 to-cyan-500',
  premium: 'from-yellow-500 to-orange-500',
  vip: 'from-purple-500 to-pink-500',
};

const tierImages: Record<string, string> = {
  basic: 'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&cs=tinysrgb&w=600',
  premium: 'https://images.pexels.com/photos/2209837/pexels-photo-2209837.jpeg?auto=compress&cs=tinysrgb&w=600',
  vip: 'https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=600',
};

export default function CAN2025Packs() {
  const { t, language } = useLanguage();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    loadPackages();

    const can2025Date = new Date('2025-12-21').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = can2025Date - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const loadPackages = async () => {
    try {
      const { data, error } = await supabase
        .from('service_packages')
        .select('*')
        .eq('is_active', true)
        .eq('package_type', 'can2025')
        .order('price', { ascending: true });

      if (error) throw error;
      setPackages(data || []);
    } catch (error) {
      console.error('Error loading packages:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="can2025" className="relative py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Football stadium background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('can2025.title')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12">
            {t('can2025.subtitle')}
          </p>

          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <p className="text-sm text-slate-300 mb-4">{t('can2025.countdown')}</p>
            <div className="grid grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-4xl font-bold mb-1">{timeLeft.days}</div>
                <div className="text-sm text-slate-400">{t('can2025.days')}</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">{timeLeft.hours}</div>
                <div className="text-sm text-slate-400">{t('can2025.hours')}</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">{timeLeft.minutes}</div>
                <div className="text-sm text-slate-400">{t('can2025.minutes')}</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">{timeLeft.seconds}</div>
                <div className="text-sm text-slate-400">{t('can2025.seconds')}</div>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => {
              const Icon = tierIcons[pkg.tier] || Star;
              const isPopular = pkg.tier === 'premium';

              return (
                <div
                  key={pkg.id}
                  className={`relative bg-white rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:-translate-y-2 ${
                    isPopular ? 'ring-4 ring-yellow-400 scale-105' : ''
                  }`}
                >
                  {isPopular && (
                    <div className="absolute top-0 right-0 bg-yellow-400 text-slate-900 px-4 py-1 rounded-bl-lg font-semibold text-sm z-20">
                      {t('can2025.popular')}
                    </div>
                  )}

                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={tierImages[pkg.tier]}
                      alt={language === 'fr' ? pkg.name : pkg.name_en}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${tierColors[pkg.tier]} opacity-90`}></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <Icon className="w-12 h-12 mb-4" />
                      <h3 className="text-2xl font-bold mb-2">
                        {language === 'fr' ? pkg.name : pkg.name_en}
                      </h3>
                      <div className="text-4xl font-bold mb-2">{pkg.price}€</div>
                      <div className="text-sm opacity-90">
                        {pkg.duration_days} jours • {pkg.max_persons} personnes
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-white text-slate-900">
                    <p className="text-slate-600 mb-6">
                      {language === 'fr' ? pkg.description : pkg.description_en}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      className={`w-full py-4 rounded-lg font-semibold transition-all ${
                        isPopular
                          ? 'bg-yellow-400 text-slate-900 hover:bg-yellow-300'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {t('can2025.book_now')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20">
            {t('can2025.compare')}
            <span>→</span>
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
