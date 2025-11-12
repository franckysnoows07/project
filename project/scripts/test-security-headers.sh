#!/bin/bash

# 🔒 LUXIWAY™ Security Headers Test Script
# Tests security headers in development and production modes

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   LUXIWAY™ Security Headers Test Suite        ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════╝${NC}"
echo ""

# Function to check if a header exists
check_header() {
    local url=$1
    local header=$2
    local expected=$3

    result=$(curl -s -I "$url" | grep -i "$header:" || echo "")

    if [ -z "$result" ]; then
        echo -e "${RED}✗${NC} $header: ${RED}MISSING${NC}"
        return 1
    elif [ -n "$expected" ]; then
        if echo "$result" | grep -q "$expected"; then
            echo -e "${GREEN}✓${NC} $header: ${GREEN}OK${NC}"
            return 0
        else
            echo -e "${YELLOW}⚠${NC} $header: ${YELLOW}PRESENT BUT UNEXPECTED VALUE${NC}"
            echo "   Found: $result"
            return 1
        fi
    else
        echo -e "${GREEN}✓${NC} $header: ${GREEN}PRESENT${NC}"
        return 0
    fi
}

# Test Development Server
echo -e "${BLUE}Testing Development Server (http://localhost:5173)${NC}"
echo "=================================================="
echo ""

if ! curl -s http://localhost:5173 > /dev/null 2>&1; then
    echo -e "${RED}✗ Dev server not running!${NC}"
    echo "Please start it with: npm run dev"
    echo ""
    DEV_RUNNING=false
else
    DEV_RUNNING=true
    echo -e "${GREEN}✓ Dev server is running${NC}"
    echo ""

    echo "Expected Headers (Dev Mode):"
    echo "----------------------------"
    check_header "http://localhost:5173" "X-Content-Type-Options" "nosniff"
    check_header "http://localhost:5173" "X-Frame-Options" "DENY"
    check_header "http://localhost:5173" "X-XSS-Protection" "1; mode=block"
    check_header "http://localhost:5173" "Referrer-Policy" "strict-origin-when-cross-origin"
    check_header "http://localhost:5173" "Permissions-Policy"
    check_header "http://localhost:5173" "Content-Security-Policy"

    echo ""
    echo "Should NOT be present in Dev:"
    echo "-----------------------------"
    hsts=$(curl -s -I http://localhost:5173 | grep -i "Strict-Transport-Security:" || echo "")
    if [ -z "$hsts" ]; then
        echo -e "${GREEN}✓${NC} Strict-Transport-Security: ${GREEN}ABSENT (correct for dev)${NC}"
    else
        echo -e "${RED}✗${NC} Strict-Transport-Security: ${RED}PRESENT (should be absent in dev!)${NC}"
    fi

    coep=$(curl -s -I http://localhost:5173 | grep -i "Cross-Origin-Embedder-Policy:" || echo "")
    if [ -z "$coep" ]; then
        echo -e "${GREEN}✓${NC} Cross-Origin-Embedder-Policy: ${GREEN}ABSENT (correct for dev)${NC}"
    else
        echo -e "${RED}✗${NC} Cross-Origin-Embedder-Policy: ${RED}PRESENT (may block HMR!)${NC}"
    fi

    echo ""
    echo "CSP Details (should include localhost):"
    echo "---------------------------------------"
    csp=$(curl -s -I http://localhost:5173 | grep -i "Content-Security-Policy:" || echo "Not found")
    if echo "$csp" | grep -q "localhost"; then
        echo -e "${GREEN}✓${NC} CSP includes 'localhost' ${GREEN}(correct for dev)${NC}"
    else
        echo -e "${RED}✗${NC} CSP missing 'localhost' ${RED}(HMR may not work!)${NC}"
    fi
fi

echo ""
echo ""

# Test Production Build
echo -e "${BLUE}Testing Production Build (http://localhost:4173)${NC}"
echo "=================================================="
echo ""

if ! curl -s http://localhost:4173 > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠ Production preview server not running${NC}"
    echo "To test production build:"
    echo "  1. npm run build"
    echo "  2. npm run preview"
    echo "  3. Run this script again"
    echo ""
    PROD_RUNNING=false
else
    PROD_RUNNING=true
    echo -e "${GREEN}✓ Production preview server is running${NC}"
    echo ""

    echo "Expected Headers (Production Mode):"
    echo "-----------------------------------"
    check_header "http://localhost:4173" "X-Content-Type-Options" "nosniff"
    check_header "http://localhost:4173" "X-Frame-Options" "DENY"
    check_header "http://localhost:4173" "X-XSS-Protection" "1; mode=block"
    check_header "http://localhost:4173" "Referrer-Policy" "strict-origin-when-cross-origin"
    check_header "http://localhost:4173" "Permissions-Policy"
    check_header "http://localhost:4173" "Content-Security-Policy"
    check_header "http://localhost:4173" "Strict-Transport-Security" "max-age"
    check_header "http://localhost:4173" "Cross-Origin-Opener-Policy" "same-origin"
    check_header "http://localhost:4173" "Cross-Origin-Resource-Policy" "same-origin"
    check_header "http://localhost:4173" "Cross-Origin-Embedder-Policy" "require-corp"

    echo ""
    echo "CSP Details (should NOT include localhost):"
    echo "-------------------------------------------"
    csp=$(curl -s -I http://localhost:4173 | grep -i "Content-Security-Policy:" || echo "Not found")
    if echo "$csp" | grep -q "localhost"; then
        echo -e "${RED}✗${NC} CSP includes 'localhost' ${RED}(should be removed in prod!)${NC}"
    else
        echo -e "${GREEN}✓${NC} CSP does not include 'localhost' ${GREEN}(correct for prod)${NC}"
    fi
fi

echo ""
echo ""

# Summary
echo -e "${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║              Test Summary                      ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════╝${NC}"
echo ""

if [ "$DEV_RUNNING" = true ]; then
    echo -e "${GREEN}✓${NC} Development server: TESTED"
else
    echo -e "${YELLOW}⚠${NC} Development server: NOT TESTED (not running)"
fi

if [ "$PROD_RUNNING" = true ]; then
    echo -e "${GREEN}✓${NC} Production build: TESTED"
else
    echo -e "${YELLOW}⚠${NC} Production build: NOT TESTED (not running)"
fi

echo ""
echo "Next Steps:"
echo "-----------"
if [ "$DEV_RUNNING" = false ]; then
    echo "1. Start dev server: npm run dev"
fi
if [ "$PROD_RUNNING" = false ]; then
    echo "2. Build and preview: npm run build && npm run preview"
fi
echo "3. Deploy to production"
echo "4. Test deployed site with:"
echo "   - https://securityheaders.com/"
echo "   - https://www.ssllabs.com/ssltest/"
echo "   - https://observatory.mozilla.org/"
echo ""

echo -e "${BLUE}════════════════════════════════════════════════${NC}"
echo ""
