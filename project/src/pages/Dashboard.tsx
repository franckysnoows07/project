import { useLanguage } from '../contexts/LanguageContext';
import { Package, Clock, CreditCard, User, Settings, LogOut, ShoppingBag } from 'lucide-react';

export default function Dashboard() {
  const { language } = useLanguage();

  const orders = [
    { id: '001', date: '2025-01-15', status: 'delivered', total: '149.99€' },
    { id: '002', date: '2025-01-20', status: 'in_progress', total: '299.00€' },
    { id: '003', date: '2025-01-25', status: 'pending', total: '89.99€' },
  ];

  const getStatusBadge = (status: string) => {
    const badges = {
      delivered: { bg: 'bg-green-100', text: 'text-green-700', label: language === 'fr' ? 'Livré' : 'Delivered' },
      in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', label: language === 'fr' ? 'En cours' : 'In progress' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: language === 'fr' ? 'En attente' : 'Pending' },
    };
    const badge = badges[status as keyof typeof badges];
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.bg} ${badge.text}`}>{badge.label}</span>;
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            {language === 'fr' ? 'Tableau de bord' : 'Dashboard'}
          </h1>
          <p className="text-slate-600">
            {language === 'fr' ? 'Bienvenue sur votre espace LUXIWAY™' : 'Welcome to your LUXIWAY™ account'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">12</span>
            </div>
            <h3 className="text-slate-600 font-medium">
              {language === 'fr' ? 'Commandes totales' : 'Total orders'}
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">1,248€</span>
            </div>
            <h3 className="text-slate-600 font-medium">
              {language === 'fr' ? 'Dépenses totales' : 'Total spent'}
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-3xl font-bold text-slate-900">3</span>
            </div>
            <h3 className="text-slate-600 font-medium">
              {language === 'fr' ? 'En cours' : 'In progress'}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6" />
                  {language === 'fr' ? 'Mes commandes' : 'My orders'}
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <div key={order.id} className="p-6 hover:bg-slate-50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-sm text-slate-500">
                          {language === 'fr' ? 'Commande' : 'Order'} #{order.id}
                        </span>
                        <p className="text-slate-900 font-semibold">{order.date}</p>
                      </div>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-900">{order.total}</span>
                      <button className="text-amber-600 hover:text-amber-700 font-semibold text-sm">
                        {language === 'fr' ? 'Voir détails →' : 'View details →'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Jean Dupont</h3>
                  <p className="text-sm text-slate-600">jean@example.com</p>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 rounded-xl transition">
                  <User className="w-5 h-5" />
                  <span className="font-medium">
                    {language === 'fr' ? 'Mon profil' : 'My profile'}
                  </span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 rounded-xl transition">
                  <Package className="w-5 h-5" />
                  <span className="font-medium">
                    {language === 'fr' ? 'Mes commandes' : 'My orders'}
                  </span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 rounded-xl transition">
                  <CreditCard className="w-5 h-5" />
                  <span className="font-medium">
                    {language === 'fr' ? 'Moyens de paiement' : 'Payment methods'}
                  </span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 rounded-xl transition">
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">
                    {language === 'fr' ? 'Paramètres' : 'Settings'}
                  </span>
                </button>

                <div className="pt-3 border-t border-slate-200">
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-xl transition">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">
                      {language === 'fr' ? 'Déconnexion' : 'Logout'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
              <h4 className="font-bold text-lg mb-2">
                {language === 'fr' ? 'Besoin d\'aide ?' : 'Need help?'}
              </h4>
              <p className="text-amber-50 text-sm mb-4">
                {language === 'fr'
                  ? 'Notre équipe est là pour vous'
                  : 'Our team is here for you'
                }
              </p>
              <a
                href="mailto:hello@luxiway.com"
                className="block w-full py-2 bg-white text-amber-600 text-center font-semibold rounded-lg hover:shadow-lg transition"
              >
                {language === 'fr' ? 'Contacter le support' : 'Contact support'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
