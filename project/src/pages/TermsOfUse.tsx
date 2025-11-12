import { useLanguage } from '../contexts/LanguageContext';

export default function TermsOfUse() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Conditions Générales d\'Utilisation (CGU)' : 'Terms of Use'}
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Objet' : '1. Purpose'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les présentes Conditions Générales d\'Utilisation (CGU) définissent les règles d\'accès et d\'utilisation du site luxiway.com exploité par SOUTH BUYER SASU. L\'utilisation du site implique l\'acceptation pleine et entière des présentes CGU.'
                : 'These Terms of Use define the rules for accessing and using the luxiway.com website operated by SOUTH BUYER SASU. Use of the site implies full acceptance of these Terms of Use.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Accès au site' : '2. Site Access'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Le site est accessible gratuitement à tout utilisateur disposant d\'un accès Internet. Tous les coûts liés à l\'accès au site, que ce soient les frais matériels, logiciels ou d\'accès Internet, sont à la charge de l\'utilisateur.'
                  : 'The site is accessible free of charge to any user with Internet access. All costs related to accessing the site, whether hardware, software, or Internet access fees, are the user\'s responsibility.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'LUXIWAY™ se réserve le droit de suspendre, d\'interrompre ou de limiter l\'accès à tout ou partie du site, notamment pour des raisons de maintenance, sans préavis ni justification.'
                  : 'LUXIWAY™ reserves the right to suspend, interrupt, or limit access to all or part of the site, particularly for maintenance reasons, without notice or justification.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Création de compte' : '3. Account Creation'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'La création d\'un compte utilisateur peut être nécessaire pour accéder à certains services. L\'utilisateur doit fournir des informations exactes et complètes.'
                  : 'Creating a user account may be necessary to access certain services. Users must provide accurate and complete information.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'L\'utilisateur est responsable de la confidentialité de ses identifiants de connexion. Toute utilisation du compte est présumée émaner de son titulaire.'
                  : 'Users are responsible for the confidentiality of their login credentials. Any use of the account is presumed to come from its holder.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Propriété intellectuelle' : '4. Intellectual Property'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'L\'ensemble des contenus présents sur le site (textes, images, graphismes, logo, icônes, sons, logiciels) est la propriété exclusive de SOUTH BUYER SASU ou de ses partenaires.'
                  : 'All content on the site (texts, images, graphics, logos, icons, sounds, software) is the exclusive property of SOUTH BUYER SASU or its partners.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'La marque LUXIWAY™ est une marque déposée. Toute reproduction, représentation, utilisation ou adaptation, totale ou partielle, du site et de ses contenus, par quelque procédé que ce soit, est strictement interdite sans autorisation écrite préalable de SOUTH BUYER SASU.'
                  : 'The LUXIWAY™ trademark is a registered trademark. Any reproduction, representation, use, or adaptation, in whole or in part, of the site and its contents, by any means whatsoever, is strictly prohibited without prior written authorization from SOUTH BUYER SASU.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Utilisation du site' : '5. Site Use'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>{language === 'fr' ? 'L\'utilisateur s\'engage à :' : 'The user agrees to:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Ne pas utiliser le site à des fins illégales ou non autorisées' : 'Not use the site for illegal or unauthorized purposes'}</li>
                <li>{language === 'fr' ? 'Ne pas perturber ou tenter de perturber le fonctionnement du site' : 'Not disrupt or attempt to disrupt the operation of the site'}</li>
                <li>{language === 'fr' ? 'Ne pas extraire ou tenter d\'extraire des données du site de manière automatisée' : 'Not extract or attempt to extract data from the site in an automated manner'}</li>
                <li>{language === 'fr' ? 'Respecter les droits de propriété intellectuelle de LUXIWAY™' : 'Respect LUXIWAY™\'s intellectual property rights'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Responsabilités' : '6. Responsibilities'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'LUXIWAY™ s\'efforce de fournir des informations exactes et à jour, mais ne garantit pas l\'exactitude, la complétude ou l\'actualité des informations diffusées.'
                  : 'LUXIWAY™ strives to provide accurate and up-to-date information, but does not guarantee the accuracy, completeness, or timeliness of the information disseminated.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'LUXIWAY™ ne saurait être tenue responsable des dommages directs ou indirects résultant de l\'utilisation du site ou de l\'impossibilité d\'y accéder.'
                  : 'LUXIWAY™ cannot be held responsible for direct or indirect damages resulting from the use of the site or the inability to access it.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Liens hypertextes' : '7. Hyperlinks'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Le site peut contenir des liens vers des sites tiers. LUXIWAY™ n\'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.'
                : 'The site may contain links to third-party sites. LUXIWAY™ has no control over these sites and disclaims all responsibility for their content.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '8. Données personnelles' : '8. Personal Data'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Pour plus d\'informations sur le traitement de vos données personnelles, veuillez consulter notre '
                : 'For more information on the processing of your personal data, please see our '}
              <a href="/privacy" className="text-amber-600 hover:text-amber-700 underline">
                {language === 'fr' ? 'Politique de Confidentialité' : 'Privacy Policy'}
              </a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '9. Modifications des CGU' : '9. Modifications to Terms of Use'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'LUXIWAY™ se réserve le droit de modifier les présentes CGU à tout moment. Les modifications entrent en vigueur dès leur publication sur le site. Il est conseillé aux utilisateurs de consulter régulièrement les CGU.'
                : 'LUXIWAY™ reserves the right to modify these Terms of Use at any time. Modifications take effect upon publication on the site. Users are advised to regularly consult the Terms of Use.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '10. Droit applicable et juridiction' : '10. Applicable Law and Jurisdiction'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les présentes CGU sont régies par le droit français. Tout litige relatif à l\'interprétation ou à l\'exécution des présentes sera de la compétence exclusive des tribunaux français.'
                : 'These Terms of Use are governed by French law. Any dispute relating to the interpretation or execution of these terms shall fall under the exclusive jurisdiction of French courts.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '11. Contact' : '11. Contact'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p>
                {language === 'fr'
                  ? 'Pour toute question relative aux CGU, vous pouvez nous contacter :'
                  : 'For any questions regarding the Terms of Use, you can contact us:'}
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
