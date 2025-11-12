import { useLanguage } from '../contexts/LanguageContext';

export default function CookiePolicy() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Politique de Gestion des Cookies' : 'Cookie Policy'}
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Qu\'est-ce qu\'un cookie ?' : '1. What is a Cookie?'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, smartphone, tablette) lors de la visite d\'un site internet. Il permet au site de mémoriser des informations sur votre visite (langue préférée, paramètres d\'affichage, etc.).'
                : 'A cookie is a small text file placed on your device (computer, smartphone, tablet) when visiting a website. It allows the site to remember information about your visit (preferred language, display settings, etc.).'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Types de cookies utilisés' : '2. Types of Cookies Used'}
            </h2>
            <div className="text-slate-700 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'fr' ? 'a) Cookies strictement nécessaires' : 'a) Strictly Necessary Cookies'}
                </h3>
                <p className="leading-relaxed">
                  {language === 'fr'
                    ? 'Ces cookies sont indispensables au fonctionnement du site. Ils permettent d\'utiliser les fonctionnalités essentielles comme l\'authentification, le panier d\'achat, et la sécurité. Ils ne nécessitent pas de consentement.'
                    : 'These cookies are essential for the site to function. They enable the use of essential features such as authentication, shopping cart, and security. They do not require consent.'}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  {language === 'fr' ? 'Exemples : session utilisateur, préférences de langue, sécurité' : 'Examples: user session, language preferences, security'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'fr' ? 'b) Cookies de performance et d\'analyse' : 'b) Performance and Analytics Cookies'}
                </h3>
                <p className="leading-relaxed">
                  {language === 'fr'
                    ? 'Ces cookies nous permettent de comprendre comment les visiteurs utilisent notre site en collectant des informations de manière anonyme. Ils nous aident à améliorer le site.'
                    : 'These cookies allow us to understand how visitors use our site by collecting information anonymously. They help us improve the site.'}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  {language === 'fr' ? 'Exemples : Google Analytics, statistiques de visite' : 'Examples: Google Analytics, visit statistics'}
                </p>
                <p className="text-sm font-medium text-amber-700 mt-1">
                  {language === 'fr' ? '⚠️ Nécessite votre consentement' : '⚠️ Requires your consent'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'fr' ? 'c) Cookies marketing et publicitaires' : 'c) Marketing and Advertising Cookies'}
                </h3>
                <p className="leading-relaxed">
                  {language === 'fr'
                    ? 'Ces cookies sont utilisés pour afficher des publicités pertinentes et mesurer l\'efficacité de nos campagnes marketing. Ils peuvent être déposés par nos partenaires publicitaires.'
                    : 'These cookies are used to display relevant advertisements and measure the effectiveness of our marketing campaigns. They may be placed by our advertising partners.'}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  {language === 'fr' ? 'Exemples : remarketing, publicités ciblées' : 'Examples: remarketing, targeted advertising'}
                </p>
                <p className="text-sm font-medium text-amber-700 mt-1">
                  {language === 'fr' ? '⚠️ Nécessite votre consentement' : '⚠️ Requires your consent'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'fr' ? 'd) Cookies de réseaux sociaux' : 'd) Social Media Cookies'}
                </h3>
                <p className="leading-relaxed">
                  {language === 'fr'
                    ? 'Ces cookies permettent de partager du contenu sur les réseaux sociaux et de suivre votre navigation via ces plateformes.'
                    : 'These cookies allow you to share content on social media and track your browsing via these platforms.'}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  {language === 'fr' ? 'Exemples : Facebook, Twitter, LinkedIn' : 'Examples: Facebook, Twitter, LinkedIn'}
                </p>
                <p className="text-sm font-medium text-amber-700 mt-1">
                  {language === 'fr' ? '⚠️ Nécessite votre consentement' : '⚠️ Requires your consent'}
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Durée de conservation' : '3. Retention Period'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les cookies sont conservés pour une durée maximale de 13 mois conformément aux recommandations de la CNIL. À l\'issue de cette période, votre consentement sera à nouveau demandé.'
                : 'Cookies are retained for a maximum period of 13 months in accordance with CNIL recommendations. At the end of this period, your consent will be requested again.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Votre consentement' : '4. Your Consent'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Lors de votre première visite sur notre site, un bandeau vous informe de la présence de cookies et vous demande votre consentement. Vous pouvez accepter ou refuser les cookies non strictement nécessaires.'
                : 'During your first visit to our site, a banner informs you of the presence of cookies and asks for your consent. You can accept or refuse non-strictly necessary cookies.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Gérer vos préférences' : '5. Manage Your Preferences'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Vous pouvez à tout moment modifier vos préférences en matière de cookies :'
                  : 'You can change your cookie preferences at any time:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {language === 'fr'
                    ? 'Via le lien "Gérer les cookies" disponible dans le footer du site'
                    : 'Via the "Manage cookies" link available in the site footer'}
                </li>
                <li>
                  {language === 'fr'
                    ? 'Directement depuis les paramètres de votre navigateur'
                    : 'Directly from your browser settings'}
                </li>
              </ul>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                <h4 className="font-semibold text-slate-900 mb-2">
                  {language === 'fr' ? 'Paramètres des navigateurs :' : 'Browser Settings:'}
                </h4>
                <ul className="text-sm space-y-1">
                  <li><strong>Chrome:</strong> Paramètres &gt; Confidentialité et sécurité &gt; Cookies</li>
                  <li><strong>Firefox:</strong> Options &gt; Vie privée et sécurité &gt; Cookies</li>
                  <li><strong>Safari:</strong> Préférences &gt; Confidentialité</li>
                  <li><strong>Edge:</strong> Paramètres &gt; Confidentialité &gt; Cookies</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Opposition aux cookies' : '6. Objecting to Cookies'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'La suppression ou le blocage des cookies peut affecter votre expérience utilisateur et limiter l\'accès à certaines fonctionnalités du site.'
                : 'Deleting or blocking cookies may affect your user experience and limit access to certain site features.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Cookies tiers' : '7. Third-Party Cookies'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Certains cookies sont déposés par des services tiers :'
                  : 'Some cookies are placed by third-party services:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Stripe / PayPal:</strong> {language === 'fr' ? 'pour sécuriser les paiements' : 'to secure payments'}</li>
                <li><strong>Google Analytics:</strong> {language === 'fr' ? 'pour mesurer l\'audience' : 'to measure audience'}</li>
                <li><strong>{language === 'fr' ? 'Réseaux sociaux' : 'Social networks'}:</strong> {language === 'fr' ? 'pour partager du contenu' : 'to share content'}</li>
              </ul>
              <p>
                {language === 'fr'
                  ? 'Ces tiers ont leur propre politique de confidentialité que nous vous encourageons à consulter.'
                  : 'These third parties have their own privacy policies that we encourage you to review.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '8. Contact' : '8. Contact'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p>
                {language === 'fr'
                  ? 'Pour toute question relative aux cookies, contactez-nous :'
                  : 'For any questions regarding cookies, contact us:'}
              </p>
              <p>Email: hello@luxiway.com</p>
              <p>{language === 'fr' ? 'Téléphone' : 'Phone'}: +33 6 01 96 33 52</p>
            </div>
          </section>

          <section className="mb-8">
            <p className="text-sm text-slate-600 italic">
              {language === 'fr'
                ? 'Date de dernière mise à jour : Janvier 2025'
                : 'Last updated: January 2025'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
