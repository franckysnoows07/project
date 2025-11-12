import { useState, useEffect } from 'react';
import { CreditCard, Lock, ArrowLeft, Check, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface CartItem {
  id: string;
  name: string;
  name_en: string;
  price: number;
  quantity: number;
}

export default function Checkout() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [formData, setFormData] = useState({
    email: user?.email || '',
    phone: '',
    firstName: '',
    lastName: '',
    paymentMethod: 'card',
    agreeTerms: false,
  });
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  useEffect(() => {
    const stored = localStorage.getItem('luxiway_cart');
    if (stored) {
      setCart(JSON.parse(stored));
    }
  }, []);

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('processing');

    try {
      const orderDetails = `
NOUVELLE COMMANDE LUXIWAY™

CLIENT:
- Nom: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email}
- Téléphone: ${formData.phone}

PRODUITS:
${cart.map(item => `- ${item.name} x${item.quantity} = ${(item.price * item.quantity).toFixed(2)}€`).join('\n')}

TOTAL: ${getTotal().toFixed(2)}€

Mode de paiement: ${formData.paymentMethod === 'card' ? 'Carte bancaire' : formData.paymentMethod === 'transfer' ? 'Virement' : 'PayPal'}
      `.trim();

      const mailtoLink = `mailto:hello@luxiway.com?subject=${encodeURIComponent('Nouvelle commande - Boutique LUXIWAY')}&body=${encodeURIComponent(orderDetails)}`;
      window.location.href = mailtoLink;

      setTimeout(() => {
        setStatus('success');
        localStorage.removeItem('luxiway_cart');
        setTimeout(() => {
          window.location.hash = '#shop';
        }, 3000);
      }, 1000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  if (cart.length === 0 && status !== 'success') {
    return (
      <div className="min-h-screen bg-slate-50 pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-xl">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-10 h-10 text-amber-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              {language === 'fr' ? 'Panier vide' : 'Empty Cart'}
            </h1>
            <p className="text-slate-600 mb-8">
              {language === 'fr'
                ? 'Votre panier est vide. Ajoutez des produits avant de passer commande.'
                : 'Your cart is empty. Add products before checking out.'}
            </p>
            <a
              href="#shop"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              {language === 'fr' ? 'Retour à la boutique' : 'Back to shop'}
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              {language === 'fr' ? 'Commande confirmée !' : 'Order confirmed!'}
            </h1>
            <p className="text-slate-600 mb-8">
              {language === 'fr'
                ? 'Votre commande a été reçue. Notre équipe vous contactera sous 2 heures pour finaliser le paiement et la livraison.'
                : 'Your order has been received. Our team will contact you within 2 hours to finalize payment and delivery.'}
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
              <p className="text-amber-900 font-semibold mb-2">
                {language === 'fr' ? 'Confirmation envoyée à :' : 'Confirmation sent to:'}
              </p>
              <p className="text-amber-800">{formData.email}</p>
            </div>
            <a
              href="#shop"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
            >
              {language === 'fr' ? 'Continuer mes achats' : 'Continue shopping'}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'fr' ? 'Retour à la boutique' : 'Back to shop'}
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-xl mb-6">
              <h1 className="text-3xl font-bold text-slate-900 mb-6">
                {language === 'fr' ? 'Finaliser la commande' : 'Complete your order'}
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'fr' ? 'Prénom' : 'First name'} *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'fr' ? 'Nom' : 'Last name'} *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {language === 'fr' ? 'Téléphone' : 'Phone'} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="+33 6 XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    {language === 'fr' ? 'Mode de paiement' : 'Payment method'}
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-lg cursor-pointer hover:border-amber-500 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleChange}
                        className="w-4 h-4 text-amber-600"
                      />
                      <CreditCard className="w-5 h-5 text-slate-600" />
                      <span className="font-medium text-slate-900">
                        {language === 'fr' ? 'Carte bancaire' : 'Credit card'}
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-lg cursor-pointer hover:border-amber-500 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="transfer"
                        checked={formData.paymentMethod === 'transfer'}
                        onChange={handleChange}
                        className="w-4 h-4 text-amber-600"
                      />
                      <Lock className="w-5 h-5 text-slate-600" />
                      <span className="font-medium text-slate-900">
                        {language === 'fr' ? 'Virement bancaire' : 'Bank transfer'}
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-lg cursor-pointer hover:border-amber-500 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === 'paypal'}
                        onChange={handleChange}
                        className="w-4 h-4 text-amber-600"
                      />
                      <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                        P
                      </div>
                      <span className="font-medium text-slate-900">PayPal</span>
                    </label>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      required
                      className="w-5 h-5 text-amber-600 mt-0.5"
                    />
                    <span className="text-sm text-slate-600">
                      {language === 'fr' ? (
                        <>
                          J'accepte les{' '}
                          <a href="/terms-of-sale" className="text-amber-600 hover:underline">
                            conditions générales de vente
                          </a>{' '}
                          et la{' '}
                          <a href="/privacy" className="text-amber-600 hover:underline">
                            politique de confidentialité
                          </a>
                        </>
                      ) : (
                        <>
                          I accept the{' '}
                          <a href="/terms-of-sale" className="text-amber-600 hover:underline">
                            terms of sale
                          </a>{' '}
                          and{' '}
                          <a href="/privacy" className="text-amber-600 hover:underline">
                            privacy policy
                          </a>
                        </>
                      )}
                    </span>
                  </label>
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
                    {language === 'fr'
                      ? 'Erreur lors du traitement. Veuillez réessayer.'
                      : 'Processing error. Please try again.'}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'processing'}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-lg font-semibold hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'processing' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {language === 'fr' ? 'Traitement...' : 'Processing...'}
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      {language === 'fr' ? 'Confirmer la commande' : 'Confirm order'}
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
              <Lock className="w-5 h-5 inline mr-2" />
              {language === 'fr'
                ? 'Paiement 100% sécurisé. Vos informations sont protégées.'
                : '100% secure payment. Your information is protected.'}
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-xl sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                {language === 'fr' ? 'Résumé' : 'Summary'}
              </h2>
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium text-slate-900">
                        {language === 'fr' ? item.name : item.name_en}
                      </p>
                      <p className="text-slate-500">Quantité: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {(item.price * item.quantity).toFixed(2)}€
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between text-lg font-bold mb-6">
                  <span className="text-slate-900">Total</span>
                  <span className="text-amber-600">{getTotal().toFixed(2)}€</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
