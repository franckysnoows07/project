import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    honeypot: '',
    acceptPrivacy: false,
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    if (!formData.acceptPrivacy) {
      setStatus('error');
      setErrorMessage(language === 'fr'
        ? 'Vous devez accepter la politique de confidentialité'
        : 'You must accept the privacy policy');
      return;
    }

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact-form`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          language,
          honeypot: formData.honeypot,
          acceptPrivacy: formData.acceptPrivacy,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'An error occurred');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', honeypot: '', acceptPrivacy: false });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message || (language === 'fr'
        ? 'Une erreur est survenue. Contactez-nous directement à hello@luxiway.com'
        : 'An error occurred. Contact us directly at hello@luxiway.com'));
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openWhatsApp = () => {
    const message = language === 'fr'
      ? 'Bonjour LUXIWAY, je souhaite obtenir plus d\'informations sur vos services.'
      : 'Hello LUXIWAY, I would like to get more information about your services.';
    window.open(`https://wa.me/33601963352?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {language === 'fr' ? 'Contactez-nous' : 'Contact Us'}
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {language === 'fr'
              ? 'Notre équipe est à votre écoute 24/7 pour répondre à toutes vos demandes'
              : 'Our team is available 24/7 to answer all your requests'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {language === 'fr' ? 'Informations de contact' : 'Contact Information'}
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                    <a href="mailto:hello@luxiway.com" className="text-slate-600 hover:text-amber-600 transition">
                      hello@luxiway.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {language === 'fr' ? 'Téléphone' : 'Phone'}
                    </h3>
                    <a href="tel:+33601963352" className="text-slate-600 hover:text-amber-600 transition">
                      +33 6 01 96 33 52
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {language === 'fr' ? 'Adresse' : 'Address'}
                    </h3>
                    <p className="text-slate-600">
                      81 Boulevard du Grand Cerf<br />
                      86000 Poitiers, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">WhatsApp</h3>
                    <button
                      onClick={openWhatsApp}
                      className="text-slate-600 hover:text-green-600 transition underline"
                    >
                      {language === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">
                {language === 'fr' ? 'Horaires' : 'Business Hours'}
              </h3>
              <div className="space-y-2 text-slate-300">
                <p>{language === 'fr' ? 'Disponible 24/7' : 'Available 24/7'}</p>
                <p className="text-sm">
                  {language === 'fr'
                    ? 'Notre équipe répond en moins de 2 heures'
                    : 'Our team responds within 2 hours'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {language === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Nom complet' : 'Full name'} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder={language === 'fr' ? 'Votre nom' : 'Your name'}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Téléphone' : 'Phone'}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="+33 6 XX XX XX XX"
                />
              </div>

              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none"
                  placeholder={
                    language === 'fr'
                      ? 'Décrivez votre demande en détail...'
                      : 'Describe your request in detail...'
                  }
                />
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="acceptPrivacy"
                    checked={formData.acceptPrivacy}
                    onChange={(e) => setFormData({ ...formData, acceptPrivacy: e.target.checked })}
                    required
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="text-sm text-slate-600">
                    {language === 'fr' ? (
                      <>
                        J'accepte la <a href="#privacy" className="text-amber-600 hover:underline">politique de confidentialité</a> et consens au traitement de mes données personnelles. *
                      </>
                    ) : (
                      <>
                        I accept the <a href="#privacy" className="text-amber-600 hover:underline">privacy policy</a> and consent to the processing of my personal data. *
                      </>
                    )}
                  </span>
                </label>
              </div>

              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-green-800">
                    <p className="font-semibold mb-1">
                      {language === 'fr' ? 'Message envoyé !' : 'Message sent!'}
                    </p>
                    <p className="text-sm">
                      {language === 'fr'
                        ? 'Vous allez recevoir un email de confirmation. Nous vous répondrons dans les 24-48 heures.'
                        : 'You will receive a confirmation email. We will reply within 24-48 hours.'}
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-red-800">
                    <p className="font-semibold mb-1">
                      {language === 'fr' ? 'Erreur' : 'Error'}
                    </p>
                    <p className="text-sm">
                      {errorMessage || (language === 'fr'
                        ? 'Une erreur est survenue. Contactez-nous directement à hello@luxiway.com'
                        : 'An error occurred. Contact us directly at hello@luxiway.com')}
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-lg font-semibold hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {language === 'fr' ? 'Envoi en cours...' : 'Sending...'}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {language === 'fr' ? 'Envoyer le message' : 'Send message'}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            {language === 'fr' ? 'Besoin d\'une réponse rapide ?' : 'Need a quick answer?'}
          </h3>
          <p className="text-slate-700 mb-6 max-w-2xl mx-auto">
            {language === 'fr'
              ? 'Pour une assistance immédiate, contactez-nous directement sur WhatsApp'
              : 'For immediate assistance, contact us directly on WhatsApp'}
          </p>
          <button
            onClick={openWhatsApp}
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-500 transition-all shadow-lg hover:shadow-xl"
          >
            <MessageSquare className="w-5 h-5" />
            {language === 'fr' ? 'Ouvrir WhatsApp' : 'Open WhatsApp'}
          </button>
        </div>
      </div>
    </div>
  );
}
