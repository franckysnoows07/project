import { useLanguage } from '../contexts/LanguageContext';

export default function TermsOfSale() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          {language === 'fr' ? 'Conditions Générales de Vente (CGV)' : 'Terms and Conditions of Sale'}
        </h1>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '1. Champ d\'application' : '1. Scope'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les présentes Conditions Générales de Vente (CGV) s\'appliquent à toutes les commandes passées sur le site luxiway.com par des clients professionnels ou particuliers. Elles régissent les relations contractuelles entre SOUTH BUYER SASU (LUXIWAY™) et ses clients pour l\'achat de services de conciergerie et de produits digitaux.'
                : 'These Terms and Conditions of Sale apply to all orders placed on luxiway.com by professional or individual customers. They govern contractual relationships between SOUTH BUYER SASU (LUXIWAY™) and its customers for the purchase of concierge services and digital products.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '2. Services proposés' : '2. Services Offered'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'LUXIWAY™ propose les services suivants :'
                  : 'LUXIWAY™ offers the following services:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Services de conciergerie premium (Personal Shopping, Logistique, Gastronomie, Lifestyle)' : 'Premium concierge services (Personal Shopping, Logistics, Gastronomy, Lifestyle)'}</li>
                <li>{language === 'fr' ? 'Vente de produits digitaux (abonnements streaming, cartes gaming, recharges télécom, e-commerce)' : 'Sale of digital products (streaming subscriptions, gaming cards, telecom top-ups, e-commerce)'}</li>
                <li>{language === 'fr' ? 'Packs exclusifs pour événements (ex: CAN 2025)' : 'Exclusive event packages (e.g., CAN 2025)'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '3. Processus de commande' : '3. Order Process'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Le client passe commande directement sur le site ou demande un devis via le calculateur de prix. Toute commande implique l\'acceptation pleine et entière des présentes CGV.'
                  : 'Customers place orders directly on the site or request a quote via the price calculator. Any order implies full acceptance of these Terms and Conditions.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'Les commandes sont confirmées par email à l\'adresse indiquée lors de l\'inscription.'
                  : 'Orders are confirmed by email to the address provided during registration.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '4. Prix et paiement' : '4. Prices and Payment'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Les prix sont indiqués en euros (€) toutes taxes comprises (TTC). LUXIWAY™ se réserve le droit de modifier ses prix à tout moment, mais les produits et services seront facturés sur la base des tarifs en vigueur au moment de la validation de la commande.'
                  : 'Prices are indicated in euros (€) including all taxes. LUXIWAY™ reserves the right to modify its prices at any time, but products and services will be invoiced based on the rates in effect at the time of order validation.'}
              </p>
              <p>
                <strong>{language === 'fr' ? 'Moyens de paiement acceptés :' : 'Accepted payment methods:'}</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{language === 'fr' ? 'Carte bancaire (via Stripe, certifié PCI-DSS)' : 'Credit card (via Stripe, PCI-DSS certified)'}</li>
                <li>PayPal</li>
              </ul>
              <p>
                {language === 'fr'
                  ? 'Le paiement est exigible immédiatement à la commande. Les transactions sont sécurisées et conformes aux normes PCI-DSS.'
                  : 'Payment is due immediately upon order. Transactions are secure and comply with PCI-DSS standards.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '5. Livraison' : '5. Delivery'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p><strong>{language === 'fr' ? 'Produits digitaux :' : 'Digital products:'}</strong></p>
              <p>
                {language === 'fr'
                  ? 'Les produits digitaux (codes, abonnements, cartes prépayées) sont livrés instantanément par email après validation du paiement.'
                  : 'Digital products (codes, subscriptions, prepaid cards) are delivered instantly by email after payment validation.'}
              </p>
              <p><strong>{language === 'fr' ? 'Services de conciergerie :' : 'Concierge services:'}</strong></p>
              <p>
                {language === 'fr'
                  ? 'Les délais de réalisation sont communiqués au cas par cas selon la nature de la prestation.'
                  : 'Delivery times are communicated on a case-by-case basis depending on the nature of the service.'}
              </p>
              <p><strong>{language === 'fr' ? 'Produits physiques (si applicable) :' : 'Physical products (if applicable):'}</strong></p>
              <p>
                {language === 'fr'
                  ? 'Les délais de livraison sont précisés lors de la commande et dépendent de la destination.'
                  : 'Delivery times are specified at the time of order and depend on the destination.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '6. Droit de rétractation' : '6. Right of Withdrawal'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'Conformément à l\'article L221-28 du Code de la consommation, le droit de rétractation ne peut être exercé pour les contenus numériques fournis immédiatement après conclusion du contrat et avec accord exprès du consommateur.'
                  : 'In accordance with Article L221-28 of the French Consumer Code, the right of withdrawal cannot be exercised for digital content provided immediately after conclusion of the contract and with the consumer\'s express agreement.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'Pour les services de conciergerie, le délai de rétractation est de 14 jours à compter de la conclusion du contrat, sauf si le service a déjà été exécuté avec votre accord.'
                  : 'For concierge services, the withdrawal period is 14 days from the conclusion of the contract, unless the service has already been performed with your agreement.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '7. Remboursement' : '7. Refund'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'En cas d\'exercice du droit de rétractation dans les conditions légales, le remboursement s\'effectuera dans un délai maximum de 14 jours par le même moyen de paiement utilisé lors de l\'achat.'
                : 'In case of exercise of the right of withdrawal under legal conditions, the refund will be made within a maximum of 14 days by the same payment method used at the time of purchase.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '8. Responsabilité' : '8. Liability'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'LUXIWAY™ s\'engage à fournir des services de qualité. Toutefois, la responsabilité de LUXIWAY™ ne saurait être engagée en cas de force majeure, de fait d\'un tiers, ou d\'utilisation non conforme des produits/services.'
                : 'LUXIWAY™ is committed to providing quality services. However, LUXIWAY™\'s liability cannot be engaged in case of force majeure, third-party action, or non-compliant use of products/services.'}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '9. Litiges et médiation' : '9. Disputes and Mediation'}
            </h2>
            <div className="text-slate-700 space-y-3">
              <p>
                {language === 'fr'
                  ? 'En cas de litige, le client est invité à contacter le service client de LUXIWAY™ en priorité : hello@luxiway.com ou +33 6 01 96 33 52.'
                  : 'In case of dispute, the customer is invited to contact LUXIWAY™\'s customer service first: hello@luxiway.com or +33 6 01 96 33 52.'}
              </p>
              <p>
                {language === 'fr'
                  ? 'Si aucune solution amiable n\'est trouvée, le client peut recourir à la médiation de la consommation.'
                  : 'If no amicable solution is found, the customer may resort to consumer mediation.'}
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              {language === 'fr' ? '10. Droit applicable' : '10. Applicable Law'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {language === 'fr'
                ? 'Les présentes CGV sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français seront seuls compétents.'
                : 'These Terms and Conditions are governed by French law. In case of dispute, and failing an amicable resolution, French courts shall have sole jurisdiction.'}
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
