# 🔧 Dépannage : Serveur de Développement LUXIWAY™

**Guide de résolution rapide pour les problèmes de connexion au dev server**

---

## ❌ Problème : "a refusé de se connecter"

### Symptômes
```
localhost:5173 a refusé de se connecter
ERR_CONNECTION_REFUSED
```

### Causes Possibles & Solutions

---

## 0️⃣ WebContainer / StackBlitz (NOUVEAU) 🆕

**Symptôme:**
```
*.webcontainer-api.io a refusé de se connecter
ERR_CONNECTION_REFUSED dans iframe de prévisualisation
```

**Cause:**
Configuration serveur incompatible avec environnements sandbox (StackBlitz, CodeSandbox, GitHub Codespaces).

**Solution:**
✅ **CORRIGÉ dans la dernière version !**

Vérifier `vite.config.ts` contient :
```typescript
server: {
  host: isDev ? true : '0.0.0.0',  // ✓ Écoute toutes interfaces
  strictPort: false,                // ✓ Port flexible
  cors: isDev,                      // ✓ CORS activé en dev
}

// CSP permissive
frame-ancestors *  // En dev seulement

// Pas de X-Frame-Options en dev
if (!isDev && !isWebContainer) {
  res.setHeader('X-Frame-Options', 'DENY');
}
```

**Si le problème persiste :**
Consulter le guide détaillé → `WEBCONTAINER_FIX.md`

---

## 1️⃣ Le serveur n'est pas démarré

**Vérification:**
```bash
# Vérifier si le serveur tourne
lsof -i :5173
# ou
netstat -an | grep 5173
```

**Solution:**
```bash
# Démarrer le serveur de dev
npm run dev

# Devrait afficher :
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://192.168.x.x:5173/  ← Important pour WebContainer
# ➜  press h to show help
```

---

## 2️⃣ Port 5173 déjà utilisé

**Symptôme:**
```
Port 5173 is in use, trying another one...
Error: Port 5173 is already in use
```

**Solution A - Tuer le processus:**
```bash
# Trouver le processus
lsof -ti:5173

# Tuer le processus
kill -9 $(lsof -ti:5173)

# Redémarrer
npm run dev
```

**Solution B - Utiliser un autre port:**
```bash
# Modifier vite.config.ts
server: {
  port: 5174,  // Changez le port
}
```

---

## 3️⃣ HSTS bloque localhost HTTP

**Symptôme:**
- Navigateur redirige automatiquement vers HTTPS
- `localhost` → `https://localhost:5173`
- Erreur SSL/TLS

**Cause:**
Headers HSTS appliqués par erreur en mode dev

**Solution:**
✅ **DÉJÀ CORRIGÉ** dans la nouvelle configuration

Vérifier que `vite.config.ts` contient :
```typescript
headers: isDev
  ? {
      // Dev : Pas de HSTS
      'Cross-Origin-Opener-Policy': 'unsafe-none',
    }
  : {
      // Prod : HSTS actif
      'Strict-Transport-Security': '...',
    }
```

**Si le problème persiste (cache navigateur):**

**Chrome/Edge:**
1. Allez à `chrome://net-internals/#hsts`
2. Section "Delete domain security policies"
3. Entrez `localhost`
4. Cliquez "Delete"
5. Redémarrez le navigateur

**Firefox:**
1. Fermez tous les onglets
2. Supprimez `SiteSecurityServiceState.txt` dans le profil Firefox
3. Redémarrez Firefox

**Safari:**
1. Préférences → Avancées → Cocher "Afficher menu Développement"
2. Développement → Vider les caches
3. Historique → Effacer l'historique

---

## 4️⃣ CSP bloque le chargement

**Symptôme:**
```
Refused to load the script because it violates the following
Content Security Policy directive: "script-src 'self'"
```

**Solution:**
✅ **DÉJÀ CORRIGÉ** dans la nouvelle configuration

CSP Dev autorise maintenant `localhost:*` :
```typescript
script-src 'self' 'unsafe-inline' 'unsafe-eval'
  http://localhost:*
  ws://localhost:*
```

**Vérification:**
```bash
# Tester les headers
curl -I http://localhost:5173 | grep -i content-security

# Devrait contenir "localhost"
```

---

## 5️⃣ COEP/COOP bloque les ressources

**Symptôme:**
```
Cross-Origin-Embedder-Policy: require-corp
blocked by CORS policy
```

**Solution:**
✅ **DÉJÀ CORRIGÉ** dans la nouvelle configuration

COEP désactivé en dev :
```typescript
// Dev : Pas de COEP
headers: {
  'Cross-Origin-Resource-Policy': 'cross-origin',
}
```

---

## 6️⃣ WebSocket (HMR) ne fonctionne pas

**Symptôme:**
```
WebSocket connection to 'ws://localhost:5173/' failed
[vite] failed to connect to websocket
```

**Solution A - Vérifier la configuration:**
```typescript
// vite.config.ts devrait avoir :
server: {
  hmr: {
    protocol: 'ws',
    host: 'localhost',
  },
}
```

**Solution B - Pare-feu:**
```bash
# macOS
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add node
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --unblock node

# Linux (UFW)
sudo ufw allow 5173/tcp

# Windows
# Autoriser Node.js dans le Pare-feu Windows
```

**Solution C - VPN/Proxy:**
- Désactiver temporairement le VPN
- Configurer le proxy pour exclure localhost

---

## 7️⃣ NODE_ENV incorrect

**Symptôme:**
Headers de production appliqués en dev

**Vérification:**
```bash
echo $NODE_ENV
# Devrait être vide ou "development"
```

**Solution:**
```bash
# Forcer le mode dev
NODE_ENV=development npm run dev

# Ou définir dans .env.local
echo "NODE_ENV=development" > .env.local
```

---

## 8️⃣ Permissions fichiers

**Symptôme:**
```
EACCES: permission denied
```

**Solution:**
```bash
# Réparer les permissions
chmod -R 755 node_modules
chmod -R 755 src

# Si nécessaire, réinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 9️⃣ Cache navigateur

**Symptôme:**
Anciennes erreurs persistent après correction

**Solution:**

**Chrome/Edge:**
- `Ctrl + Shift + Delete` → Vider le cache
- Ou `Ctrl + Shift + R` (hard refresh)

**Firefox:**
- `Ctrl + Shift + Delete` → Tout effacer
- Ou `Ctrl + F5` (hard refresh)

**Safari:**
- `Cmd + Option + E` → Vider les caches

---

## 🔟 Vérification Supabase

**Symptôme:**
```
Failed to fetch
CORS error with Supabase
```

**Solution:**

1. **Vérifier .env:**
```bash
cat .env
# Doit contenir :
VITE_SUPABASE_URL=https://xyz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

2. **Configurer CORS Supabase:**
- Dashboard Supabase → Settings → API
- "Additional Origins" → Ajouter `http://localhost:5173`
- Sauvegarder

3. **Redémarrer dev server:**
```bash
# Tuer et redémarrer
pkill -f vite
npm run dev
```

---

## 🧪 Tests Rapides

### Test 1 : Serveur accessible
```bash
curl -I http://localhost:5173
# Devrait retourner 200 OK
```

### Test 2 : Headers corrects
```bash
curl -I http://localhost:5173 | grep -E "X-Frame|CSP|HSTS"
# X-Frame-Options: DENY ✓
# Content-Security-Policy: ...localhost... ✓
# Strict-Transport-Security: ABSENT ✓ (dev)
```

### Test 3 : HMR fonctionne
1. Modifier `src/App.tsx`
2. Sauvegarder
3. Vérifier que la page se rafraîchit automatiquement

### Test 4 : Console propre
- F12 → Console
- Aucune erreur CSP
- Aucune erreur CORS
- Message Vite : `[vite] connected`

---

## 📋 Checklist de Dépannage

Suivez ces étapes dans l'ordre :

- [ ] 1. Le serveur est démarré (`npm run dev`)
- [ ] 2. Port 5173 libre (pas de conflit)
- [ ] 3. HSTS effacé du cache navigateur
- [ ] 4. NODE_ENV = development
- [ ] 5. vite.config.ts utilise mode adaptatif
- [ ] 6. Cache navigateur vidé
- [ ] 7. Pare-feu autorise port 5173
- [ ] 8. .env configuré correctement
- [ ] 9. Supabase CORS autorise localhost
- [ ] 10. Permissions fichiers correctes

---

## 🆘 Réinitialisation Complète

**Si rien ne fonctionne, réinitialisation complète :**

```bash
# 1. Arrêter tous les processus Node
pkill -f node
pkill -f vite

# 2. Nettoyer les caches
rm -rf node_modules
rm -rf dist
rm -rf .vite
rm package-lock.json

# 3. Réinstaller
npm install

# 4. Effacer cache navigateur
# (voir section 9 ci-dessus)

# 5. Redémarrer
npm run dev

# 6. Tester
curl -I http://localhost:5173
```

---

## 🔍 Logs de Debug

### Activer logs verbose Vite
```bash
# Démarrer avec debug
DEBUG=vite:* npm run dev
```

### Vérifier console navigateur
1. F12 → Network
2. Filtrer par "localhost"
3. Vérifier status codes (devrait être 200)
4. Vérifier response headers

### Vérifier console terminal
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

---

## 📞 Support

**Si le problème persiste :**

1. **Collecter informations :**
```bash
# Système
node --version
npm --version
uname -a  # Linux/Mac
systeminfo  # Windows

# Vérifier port
lsof -i :5173

# Headers
curl -I http://localhost:5173 > headers.txt

# Logs
npm run dev > dev-logs.txt 2>&1
```

2. **Contacter support :**
- Email : hello@luxiway.com
- Téléphone : +33 6 01 96 33 52
- Joindre : `headers.txt` + `dev-logs.txt`

---

## ✅ Vérification Finale

**Une fois résolu, tout devrait fonctionner :**

✅ `npm run dev` démarre sans erreur
✅ Console affiche : `Local: http://localhost:5173/`
✅ Navigateur affiche le site LUXIWAY™
✅ HMR fonctionne (changements instantanés)
✅ Console navigateur sans erreurs
✅ React DevTools fonctionne
✅ Montserrat s'affiche correctement
✅ Supabase Auth fonctionne

---

## 📚 Ressources

- [Vite Troubleshooting](https://vitejs.dev/guide/troubleshooting.html)
- [Chrome HSTS Removal](https://www.thesslstore.com/blog/clear-hsts-settings-chrome-firefox/)
- [Supabase CORS](https://supabase.com/docs/guides/api/cors)

---

**Document Version :** 1.0.0
**Dernière Mise à Jour :** October 1, 2025
**Auteur :** Full-Stack Security Engineer

---

*Gardez ce guide à portée de main pour un dépannage rapide du serveur de développement.*
