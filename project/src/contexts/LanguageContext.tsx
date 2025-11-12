import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  fr: {
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.shop': 'Boutique',
    'nav.can2025': 'Packs CAN 2025',
    'nav.calculator': 'Calculateur',
    'nav.contact': 'Contact',
    'nav.login': 'Connexion',
    'nav.signup': 'Inscription',
    'nav.logout': 'Déconnexion',
    'nav.dashboard': 'Dashboard',

    'hero.title': 'Votre Conciergerie Premium',
    'hero.subtitle': 'Entre l\'Europe et l\'Afrique',
    'hero.can2025': 'Packs Exclusifs CAN 2025',
    'hero.description': 'LUXIWAY vous accompagne dans tous vos besoins premium : shopping personnel, logistique, gastronomie, et services digitaux de haute qualité.',
    'hero.cta.packages': 'Découvrir les Packs CAN',
    'hero.cta.services': 'Nos Services',
    'hero.stats.clients': 'Clients Satisfaits',
    'hero.stats.support': 'Support Premium',
    'hero.stats.countries': 'Pays Couverts',
    'hero.stats.satisfaction': 'Satisfaction',

    'services.title': 'Nos Services Premium',
    'services.personal_shopping': 'Personal Shopping',
    'services.personal_shopping.desc': 'Shopping personnel et accompagnement mode',
    'services.logistics': 'Logistique',
    'services.logistics.desc': 'Transport et livraison sur mesure',
    'services.gastronomy': 'Gastronomie',
    'services.gastronomy.desc': 'Expériences culinaires d\'exception',
    'services.lifestyle': 'Lifestyle',
    'services.lifestyle.desc': 'Conciergerie et services VIP',
    'services.learn_more': 'En savoir plus',

    'shop.title': 'Boutique Digitale',
    'shop.subtitle': 'Abonnements streaming, cartes gaming, recharges télécom et bien plus',
    'shop.streaming': 'Streaming',
    'shop.gaming': 'Gaming',
    'shop.ecommerce': 'E-commerce',
    'shop.telecom': 'Télécom',
    'shop.all': 'Tous',
    'shop.view_all': 'Voir tout',
    'shop.buy': 'Acheter',
    'shop.no_products': 'Aucun produit disponible dans cette catégorie',

    'can2025.title': 'Packs CAN 2025',
    'can2025.subtitle': 'Vivez la CAN 2025 avec LUXIWAY',
    'can2025.countdown': 'Compte à rebours CAN 2025',
    'can2025.days': 'Jours',
    'can2025.hours': 'Heures',
    'can2025.minutes': 'Minutes',
    'can2025.seconds': 'Secondes',
    'can2025.popular': 'POPULAIRE',
    'can2025.basic': 'Pack Basic',
    'can2025.premium': 'Pack Premium',
    'can2025.vip': 'Pack VIP',
    'can2025.book_now': 'Réserver maintenant',
    'can2025.compare': 'Comparer les packs',
    'can2025.per_person': 'par personne',

    'calculator.title': 'Calculateur de Prix',
    'calculator.subtitle': 'Obtenez un devis personnalisé',
    'calculator.customer_info': 'Informations Client',
    'calculator.full_name': 'Nom complet',
    'calculator.email': 'Email',
    'calculator.phone': 'Téléphone',
    'calculator.services': 'Services',
    'calculator.service_type': 'Type de service',
    'calculator.description': 'Description',
    'calculator.quantity': 'Quantité',
    'calculator.add_item': 'Ajouter un service',
    'calculator.get_quote': 'Obtenir un devis',
    'calculator.send_whatsapp': 'Envoyer sur WhatsApp',
    'calculator.download_pdf': 'Télécharger PDF',
    'calculator.subtotal': 'Sous-total',
    'calculator.tax': 'TVA (20%)',
    'calculator.total': 'Total',
    'calculator.empty': 'Cliquez sur "Ajouter un service" pour commencer',

    'auth.sign_in': 'Connexion',
    'auth.sign_up': 'Inscription',
    'auth.email': 'Email',
    'auth.password': 'Mot de passe',
    'auth.first_name': 'Prénom',
    'auth.last_name': 'Nom',
    'auth.submit': 'Valider',

    'footer.about': 'À propos',
    'footer.description': 'Votre conciergerie premium entre l\'Europe et l\'Afrique.',
    'footer.services': 'Services',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'CGV',
    'footer.contact': 'Contact',
    'footer.rights': 'Tous droits réservés.',
  },
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.shop': 'Shop',
    'nav.can2025': 'CAN 2025 Packs',
    'nav.calculator': 'Calculator',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.logout': 'Logout',
    'nav.dashboard': 'Dashboard',

    'hero.title': 'Your Premium Concierge',
    'hero.subtitle': 'Between Europe and Africa',
    'hero.can2025': 'Exclusive CAN 2025 Packs',
    'hero.description': 'LUXIWAY supports you in all your premium needs: personal shopping, logistics, gastronomy, and high-quality digital services.',
    'hero.cta.packages': 'Discover CAN Packs',
    'hero.cta.services': 'Our Services',
    'hero.stats.clients': 'Satisfied Clients',
    'hero.stats.support': 'Premium Support',
    'hero.stats.countries': 'Countries Covered',
    'hero.stats.satisfaction': 'Satisfaction',

    'services.title': 'Our Premium Services',
    'services.personal_shopping': 'Personal Shopping',
    'services.personal_shopping.desc': 'Personal shopping and fashion assistance',
    'services.logistics': 'Logistics',
    'services.logistics.desc': 'Custom transport and delivery',
    'services.gastronomy': 'Gastronomy',
    'services.gastronomy.desc': 'Exceptional culinary experiences',
    'services.lifestyle': 'Lifestyle',
    'services.lifestyle.desc': 'Concierge and VIP services',
    'services.learn_more': 'Learn more',

    'shop.title': 'Digital Shop',
    'shop.subtitle': 'Streaming subscriptions, gaming cards, telecom top-ups and more',
    'shop.streaming': 'Streaming',
    'shop.gaming': 'Gaming',
    'shop.ecommerce': 'E-commerce',
    'shop.telecom': 'Telecom',
    'shop.all': 'All',
    'shop.view_all': 'View all',
    'shop.buy': 'Buy',
    'shop.no_products': 'No products available in this category',

    'can2025.title': 'CAN 2025 Packs',
    'can2025.subtitle': 'Experience CAN 2025 with LUXIWAY',
    'can2025.countdown': 'CAN 2025 Countdown',
    'can2025.days': 'Days',
    'can2025.hours': 'Hours',
    'can2025.minutes': 'Minutes',
    'can2025.seconds': 'Seconds',
    'can2025.popular': 'POPULAR',
    'can2025.basic': 'Basic Pack',
    'can2025.premium': 'Premium Pack',
    'can2025.vip': 'VIP Pack',
    'can2025.book_now': 'Book now',
    'can2025.compare': 'Compare packs',
    'can2025.per_person': 'per person',

    'calculator.title': 'Price Calculator',
    'calculator.subtitle': 'Get a personalized quote',
    'calculator.customer_info': 'Customer Information',
    'calculator.full_name': 'Full name',
    'calculator.email': 'Email',
    'calculator.phone': 'Phone',
    'calculator.services': 'Services',
    'calculator.service_type': 'Service type',
    'calculator.description': 'Description',
    'calculator.quantity': 'Quantity',
    'calculator.add_item': 'Add service',
    'calculator.get_quote': 'Get quote',
    'calculator.send_whatsapp': 'Send on WhatsApp',
    'calculator.download_pdf': 'Download PDF',
    'calculator.subtotal': 'Subtotal',
    'calculator.tax': 'VAT (20%)',
    'calculator.total': 'Total',
    'calculator.empty': 'Click "Add service" to start',

    'auth.sign_in': 'Sign In',
    'auth.sign_up': 'Sign Up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.first_name': 'First Name',
    'auth.last_name': 'Last Name',
    'auth.submit': 'Submit',

    'footer.about': 'About',
    'footer.description': 'Your premium concierge between Europe and Africa.',
    'footer.services': 'Services',
    'footer.legal': 'Legal Notice',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'en' || saved === 'fr') ? saved : 'fr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
