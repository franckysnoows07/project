import { ShoppingBag, Truck, UtensilsCrossed, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const services = [
  {
    icon: ShoppingBag,
    key: 'personal_shopping',
    color: 'from-blue-500 to-cyan-500',
    image: 'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Truck,
    key: 'logistics',
    color: 'from-green-500 to-emerald-500',
    image: 'https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: UtensilsCrossed,
    key: 'gastronomy',
    color: 'from-orange-500 to-red-500',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Star,
    key: 'lifestyle',
    color: 'from-purple-500 to-pink-500',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('services.title')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.key}
                id={service.key}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(`services.${service.key}`)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div
                    className={`absolute bottom-4 left-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {t(`services.${service.key}`)}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {t(`services.${service.key}.desc`)}
                  </p>
                  <a
                    href={`#service-${service.key}`}
                    className="inline-flex items-center text-slate-900 font-semibold hover:gap-2 transition-all"
                  >
                    {t('services.learn_more')}
                    <span className="ml-1 group-hover:ml-2 transition-all">→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
