import { useLanguage } from '../contexts/LanguageContext';

export default function DPA() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Accord de Traitement des Données (DPA)' : 'Data Processing Agreement (DPA)'}
        </h1>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <p className="text-sm text-blue-900">
            {language === 'fr'
              ? 'Ce document s\'adresse aux clients professionnels (B2B) de LUXIWAY™ qui confient des données personnelles dans le cadre de nos services de conciergerie.'
              : 'This document is for LUXIWAY™\'s professional clients (B2B) who entrust personal data as part of our concierge services.'}
          </p>
        </div>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Définitions' : '1. Definitions'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                <strong>
                  {language === 'fr'
                    ? 'Responsable de traitement (Client)'
                    : 'Data Controller (Client)'}
                  :
                </strong>{' '}
                {language === 'fr'
                  ? 'L\'entreprise cliente qui détermine les finalités et moyens du traitement'
                  : 'The client company that determines the purposes and means of processing'}
              </p>

              <p>
                <strong>
                  {language === 'fr'
                    ? 'Sous-traitant (LUXIWAY™)'
                    : 'Processor (LUXIWAY™)'}
                  :
                </strong>{' '}
                SOUTH BUYER SASU (LUXIWAY™),{' '}
                {language === 'fr'
                  ? 'qui traite les données pour le compte du Client'
                  : 'which processes data on behalf of the Client'}
              </p>

              <p>
                <strong>RGPD:</strong>{' '}
                {language === 'fr'
                  ? 'Règlement Général sur la Protection des Données (UE) 2016/679'
                  : 'General Data Protection Regulation (EU) 2016/679'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Objet' : '2. Purpose'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Le présent DPA définit les conditions dans lesquelles LUXIWAY™ traite les données personnelles pour le compte du Client dans le cadre de la fourniture de services de conciergerie premium.'
                : 'This DPA defines the conditions under which LUXIWAY™ processes personal data on behalf of the Client as part of providing premium concierge services.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Description du traitement' : '3. Processing Description'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p><strong>{language === 'fr' ? 'Nature du traitement' : 'Nature of processing'}:</strong> {language === 'fr' ? 'Gestion de services de conciergerie (shopping, logistique, gastronomie, lifestyle)' : 'Management of concierge services (shopping, logistics, gastronomy, lifestyle)'}</p>
              <p><strong>{language === 'fr' ? 'Finalité du traitement' : 'Purpose of processing'}:</strong> {language === 'fr' ? 'Exécution des prestations commandées par le Client' : 'Execution of services ordered by the Client'}</p>
              <p><strong>{language === 'fr' ? 'Catégories de données' : 'Data categories'}:</strong></p>
              <ul className="list-disc pl-6 space-y-1">
                <li>{language === 'fr' ? 'Données d\'identification des bénéficiaires' : 'Beneficiary identification data'}</li>
                <li>{language === 'fr' ? 'Données de contact' : 'Contact data'}</li>
                <li>{language === 'fr' ? 'Préférences et demandes spécifiques' : 'Preferences and specific requests'}</li>
                <li>{language === 'fr' ? 'Historique des prestations' : 'Service history'}</li>
              </ul>
              <p><strong>{language === 'fr' ? 'Personnes concernées' : 'Data subjects'}:</strong> {language === 'fr' ? 'Employés, clients ou partenaires du Client bénéficiant des services' : 'Employees, customers, or partners of the Client benefiting from services'}</p>
              <p><strong>{language === 'fr' ? 'Durée' : 'Duration'}:</strong> {language === 'fr' ? 'Pendant la durée du contrat + période de conservation légale' : 'During contract duration + legal retention period'}</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Obligations de LUXIWAY™ (Sous-traitant)' : '4. LUXIWAY™ Obligations (Processor)'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p>{language === 'fr' ? 'LUXIWAY™ s\'engage à :' : 'LUXIWAY™ undertakes to:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Traiter les données uniquement sur instruction documentée du Client' : 'Process data only on documented instructions from the Client'}</li>
                <li>{language === 'fr' ? 'Garantir la confidentialité des personnes autorisées à traiter les données' : 'Ensure confidentiality of persons authorized to process data'}</li>
                <li>{language === 'fr' ? 'Mettre en œuvre des mesures de sécurité techniques et organisationnelles appropriées' : 'Implement appropriate technical and organizational security measures'}</li>
                <li>{language === 'fr' ? 'Assister le Client dans le respect des droits des personnes concernées' : 'Assist the Client in respecting data subjects\' rights'}</li>
                <li>{language === 'fr' ? 'Notifier toute violation de données dans les 48 heures' : 'Notify any data breach within 48 hours'}</li>
                <li>{language === 'fr' ? 'Supprimer ou restituer toutes les données à la fin du contrat' : 'Delete or return all data at the end of the contract'}</li>
                <li>{language === 'fr' ? 'Mettre à disposition toute information nécessaire pour démontrer la conformité' : 'Make available all information necessary to demonstrate compliance'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Mesures de sécurité' : '5. Security Measures'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p>{language === 'fr' ? 'LUXIWAY™ met en œuvre les mesures suivantes :' : 'LUXIWAY™ implements the following measures:'}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Chiffrement des données en transit (SSL/TLS) et au repos' : 'Encryption of data in transit (SSL/TLS) and at rest'}</li>
                <li>{language === 'fr' ? 'Contrôle d\'accès strict basé sur le principe du moindre privilège' : 'Strict access control based on the principle of least privilege'}</li>
                <li>{language === 'fr' ? 'Authentification forte (multi-facteurs)' : 'Strong authentication (multi-factor)'}</li>
                <li>{language === 'fr' ? 'Sauvegardes régulières et sécurisées' : 'Regular and secure backups'}</li>
                <li>{language === 'fr' ? 'Procédures de gestion des incidents de sécurité' : 'Security incident management procedures'}</li>
                <li>{language === 'fr' ? 'Formation régulière du personnel sur la protection des données' : 'Regular staff training on data protection'}</li>
                <li>{language === 'fr' ? 'Tests de sécurité périodiques' : 'Periodic security tests'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Sous-traitance ultérieure' : '6. Sub-processing'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'LUXIWAY™ peut recourir à des sous-traitants ultérieurs pour l\'exécution de certaines activités de traitement. La liste des sous-traitants actuels comprend :'
                  : 'LUXIWAY™ may use sub-processors for the execution of certain processing activities. The list of current sub-processors includes:'}
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>{language === 'fr' ? 'Hébergeur du site (localisation UE)' : 'Site host (EU location)'}</li>
                <li>Stripe / PayPal ({language === 'fr' ? 'paiements sécurisés' : 'secure payments'})</li>
                <li>{language === 'fr' ? 'Services d\'emailing (localisation UE)' : 'Email services (EU location)'}</li>
              </ul>
              <p>
                {language === 'fr'
                  ? 'Le Client sera informé de tout changement concernant les sous-traitants ultérieurs et pourra s\'y opposer.'
                  : 'The Client will be informed of any changes concerning sub-processors and may object.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Transferts internationaux' : '7. International Transfers'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les données sont principalement hébergées et traitées au sein de l\'Union Européenne. Tout transfert hors UE sera soumis aux garanties appropriées (clauses contractuelles types de la Commission européenne, décision d\'adéquation).'
                : 'Data is primarily hosted and processed within the European Union. Any transfer outside the EU will be subject to appropriate safeguards (European Commission standard contractual clauses, adequacy decision).'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '8. Droits des personnes concernées' : '8. Data Subjects\' Rights'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'LUXIWAY™ s\'engage à assister le Client dans la réponse aux demandes d\'exercice de droits (accès, rectification, effacement, limitation, opposition, portabilité) dans un délai de 5 jours ouvrés.'
                : 'LUXIWAY™ undertakes to assist the Client in responding to requests for the exercise of rights (access, rectification, erasure, restriction, objection, portability) within 5 business days.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '9. Gestion des incidents' : '9. Incident Management'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'En cas de violation de données personnelles, LUXIWAY™ s\'engage à :'
                  : 'In case of personal data breach, LUXIWAY™ undertakes to:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Notifier le Client dans les 48 heures suivant la découverte' : 'Notify the Client within 48 hours of discovery'}</li>
                <li>{language === 'fr' ? 'Fournir toutes les informations nécessaires pour documenter l\'incident' : 'Provide all information necessary to document the incident'}</li>
                <li>{language === 'fr' ? 'Mettre en œuvre des mesures correctives immédiates' : 'Implement immediate corrective measures'}</li>
                <li>{language === 'fr' ? 'Coopérer avec le Client pour minimiser l\'impact' : 'Cooperate with the Client to minimize impact'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '10. Audit et conformité' : '10. Audit and Compliance'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Le Client peut, sur demande raisonnable et avec un préavis de 30 jours, procéder ou faire procéder à un audit de conformité des traitements. Les coûts sont à la charge du Client sauf en cas de non-conformité avérée.'
                : 'Upon reasonable request and with 30 days\' notice, the Client may conduct or have conducted a compliance audit of processing. Costs are borne by the Client except in case of proven non-compliance.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '11. Durée et résiliation' : '11. Duration and Termination'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Le présent DPA entre en vigueur à la signature du contrat de service et reste applicable pendant toute sa durée.'
                  : 'This DPA enters into force upon signing of the service contract and remains applicable throughout its duration.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'À la fin du contrat, LUXIWAY™ s\'engage à, au choix du Client :'
                  : 'At the end of the contract, LUXIWAY™ undertakes to, at the Client\'s choice:'}
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>{language === 'fr' ? 'Supprimer toutes les données personnelles' : 'Delete all personal data'}</li>
                <li>{language === 'fr' ? 'Restituer les données dans un format structuré' : 'Return data in a structured format'}</li>
              </ul>
              <p>
                {language === 'fr'
                  ? 'Exception : données devant être conservées pour respecter une obligation légale.'
                  : 'Exception: data that must be retained to comply with a legal obligation.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '12. Contact' : '12. Contact'}
            </h2>
            <div className="text-slate-700 space-y-2">
              <p><strong>{language === 'fr' ? 'Sous-traitant (LUXIWAY™)' : 'Processor (LUXIWAY™)'}:</strong></p>
              <p>SOUTH BUYER SASU</p>
              <p>81 Boulevard du Grand Cerf, 86000 Poitiers, France</p>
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
