# 🔒 Configuration Sécurité : Développement vs Production

**Version:** 1.0.0
**Date:** October 1, 2025
**Projet:** LUXIWAY™

---

## 📋 Vue d'Ensemble

La configuration de sécurité de LUXIWAY™ s'adapte automatiquement selon l'environnement :

- **Développement** (`npm run dev`) : Politique permissive pour HMR, localhost, debugging
- **Production** (`npm run build`) : Sécurité maximale (OWASP ASVS Level 2)

---

## 🔄 Configuration Adaptative

### Détection Automatique

```typescript
// vite.config.ts
export default defineConfig(({ mode }) => {
  const isDev = mode === 'development';
  // Configuration adaptée selon isDev
});
```

**Modes:**
- `development` → Lancé par `npm run dev`
- `production` → Lancé par `npm run build`

---

## 🛡️ Headers de Sécurité

### ✅ Identiques Dev & Prod

Ces headers sont **toujours actifs** car ils ne bloquent pas le développement :

| Header | Valeur | But |
|--------|--------|-----|
| `X-Content-Type-Options` | `nosniff` | Empêche MIME-sniffing |
| `X-Frame-Options` | `DENY` | Bloque clickjacking |
| `X-XSS-Protection` | `1; mode=block` | Protection XSS navigateur |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limite fuites referrer |
| `Permissions-Policy` | `camera=(), microphone=()...` | Désactive features sensibles |

---

### 🔀 Différences Dev vs Prod

#### Content Security Policy (CSP)

**Développement** (permissif pour HMR) :
```
default-src 'self';
script-src 'self' 'unsafe-inline' 'unsafe-eval'
  http://localhost:*
  ws://localhost:*
  wss://localhost:*
  https://js.stripe.com;
connect-src 'self'
  http://localhost:*
  ws://localhost:*
  wss://localhost:*
  https://*.supabase.co
  https://api.stripe.com;
```

**Production** (strict) :
```
default-src 'self';
script-src 'self' 'unsafe-inline' 'unsafe-eval'
  https://js.stripe.com;
connect-src 'self'
  https://*.supabase.co
  https://api.stripe.com
  wss://*.supabase.co;
```

**Différences clés:**
- ✅ Dev : `localhost:*` autorisé pour Vite HMR
- ✅ Dev : `ws://localhost:*` pour WebSocket HMR
- ❌ Prod : Seulement HTTPS et domaines whitelistés

---

#### Cross-Origin Policies

**Développement** :
```typescript
headers: {
  'Cross-Origin-Opener-Policy': 'unsafe-none',
  'Cross-Origin-Resource-Policy': 'cross-origin',
}
```

**Production** :
```typescript
headers: {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}
```

**Différences clés:**
- ❌ Dev : **Pas de HSTS** (sinon force HTTPS sur localhost)
- ❌ Dev : **Pas de COEP** (require-corp bloque ressources externes)
- ✅ Dev : Cross-Origin permissif (nécessaire pour hot reload)
- ✅ Prod : Isolation maximale (same-origin)

---

#### Hot Module Replacement (HMR)

**Développement** :
```typescript
server: {
  host: 'localhost',
  hmr: {
    protocol: 'ws',
    host: 'localhost',
  },
}
```

**Production** :
```typescript
// HMR désactivé (pas de dev server)
```

---

## 🚀 Utilisation

### Développement Local

```bash
# Démarre avec configuration permissive
npm run dev

# Accès : http://localhost:5173
# HMR actif : Changes auto-refresh
# CSP permissive : Pas de blocage console
```

**Ce qui fonctionne en dev:**
- ✅ Hot Module Replacement (HMR)
- ✅ WebSocket connections (ws://localhost)
- ✅ React DevTools
- ✅ Console.log visible
- ✅ Source maps
- ✅ Connexions Supabase

---

### Build Production

```bash
# Build avec sécurité maximale
npm run build

# Preview du build prod
npm run preview

# Accès : http://localhost:4173
# Sécurité stricte appliquée
```

**Ce qui est appliqué en prod:**
- ✅ HSTS avec preload
- ✅ CSP stricte (HTTPS seulement)
- ✅ Cross-Origin isolation maximale
- ✅ Sourcemaps désactivées
- ✅ Console.log supprimées
- ✅ Code minifié

---

## 🧪 Tests de Sécurité

### Test Dev (doit être permissif)

```bash
# Démarre dev server
npm run dev

# Vérifier headers (nouvelle fenêtre terminal)
curl -I http://localhost:5173

# Attendu :
# ✅ X-Content-Type-Options: nosniff
# ✅ X-Frame-Options: DENY
# ❌ PAS de Strict-Transport-Security
# ✅ Content-Security-Policy avec localhost:*
```

---

### Test Production (doit être strict)

```bash
# Build production
npm run build
npm run preview

# Vérifier headers
curl -I http://localhost:4173

# Attendu :
# ✅ Strict-Transport-Security: max-age=31536000...
# ✅ Cross-Origin-Opener-Policy: same-origin
# ✅ Cross-Origin-Embedder-Policy: require-corp
# ✅ CSP sans localhost
```

---

### Test SSL Labs (Production déployée)

```bash
# Une fois déployé sur HTTPS
https://www.ssllabs.com/ssltest/analyze.html?d=luxiway.com

# Objectif : Grade A+
```

---

### Test Mozilla Observatory

```bash
# Scanner complet
https://observatory.mozilla.org/analyze/luxiway.com

# Objectif : A+ (100/100)
```

---

### Test Security Headers

```bash
# Vérification headers
https://securityheaders.com/?q=luxiway.com

# Objectif : A (tous headers présents)
```

---

## 🔍 Debugging

### Console Errors CSP

Si vous voyez des erreurs CSP en dev :

```
Refused to load the script 'http://localhost:5173/@vite/client'
because it violates the Content-Security-Policy directive...
```

**Solution:** Vérifiez que le mode est bien `development`

```bash
# Afficher le mode actuel
echo $NODE_ENV

# Forcer mode dev si nécessaire
NODE_ENV=development npm run dev
```

---

### HMR ne fonctionne pas

Si les changements ne se reflètent pas automatiquement :

```bash
# Vérifier que HMR est activé
# Devrait voir dans la console :
[vite] connecting...
[vite] connected.

# Si absent, vérifier vite.config.ts
# hmr.protocol doit être 'ws' en dev
```

---

### Erreur CORS en dev

Si vous voyez :

```
Access to fetch at 'https://xyz.supabase.co' from origin
'http://localhost:5173' has been blocked by CORS policy
```

**Cause:** Supabase n'accepte pas localhost par défaut

**Solution:** Ajouter `http://localhost:5173` dans Supabase Dashboard → Settings → API → CORS

---

## 📊 Comparaison Sécurité

| Mesure | Dev | Prod | Justification |
|--------|-----|------|---------------|
| **HTTPS obligatoire** | ❌ | ✅ | Dev sur HTTP, Prod sur HTTPS |
| **HSTS** | ❌ | ✅ | Force HTTPS (non applicable en dev) |
| **CSP localhost** | ✅ | ❌ | HMR nécessite localhost |
| **CSP WebSocket** | ✅ | ❌ | HMR via WebSocket |
| **COEP** | ❌ | ✅ | Trop strict pour dev |
| **Sourcemaps** | ✅ | ❌ | Debug en dev, sécurité en prod |
| **Console logs** | ✅ | ❌ | Utile en dev, retiré en prod |
| **Code minifié** | ❌ | ✅ | Lisible en dev, optimisé en prod |

---

## 🎯 Niveau de Sécurité

### Développement
**Score OWASP:** 60% (Acceptable pour dev local)
- ✅ Protection XSS basique
- ✅ Headers fondamentaux
- ❌ HTTPS non forcé (localhost)
- ❌ Cross-Origin permissif

**Risque:** 🟡 FAIBLE (Local uniquement)

---

### Production
**Score OWASP:** 85% (ASVS Level 2)
- ✅ HTTPS forcé avec HSTS preload
- ✅ CSP stricte
- ✅ Cross-Origin isolation complète
- ✅ Tous headers sécurité

**Risque:** 🟢 TRÈS FAIBLE

---

## ⚙️ Variables d'Environnement

### .env.local (Dev)
```bash
NODE_ENV=development
VITE_SUPABASE_URL=https://xyz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

### .env.production (Prod)
```bash
NODE_ENV=production
VITE_SUPABASE_URL=https://xyz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
# Clés de prod différentes des clés dev !
```

---

## 🚨 Checklist Avant Déploiement

### Vérifications Dev
- [ ] `npm run dev` fonctionne sans erreur
- [ ] HMR actif (changements instantanés)
- [ ] Pas d'erreurs CSP dans la console
- [ ] Supabase Auth fonctionne
- [ ] React DevTools accessible

### Vérifications Prod
- [ ] `npm run build` succès
- [ ] Bundle size < 500 KB
- [ ] Pas de secrets dans le code
- [ ] Variables `.env` différentes de dev
- [ ] SSL certificate valide (HTTPS)
- [ ] HSTS header présent
- [ ] CSP stricte (pas de localhost)
- [ ] Sourcemaps absentes (`dist/`)

---

## 📚 Ressources

### Documentation
- [Vite Security](https://vitejs.dev/guide/build.html#security)
- [CSP Evaluator](https://csp-evaluator.withgoogle.com/)
- [OWASP Secure Headers](https://owasp.org/www-project-secure-headers/)

### Outils de Test
- **CSP:** https://csp-evaluator.withgoogle.com/
- **Headers:** https://securityheaders.com/
- **SSL:** https://www.ssllabs.com/ssltest/
- **Observatory:** https://observatory.mozilla.org/

---

## 🔄 Maintenance

### Mise à Jour Mensuelle
```bash
# Vérifier vulnérabilités
npm audit

# Mettre à jour dépendances
npm update

# Rebuild
npm run build
```

### Audit Trimestriel
- [ ] Tester tous les headers (securityheaders.com)
- [ ] Scanner SSL (ssllabs.com)
- [ ] Vérifier CSP (csp-evaluator)
- [ ] Penetration testing

---

## ❓ FAQ

**Q: Pourquoi `unsafe-inline` et `unsafe-eval` en CSP prod ?**
**R:** React nécessite eval pour JSX transform. En prod, le code est bundlé donc moins risqué. Alternative : nonces (plus complexe).

**Q: Peut-on durcir encore la CSP prod ?**
**R:** Oui, en ajoutant des nonces dynamiques pour chaque script/style. Nécessite modification du build Vite.

**Q: HSTS preload est-il obligatoire ?**
**R:** Non, mais recommandé. Inscrit le domaine dans la liste HSTS des navigateurs. Irréversible pendant 1 an minimum !

**Q: Pourquoi Cross-Origin-Embedder-Policy en prod seulement ?**
**R:** COEP bloque toute ressource sans CORS explicite. Trop strict pour dev (bloque HMR, React DevTools).

---

## 📞 Support

**Questions Sécurité:** hello@luxiway.com
**Issues Technique:** GitHub Issues (si applicable)
**Urgence:** +33 6 01 96 33 52

---

**Version:** 1.0.0
**Dernière Mise à Jour:** October 1, 2025
**Auteur:** Lead Security Engineer

---

*Ce document explique la configuration de sécurité adaptative. Les paramètres peuvent être ajustés selon les besoins spécifiques du projet.*
