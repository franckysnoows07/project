import { useLanguage } from '../contexts/LanguageContext';

export default function LegalNotice() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Mentions Légales' : 'Legal Notice'}
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Identification de l\'entreprise' : '1. Company Identification'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p><strong>{language === 'fr' ? 'Nom commercial' : 'Trade name'}:</strong> LUXIWAY™</p>
              <p><strong>{language === 'fr' ? 'Raison sociale' : 'Corporate name'}:</strong> SOUTH BUYER SASU</p>
              <p><strong>{language === 'fr' ? 'Forme juridique' : 'Legal form'}:</strong> {language === 'fr' ? 'Société par Actions Simplifiée à Associé Unique (SASU)' : 'Simplified Joint Stock Company with Sole Shareholder (SASU)'}</p>
              <p><strong>{language === 'fr' ? 'Capital social' : 'Share capital'}:</strong> 100 000 €</p>
              <p><strong>{language === 'fr' ? 'Siège social' : 'Registered office'}:</strong> 81 Boulevard du Grand Cerf, 86000 Poitiers, France</p>
              <p><strong>RCS:</strong> 888 173 937 RCS POITIERS</p>
              <p><strong>{language === 'fr' ? 'Numéro de gestion' : 'Management number'}:</strong> 2020B00571</p>
              <p><strong>{language === 'fr' ? 'Numéro de TVA intracommunautaire' : 'VAT number'}:</strong> FR14888173937</p>
              <p><strong>{language === 'fr' ? 'Greffe' : 'Registry'}:</strong> Tribunal de Commerce de Poitiers – 4 BD de Lattre de Tassigny – 86036 POITIERS CEDEX</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Direction de la publication' : '2. Publication Director'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p><strong>{language === 'fr' ? 'Président et Directeur de la publication' : 'President and Publication Director'}:</strong> Venerand Bryan GBAGUIDI</p>
              <p><strong>{language === 'fr' ? 'Date de naissance' : 'Date of birth'}:</strong> 10/05/1983</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Contact' : '3. Contact'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p><strong>{language === 'fr' ? 'Téléphone' : 'Phone'}:</strong> +33 6 01 96 33 52</p>
              <p><strong>Email:</strong> hello@luxiway.com</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Hébergement' : '4. Hosting'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p><strong>{language === 'fr' ? 'Hébergeur' : 'Host'}:</strong> [Nom de l'hébergeur]</p>
              <p><strong>{language === 'fr' ? 'Adresse' : 'Address'}:</strong> [Adresse de l'hébergeur]</p>
              <p><strong>{language === 'fr' ? 'Téléphone' : 'Phone'}:</strong> [Téléphone de l'hébergeur]</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Propriété intellectuelle' : '5. Intellectual Property'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p>
                {language === 'fr'
                  ? 'La marque LUXIWAY™ est une marque déposée détenue par SOUTH BUYER SASU. Tous les contenus présents sur ce site (textes, images, graphismes, logos, icônes, sons, logiciels) sont la propriété exclusive de SOUTH BUYER SASU ou de ses partenaires et sont protégés par les lois françaises et internationales relatives à la propriété intellectuelle.'
                  : 'The LUXIWAY™ trademark is a registered trademark owned by SOUTH BUYER SASU. All content on this site (texts, images, graphics, logos, icons, sounds, software) is the exclusive property of SOUTH BUYER SASU or its partners and is protected by French and international intellectual property laws.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de SOUTH BUYER SASU.'
                  : 'Any reproduction, representation, modification, publication, or adaptation of all or part of the site elements, regardless of the means or process used, is prohibited without prior written authorization from SOUTH BUYER SASU.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Activité principale' : '6. Main Activity'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p>
                {language === 'fr'
                  ? 'Centrale d\'achat non alimentaire et services de conciergerie haut de gamme entre l\'Europe et l\'Afrique.'
                  : 'Non-food purchasing center and high-end concierge services between Europe and Africa.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Données personnelles' : '7. Personal Data'}
            </h2>
            <div className="space-y-2 text-slate-700">
              <p>
                {language === 'fr'
                  ? 'Pour plus d\'informations sur le traitement de vos données personnelles, veuillez consulter notre '
                  : 'For more information on the processing of your personal data, please see our '}
                <a href="/privacy" className="text-amber-600 hover:text-amber-700 underline">
                  {language === 'fr' ? 'Politique de Confidentialité' : 'Privacy Policy'}
                </a>.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
