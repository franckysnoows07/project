import { useLanguage } from '../contexts/LanguageContext';

export default function PrivacyPolicy() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Politique de Confidentialité' : 'Privacy Policy'}
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Responsable du traitement' : '1. Data Controller'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p><strong>{language === 'fr' ? 'Responsable' : 'Controller'}:</strong> SOUTH BUYER SASU (LUXIWAY™)</p>
              <p><strong>{language === 'fr' ? 'Siège social' : 'Registered office'}:</strong> 81 Boulevard du Grand Cerf, 86000 Poitiers, France</p>
              <p><strong>Email:</strong> hello@luxiway.com</p>
              <p><strong>{language === 'fr' ? 'Téléphone' : 'Phone'}:</strong> +33 6 01 96 33 52</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Données collectées' : '2. Data Collected'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Dans le cadre de l\'utilisation de nos services, LUXIWAY™ est amenée à collecter et traiter les données personnelles suivantes :'
                  : 'In connection with the use of our services, LUXIWAY™ may collect and process the following personal data:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'fr' ? 'Données d\'identification' : 'Identification data'}:</strong> {language === 'fr' ? 'nom, prénom, date de naissance' : 'last name, first name, date of birth'}</li>
                <li><strong>{language === 'fr' ? 'Données de contact' : 'Contact data'}:</strong> {language === 'fr' ? 'adresse email, numéro de téléphone, adresse postale' : 'email address, phone number, postal address'}</li>
                <li><strong>{language === 'fr' ? 'Données de connexion' : 'Connection data'}:</strong> {language === 'fr' ? 'adresse IP, logs de connexion, cookies' : 'IP address, connection logs, cookies'}</li>
                <li><strong>{language === 'fr' ? 'Données de commande' : 'Order data'}:</strong> {language === 'fr' ? 'historique d\'achats, préférences, panier' : 'purchase history, preferences, cart'}</li>
                <li><strong>{language === 'fr' ? 'Données de paiement' : 'Payment data'}:</strong> {language === 'fr' ? 'informations bancaires (traitées par nos prestataires de paiement sécurisés)' : 'banking information (processed by our secure payment providers)'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Finalités et bases légales' : '3. Purposes and Legal Bases'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>{language === 'fr' ? 'Vos données sont traitées pour les finalités suivantes :' : 'Your data is processed for the following purposes:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'fr' ? 'Gestion des commandes et services' : 'Order and service management'}:</strong> {language === 'fr' ? 'exécution du contrat' : 'contract execution'}</li>
                <li><strong>{language === 'fr' ? 'Support client' : 'Customer support'}:</strong> {language === 'fr' ? 'intérêt légitime et exécution du contrat' : 'legitimate interest and contract execution'}</li>
                <li><strong>{language === 'fr' ? 'Communications marketing' : 'Marketing communications'}:</strong> {language === 'fr' ? 'consentement (opt-in)' : 'consent (opt-in)'}</li>
                <li><strong>{language === 'fr' ? 'Amélioration de nos services' : 'Improvement of our services'}:</strong> {language === 'fr' ? 'intérêt légitime' : 'legitimate interest'}</li>
                <li><strong>{language === 'fr' ? 'Respect des obligations légales' : 'Compliance with legal obligations'}:</strong> {language === 'fr' ? 'obligation légale (comptabilité, fiscalité)' : 'legal obligation (accounting, taxation)'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Destinataires des données' : '4. Data Recipients'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>{language === 'fr' ? 'Vos données peuvent être communiquées à :' : 'Your data may be shared with:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'fr' ? 'Personnel autorisé' : 'Authorized personnel'}:</strong> {language === 'fr' ? 'employés de LUXIWAY™ ayant besoin d\'accéder aux données dans le cadre de leurs fonctions' : 'LUXIWAY™ employees who need access to data as part of their duties'}</li>
                <li><strong>{language === 'fr' ? 'Sous-traitants' : 'Subcontractors'}:</strong>
                  <ul className="list-circle pl-6 mt-2 space-y-1">
                    <li>{language === 'fr' ? 'Hébergeur du site' : 'Site host'}</li>
                    <li>{language === 'fr' ? 'Processeurs de paiement (Stripe, PayPal - conformes PCI-DSS)' : 'Payment processors (Stripe, PayPal - PCI-DSS compliant)'}</li>
                    <li>{language === 'fr' ? 'Services d\'emailing' : 'Email services'}</li>
                    <li>{language === 'fr' ? 'Outils d\'analyse (anonymisés si possible)' : 'Analytics tools (anonymized when possible)'}</li>
                  </ul>
                </li>
                <li><strong>{language === 'fr' ? 'Autorités légales' : 'Legal authorities'}:</strong> {language === 'fr' ? 'en cas d\'obligation légale ou de demande judiciaire' : 'in case of legal obligation or judicial request'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Durée de conservation' : '5. Retention Period'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>{language === 'fr' ? 'Les données sont conservées pour les durées suivantes :' : 'Data is retained for the following periods:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'fr' ? 'Données de compte' : 'Account data'}:</strong> {language === 'fr' ? 'pendant la durée d\'activité du compte + 3 ans après la dernière activité' : 'during account activity period + 3 years after last activity'}</li>
                <li><strong>{language === 'fr' ? 'Données de commande' : 'Order data'}:</strong> {language === 'fr' ? '10 ans (obligations comptables et fiscales)' : '10 years (accounting and tax obligations)'}</li>
                <li><strong>{language === 'fr' ? 'Données marketing' : 'Marketing data'}:</strong> {language === 'fr' ? '3 ans à compter du dernier contact' : '3 years from last contact'}</li>
                <li><strong>{language === 'fr' ? 'Cookies' : 'Cookies'}:</strong> {language === 'fr' ? 'maximum 13 mois' : 'maximum 13 months'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Vos droits' : '6. Your Rights'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :'
                  : 'In accordance with the General Data Protection Regulation (GDPR), you have the following rights:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{language === 'fr' ? 'Droit d\'accès' : 'Right of access'}:</strong> {language === 'fr' ? 'obtenir une copie de vos données' : 'obtain a copy of your data'}</li>
                <li><strong>{language === 'fr' ? 'Droit de rectification' : 'Right to rectification'}:</strong> {language === 'fr' ? 'corriger des données inexactes ou incomplètes' : 'correct inaccurate or incomplete data'}</li>
                <li><strong>{language === 'fr' ? 'Droit à l\'effacement' : 'Right to erasure'}:</strong> {language === 'fr' ? 'demander la suppression de vos données dans certains cas' : 'request deletion of your data in certain cases'}</li>
                <li><strong>{language === 'fr' ? 'Droit d\'opposition' : 'Right to object'}:</strong> {language === 'fr' ? 's\'opposer au traitement pour des raisons légitimes' : 'object to processing for legitimate reasons'}</li>
                <li><strong>{language === 'fr' ? 'Droit à la limitation' : 'Right to restriction'}:</strong> {language === 'fr' ? 'limiter le traitement dans certaines conditions' : 'restrict processing under certain conditions'}</li>
                <li><strong>{language === 'fr' ? 'Droit à la portabilité' : 'Right to portability'}:</strong> {language === 'fr' ? 'récupérer vos données dans un format structuré' : 'retrieve your data in a structured format'}</li>
                <li><strong>{language === 'fr' ? 'Droit de retirer votre consentement' : 'Right to withdraw consent'}:</strong> {language === 'fr' ? 'à tout moment pour les traitements basés sur le consentement' : 'at any time for consent-based processing'}</li>
              </ul>
              <p className="mt-4">
                {language === 'fr'
                  ? 'Pour exercer vos droits, contactez-nous à : hello@luxiway.com ou +33 6 01 96 33 52'
                  : 'To exercise your rights, contact us at: hello@luxiway.com or +33 6 01 96 33 52'}
              </p>
              <p>
                {language === 'fr'
                  ? 'Vous disposez également du droit d\'introduire une réclamation auprès de la CNIL (www.cnil.fr).'
                  : 'You also have the right to lodge a complaint with the CNIL (www.cnil.fr).'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Sécurité des données' : '7. Data Security'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'LUXIWAY™ met en œuvre des mesures techniques et organisationnelles appropriées pour garantir la sécurité de vos données : chiffrement SSL/TLS, accès restreint, sauvegardes régulières, conformité PCI-DSS pour les paiements.'
                : 'LUXIWAY™ implements appropriate technical and organizational measures to ensure the security of your data: SSL/TLS encryption, restricted access, regular backups, PCI-DSS compliance for payments.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '8. Transferts internationaux' : '8. International Transfers'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Dans la mesure du possible, vos données sont hébergées et traitées au sein de l\'Union Européenne. Si un transfert hors UE est nécessaire, LUXIWAY™ s\'assure que des garanties appropriées sont en place (clauses contractuelles types, décisions d\'adéquation).'
                : 'Whenever possible, your data is hosted and processed within the European Union. If a transfer outside the EU is necessary, LUXIWAY™ ensures that appropriate safeguards are in place (standard contractual clauses, adequacy decisions).'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '9. Cookies' : '9. Cookies'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Pour en savoir plus sur les cookies utilisés sur notre site, veuillez consulter notre '
                : 'To learn more about the cookies used on our site, please see our '}
              <a href="/cookies" className="text-amber-600 hover:text-amber-700 underline">
                {language === 'fr' ? 'Politique Cookies' : 'Cookie Policy'}
              </a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '10. Modifications' : '10. Modifications'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'LUXIWAY™ se réserve le droit de modifier la présente politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec une date de mise à jour.'
                : 'LUXIWAY™ reserves the right to modify this privacy policy at any time. Any modifications will be published on this page with an update date.'}
            </p>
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
