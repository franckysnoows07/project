#!/bin/bash

# 🚀 LUXIWAY™ - Script de Démarrage Dev (WebContainer Compatible)
# Nom de code: Paul
# Date: October 1, 2025

set -e

echo "════════════════════════════════════════════════════"
echo "  🚀 LUXIWAY™ - Démarrage Serveur Dev"
echo "════════════════════════════════════════════════════"
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 1. Détection environnement
echo -e "${BLUE}[1/5]${NC} Détection environnement..."
if [[ "$SHELL" == *"jsh"* ]]; then
    echo -e "${GREEN}✓${NC} Environnement: WebContainer/StackBlitz"
    ENV_TYPE="webcontainer"
elif [[ -n "$CODESPACES" ]]; then
    echo -e "${GREEN}✓${NC} Environnement: GitHub Codespaces"
    ENV_TYPE="codespaces"
elif [[ -n "$GITPOD_WORKSPACE_ID" ]]; then
    echo -e "${GREEN}✓${NC} Environnement: Gitpod"
    ENV_TYPE="gitpod"
else
    echo -e "${GREEN}✓${NC} Environnement: Local"
    ENV_TYPE="local"
fi
echo ""

# 2. Vérification Node/npm
echo -e "${BLUE}[2/5]${NC} Vérification Node.js..."
NODE_VERSION=$(node --version 2>/dev/null || echo "non installé")
NPM_VERSION=$(npm --version 2>/dev/null || echo "non installé")
echo -e "${GREEN}✓${NC} Node: $NODE_VERSION"
echo -e "${GREEN}✓${NC} npm: $NPM_VERSION"
echo ""

# 3. Vérification dépendances
echo -e "${BLUE}[3/5]${NC} Vérification dépendances..."
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠${NC} node_modules absent, installation..."
    npm install --silent
    echo -e "${GREEN}✓${NC} Dépendances installées"
else
    echo -e "${GREEN}✓${NC} Dépendances présentes"
fi
echo ""

# 4. Vérification configuration
echo -e "${BLUE}[4/5]${NC} Vérification vite.config.ts..."
if grep -q "host: '0.0.0.0'" vite.config.ts; then
    echo -e "${GREEN}✓${NC} Host configuré: 0.0.0.0 (WebContainer compatible)"
else
    echo -e "${RED}✗${NC} Host non configuré correctement"
    exit 1
fi

if grep -q "port: 5173" vite.config.ts; then
    echo -e "${GREEN}✓${NC} Port configuré: 5173"
else
    echo -e "${RED}✗${NC} Port non configuré"
    exit 1
fi
echo ""

# 5. Démarrage serveur
echo -e "${BLUE}[5/5]${NC} Démarrage serveur Vite..."
echo ""
echo "════════════════════════════════════════════════════"
echo -e "${GREEN}  ✓ Serveur prêt à démarrer${NC}"
echo "════════════════════════════════════════════════════"
echo ""
echo -e "${YELLOW}URL attendue :${NC}"
case $ENV_TYPE in
    webcontainer)
        echo "  → https://***.webcontainer-api.io"
        ;;
    codespaces)
        echo "  → https://***-5173.githubpreview.dev"
        ;;
    gitpod)
        echo "  → https://5173-***.gitpod.io"
        ;;
    local)
        echo "  → http://localhost:5173"
        echo "  → http://0.0.0.0:5173"
        ;;
esac
echo ""
echo -e "${BLUE}Démarrage en cours...${NC}"
echo ""

# Export NODE_ENV pour être sûr
export NODE_ENV=development

# Démarrage Vite
exec npm run dev
