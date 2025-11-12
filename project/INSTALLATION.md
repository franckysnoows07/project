# 📦 LUXIWAY™ - Guide d'Installation

**Version:** 1.0.0
**Date:** October 1, 2025

---

## 📋 Contenu du Package

Ce package contient le site web complet LUXIWAY™ avec :

- ✅ 12 pages fonctionnelles (Homepage, Contact, Shop, Checkout, Dashboard, 6 pages légales)
- ✅ Système de panier complet
- ✅ Formulaires de contact et commande
- ✅ Intégration Supabase
- ✅ Authentification utilisateur
- ✅ Design responsive premium
- ✅ Support multilingue (FR/EN)

---

## 🚀 Installation Rapide

### Prérequis

- **Node.js** >= 18.x ([Télécharger](https://nodejs.org/))
- **npm** >= 9.x (inclus avec Node.js)
- Compte **Supabase** (gratuit) : [supabase.com](https://supabase.com)

---

### Étape 1 : Extraire les fichiers

**Si vous avez un fichier .tar.gz :**
```bash
tar -xzf luxiway-site.tar.gz
cd project
```

**Si vous avez un fichier .zip :**
```bash
unzip luxiway-site.zip
cd project
```

---

### Étape 2 : Installer les dépendances

```bash
npm install
```

**Temps estimé :** 1-2 minutes

---

### Étape 3 : Configurer Supabase

#### 3.1 Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un compte gratuit
3. Créez un nouveau projet
4. Notez votre **URL** et **anon key**

#### 3.2 Configurer les variables d'environnement

Le fichier `.env` existe déjà. **Modifiez-le** avec vos identifiants Supabase :

```bash
# Ouvrez le fichier .env
nano .env
# ou
code .env
```

**Remplacez les valeurs :**
```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-anon-key-ici
```

#### 3.3 Créer les tables (migration)

La migration SQL est dans `supabase/migrations/20250930223809_create_initial_schema.sql`

**Exécutez-la dans Supabase :**

1. Ouvrez votre projet Supabase
2. Allez dans **SQL Editor**
3. Collez le contenu du fichier de migration
4. Cliquez **Run**

---

### Étape 4 : Lancer le serveur de développement

```bash
npm run dev
```

**Le serveur démarre sur :**
```
➜  Local:   http://localhost:5173/
```

**Ouvrez votre navigateur et accédez à http://localhost:5173/**

---

## 🎯 Commandes Disponibles

```bash
# Développement
npm run dev              # Démarre le serveur (port 5173)

# Production
npm run build            # Compile pour production
npm run preview          # Prévisualise le build

# Qualité
npm run lint             # Vérifie le code
npm run typecheck        # Vérifie TypeScript
```

---

## 📁 Structure du Projet

```
project/
├── src/
│   ├── components/          # Composants React
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Footer.tsx
│   │   ├── Services.tsx
│   │   ├── DigitalShop.tsx
│   │   ├── CAN2025Packs.tsx
│   │   ├── PriceCalculator.tsx
│   │   └── CookieBanner.tsx
│   ├── pages/               # Pages complètes
│   │   ├── Contact.tsx      # ⭐ Nouveau
│   │   ├── Shop.tsx         # ⭐ Nouveau
│   │   ├── Checkout.tsx     # ⭐ Nouveau
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LegalNotice.tsx
│   │   ├── TermsOfSale.tsx
│   │   ├── TermsOfUse.tsx
│   │   ├── PrivacyPolicy.tsx
│   │   ├── CookiePolicy.tsx
│   │   └── DPA.tsx
│   ├── contexts/            # Contextes React
│   │   ├── AuthContext.tsx
│   │   └── LanguageContext.tsx
│   ├── lib/                 # Utilitaires
│   │   ├── supabase.ts
│   │   └── security.ts
│   ├── App.tsx              # Composant principal
│   ├── main.tsx             # Point d'entrée
│   └── index.css            # Styles globaux
├── supabase/
│   └── migrations/          # Migrations base de données
├── public/                  # Fichiers statiques
├── .env                     # Variables d'environnement
├── vite.config.ts           # Configuration Vite
├── tailwind.config.js       # Configuration Tailwind
├── package.json             # Dépendances
└── README.md                # Documentation
```

---

## 🌐 Pages Disponibles

| URL | Description |
|-----|-------------|
| `/` | Homepage avec hero, services, boutique, packs CAN 2025 |
| `/#contact` | Page contact avec formulaire et WhatsApp |
| `/#shop` | Boutique digitale complète avec panier |
| `/#checkout` | Page de commande et paiement |
| `/#login` | Connexion utilisateur |
| `/#signup` | Inscription utilisateur |
| `/#dashboard` | Tableau de bord utilisateur (auth requis) |
| `/legal-notice` | Mentions légales |
| `/terms-of-sale` | Conditions générales de vente |
| `/terms-of-use` | Conditions générales d'utilisation |
| `/privacy` | Politique de confidentialité |
| `/cookies` | Politique cookies |
| `/dpa` | Data Processing Agreement (B2B) |

---

## 🔧 Configuration Avancée

### Base de Données (Optionnel)

**Peupler la table produits :**

```sql
-- Exemple d'insertion de produits
INSERT INTO products (name, name_en, description, description_en, category, price, currency, type, is_active)
VALUES
  ('Netflix Premium', 'Netflix Premium', 'Accès 4K', '4K Access', 'streaming', 12.99, 'EUR', 'digital', true),
  ('Disney+ Premium', 'Disney+ Premium', 'Tous contenus', 'All content', 'streaming', 8.99, 'EUR', 'digital', true);
```

### Personnalisation

**Modifier les couleurs (tailwind.config.js) :**
```javascript
theme: {
  extend: {
    colors: {
      primary: '#f59e0b',  // Amber
      secondary: '#0f172a', // Slate
    }
  }
}
```

**Modifier le branding :**
- Logo : `src/components/Navbar.tsx` (ligne 26)
- Footer : `src/components/Footer.tsx`
- Nom société : `src/components/Footer.tsx` (ligne 26)

---

## 📞 Configuration Contact

**Modifier les informations de contact :**

**Email :** `hello@luxiway.com`
- Fichier : `src/pages/Contact.tsx`
- Ligne 30 (mailto:)

**Téléphone / WhatsApp :** `+33 6 01 96 33 52`
- Fichier : `src/pages/Contact.tsx`
- Ligne 48 (wa.me)

**Adresse :**
- Fichier : `src/pages/Contact.tsx`
- Lignes 101-103

---

## 🚀 Déploiement Production

### Option 1 : Vercel (Recommandé)

```bash
npm install -g vercel
vercel login
vercel
```

### Option 2 : Netlify

```bash
npm run build
# Glissez-déposez le dossier 'dist' sur Netlify
```

### Option 3 : Build manuel

```bash
npm run build
# Le dossier 'dist' contient les fichiers à déployer
```

**⚠️ Important pour la production :**
- Configurez les variables d'environnement sur votre plateforme
- Activez HTTPS (obligatoire pour Supabase)
- Configurez les redirections pour SPA

---

## 🔒 Sécurité

### Variables d'environnement

**❌ Ne commitez JAMAIS le fichier .env !**

Le fichier `.gitignore` est déjà configuré pour l'exclure.

### Supabase Row Level Security (RLS)

Les politiques RLS sont définies dans la migration. Elles garantissent :
- ✅ Les utilisateurs n'accèdent qu'à leurs données
- ✅ Protection contre les accès non autorisés
- ✅ Validation au niveau base de données

---

## 🐛 Dépannage

### Erreur "Module not found"

```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 déjà utilisé

**Modifier le port dans `vite.config.ts` :**
```typescript
server: {
  port: 3000,  // Changez ici
}
```

### Erreur Supabase "Invalid API key"

1. Vérifiez votre `.env`
2. Copiez-collez les valeurs depuis Supabase Dashboard
3. Redémarrez le serveur (`Ctrl+C` puis `npm run dev`)

### Page blanche après build

Vérifiez que les variables d'environnement sont définies sur votre plateforme de déploiement.

---

## 📚 Documentation

- **Rapport d'audit complet :** `AUDIT_BUTTONS_REPORT.md`
- **Résumé rapide :** `BUTTONS_FIX_SUMMARY.txt`
- **Sécurité :** `ROLLBACK_SECURITY.md`
- **React :** [react.dev](https://react.dev)
- **Vite :** [vitejs.dev](https://vitejs.dev)
- **Supabase :** [supabase.com/docs](https://supabase.com/docs)
- **Tailwind CSS :** [tailwindcss.com](https://tailwindcss.com)

---

## ✅ Checklist Post-Installation

- [ ] Dependencies installées (`npm install`)
- [ ] Variables d'environnement configurées (`.env`)
- [ ] Migration Supabase exécutée
- [ ] Serveur de développement démarre (`npm run dev`)
- [ ] Site accessible sur http://localhost:5173/
- [ ] Page contact fonctionne
- [ ] Panier fonctionne (ajout produit)
- [ ] Checkout fonctionne
- [ ] Changement de langue fonctionne (FR/EN)

---

## 🆘 Support

**En cas de problème :**

1. Consultez `AUDIT_BUTTONS_REPORT.md` pour la documentation complète
2. Vérifiez la console navigateur (F12) pour les erreurs
3. Vérifiez la console terminal pour les erreurs serveur
4. Assurez-vous que Supabase est correctement configuré

**Contact :**
- Email : hello@luxiway.com
- WhatsApp : +33 6 01 96 33 52

---

## 🎉 Félicitations !

Votre site LUXIWAY™ est maintenant installé et fonctionnel !

**Prochaines étapes :**
1. Testez toutes les fonctionnalités
2. Personnalisez le contenu
3. Ajoutez vos produits réels
4. Configurez Stripe pour les paiements
5. Déployez en production

---

**Version:** 1.0.0
**Date:** October 1, 2025
**Build:** Production Ready ✅
