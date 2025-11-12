# 🚀 LUXIWAY™ Production Deployment Security Checklist

**Version:** 1.0.0
**Last Updated:** October 1, 2025
**Purpose:** Pre-production security verification

---

## ✅ Pre-Deployment Checklist

### 🔒 Infrastructure & Hosting

#### DNS & Domain
- [ ] Domain registered and verified
- [ ] DNSSEC enabled
- [ ] CAA records configured
- [ ] SPF, DKIM, DMARC configured for emails

#### SSL/TLS
- [ ] Valid SSL certificate installed
- [ ] Certificate auto-renewal configured
- [ ] TLS 1.3 enabled (TLS 1.2 minimum)
- [ ] Strong cipher suites only
- [ ] Perfect Forward Secrecy (PFS) enabled
- [ ] OCSP stapling enabled

#### CDN & WAF
- [ ] Cloudflare (or equivalent) configured
- [ ] WAF rules enabled
- [ ] DDoS protection active
- [ ] Rate limiting configured:
  - [ ] Global: 100 req/min per IP
  - [ ] Login: 5 attempts / 15 min
  - [ ] Signup: 3 accounts / hour
  - [ ] API: 100 req/min per user
  - [ ] Checkout: 10 req/hour per user

#### Server Configuration
- [ ] Firewall rules configured (allow 80, 443 only)
- [ ] Unnecessary ports closed
- [ ] SSH key-based auth only (no passwords)
- [ ] Automatic security updates enabled
- [ ] Server hardening complete
- [ ] Non-root user for application
- [ ] File permissions restricted (644 files, 755 dirs)

---

### 🔐 Application Security

#### Environment Variables
- [ ] Production `.env` configured
- [ ] Secrets stored in vault (not in code)
- [ ] `VITE_SUPABASE_URL` set
- [ ] `VITE_SUPABASE_ANON_KEY` set
- [ ] Stripe keys configured (if applicable)
- [ ] PayPal keys configured (if applicable)
- [ ] SendGrid API key configured (if applicable)
- [ ] All secrets rotated (not using dev keys)

#### Build & Deployment
- [ ] Production build tested (`npm run build`)
- [ ] No errors in build output
- [ ] Bundle size acceptable (< 500 KB total)
- [ ] Sourcemaps disabled (`build.sourcemap: false`)
- [ ] Console logs removed in production
- [ ] Environment set to `NODE_ENV=production`

#### Security Headers
- [ ] HSTS header enabled (`max-age=31536000; includeSubDomains; preload`)
- [ ] CSP header configured
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY
- [ ] X-XSS-Protection: 1; mode=block
- [ ] Referrer-Policy: strict-origin-when-cross-origin
- [ ] Permissions-Policy configured
- [ ] Cross-Origin-Opener-Policy: same-origin
- [ ] Cross-Origin-Resource-Policy: same-origin
- [ ] Cross-Origin-Embedder-Policy: require-corp

#### Content Security Policy
```
Verify CSP is active:
default-src 'self';
script-src 'self' https://js.stripe.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: https:;
connect-src 'self' https://*.supabase.co https://api.stripe.com;
frame-src https://js.stripe.com https://hooks.stripe.com;
frame-ancestors 'none';
base-uri 'self';
form-action 'self' https://checkout.stripe.com;
object-src 'none';
```

- [ ] CSP tested in browser console (no violations)
- [ ] CSP report-uri configured (if using)

---

### 🛡️ Authentication & Authorization

#### Supabase Configuration
- [ ] Row Level Security (RLS) enabled on ALL tables
- [ ] RLS policies tested (users can only access own data)
- [ ] Service role key secured (not exposed to frontend)
- [ ] Anon key has minimal permissions
- [ ] Auth flow tested:
  - [ ] Signup
  - [ ] Login
  - [ ] Logout
  - [ ] Password reset
  - [ ] Email verification (if enabled)

#### Session Management
- [ ] JWT expiration set (1 hour recommended)
- [ ] Refresh token rotation enabled
- [ ] Cookies HttpOnly + Secure + SameSite=Strict
- [ ] Session invalidation on logout tested
- [ ] Concurrent session handling configured

#### Password Policy
- [ ] Minimum 12 characters enforced
- [ ] Complexity requirements active (uppercase, lowercase, number, special)
- [ ] Common passwords blocked
- [ ] Password strength indicator visible
- [ ] Account lockout after 5 failed attempts (15 min)

---

### 🔍 Input Validation & Sanitization

#### Form Validation
- [ ] Email validation active (`validateEmail()`)
- [ ] Password validation active (`validatePassword()`)
- [ ] Phone validation active (`validatePhone()`)
- [ ] Name validation active (`validateName()`)
- [ ] All user inputs sanitized

#### API Validation
- [ ] Server-side validation on ALL endpoints
- [ ] SQL injection protection (parameterized queries)
- [ ] XSS protection (auto-escaping)
- [ ] CSRF protection (SameSite cookies + tokens if needed)
- [ ] File upload validation (if applicable)

---

### 💳 Payment Security (PCI-DSS)

#### Stripe Integration
- [ ] Stripe Elements used (never collect card data directly)
- [ ] Stripe publishable key (not secret key) in frontend
- [ ] Stripe webhook signature verification enabled
- [ ] Idempotency keys used for payments
- [ ] 3D Secure 2 enabled
- [ ] Payment intent flow tested
- [ ] Refund process tested

#### PayPal Integration (if applicable)
- [ ] PayPal SDK integrated
- [ ] Webhook signature verification enabled
- [ ] Payment flow tested

#### Compliance
- [ ] No PAN (Primary Account Number) stored
- [ ] No CVV/CVC stored
- [ ] PCI-DSS SAQ-A or SAQ A-EP completed
- [ ] Payment logs do not contain sensitive data

---

### 🇪🇺 GDPR Compliance

#### Documentation
- [ ] Privacy Policy published and up-to-date
- [ ] Cookie Policy published and up-to-date
- [ ] Terms of Use published
- [ ] Terms of Sale published
- [ ] Legal Notice published
- [ ] DPA available for B2B clients

#### Consent Management
- [ ] Cookie consent banner working
- [ ] Granular consent (necessary, analytics, marketing)
- [ ] Consent easily withdrawable
- [ ] Consent stored securely

#### Data Subject Rights
- [ ] Right to access: Data export functionality
- [ ] Right to rectification: Profile editing
- [ ] Right to erasure: Account deletion
- [ ] Right to portability: JSON/CSV export
- [ ] Right to object: Marketing opt-out

#### Data Processing
- [ ] Data retention periods documented
- [ ] Data minimization applied
- [ ] Encryption at rest and in transit
- [ ] Data Processing Agreement (DPA) signed with sub-processors
- [ ] Transfer Impact Assessment for non-EU transfers (if applicable)

---

### 📊 Monitoring & Logging

#### Error Monitoring
- [ ] Sentry (or equivalent) configured
- [ ] Error alerts configured
- [ ] PII redaction in logs
- [ ] Error reporting tested

#### Security Logging
- [ ] Failed login attempts logged
- [ ] Account creation logged
- [ ] Password resets logged
- [ ] Suspicious activities logged
- [ ] Log retention policy: 90 days

#### Uptime Monitoring
- [ ] Uptime monitor configured (Pingdom, UptimeRobot)
- [ ] Alert threshold set (< 99% uptime)
- [ ] Status page configured

#### Performance Monitoring
- [ ] Performance metrics tracked
- [ ] Page load time < 3 seconds
- [ ] API response time < 500ms

---

### 🧪 Security Testing

#### Automated Testing
- [ ] SAST (Static Analysis) in CI/CD
- [ ] DAST (Dynamic Analysis) run
- [ ] Dependency scanning passed (no High/Critical CVEs)
- [ ] Secret scanning passed (no hardcoded secrets)

#### Manual Testing
- [ ] Authentication bypass attempts (failed ✓)
- [ ] Authorization checks (IDOR tests passed ✓)
- [ ] SQL injection tests (no vulnerabilities ✓)
- [ ] XSS tests (all inputs escaped ✓)
- [ ] CSRF tests (protected ✓)
- [ ] Session hijacking tests (failed ✓)
- [ ] Rate limiting tests (active ✓)
- [ ] File upload tests (if applicable, validated ✓)

#### Third-Party Audits
- [ ] SSL Labs test: A+ rating
- [ ] Mozilla Observatory: A+ rating
- [ ] Security Headers test: A+ rating
- [ ] OWASP ZAP scan: No High/Critical issues

---

### 📄 Documentation & Compliance

#### Security Documentation
- [ ] `SECURITY.md` complete and accessible
- [ ] `security.txt` published (RFC 9116)
- [ ] Incident response plan documented
- [ ] Disaster recovery plan documented
- [ ] Security contacts configured

#### Legal & Compliance
- [ ] Company information accurate:
  - [ ] SOUTH BUYER SASU
  - [ ] Capital: 100 000 €
  - [ ] RCS: POITIERS 888 173 937
  - [ ] Address: 81 Boulevard du Grand Cerf, 86000 Poitiers
  - [ ] Contact: hello@luxiway.com / +33 6 01 96 33 52
- [ ] Brand: LUXIWAY™ (no NOXY WIG™ references)
- [ ] Font: Montserrat applied globally

---

### 🔄 Backup & Recovery

#### Backups
- [ ] Database backups automated (daily)
- [ ] Backup encryption enabled
- [ ] Backup retention: 30 days
- [ ] Backup restoration tested (last 7 days)
- [ ] Off-site backup storage

#### Disaster Recovery
- [ ] RPO (Recovery Point Objective) documented: 24 hours
- [ ] RTO (Recovery Time Objective) documented: 4 hours
- [ ] Failover procedure documented
- [ ] Disaster recovery drill completed

---

### 🚦 Go / No-Go Decision

**Critical Requirements (MUST PASS)**
- [ ] All critical security headers configured
- [ ] HTTPS with HSTS enforced
- [ ] Authentication working correctly
- [ ] RLS policies active on all tables
- [ ] No secrets in code
- [ ] Build succeeds without errors
- [ ] No High/Critical vulnerabilities

**High Priority (RECOMMENDED)**
- [ ] Rate limiting active
- [ ] Monitoring configured
- [ ] Logging configured
- [ ] GDPR documentation complete
- [ ] SSL Labs A+ rating

**Medium Priority (NICE TO HAVE)**
- [ ] MFA for admin accounts
- [ ] Automated security testing in CI
- [ ] Penetration testing completed

---

## 🎯 Deployment Steps

### 1. Pre-Deployment Verification
```bash
# Run full test suite
npm run build
npm run typecheck
npm run lint

# Verify no secrets in code
grep -r "API_KEY\|SECRET\|PASSWORD" src/

# Check .env is gitignored
git check-ignore .env  # Should output: .env
```

### 2. Production Build
```bash
# Clean build
rm -rf dist/
npm run build

# Verify bundle size
ls -lh dist/assets/

# Test production build locally
npm run preview
```

### 3. Deploy to Hosting
```bash
# Example: Deploy to Vercel/Netlify/Cloudflare Pages
# Follow your hosting provider's deployment guide

# Verify deployment
curl -I https://luxiway.com  # Check headers
```

### 4. Post-Deployment Verification
- [ ] Visit site: https://luxiway.com
- [ ] Check HTTPS is enforced (http:// redirects to https://)
- [ ] Test login/signup flow
- [ ] Verify security headers (developer tools)
- [ ] Test CSP (check console for violations)
- [ ] Run SSL Labs test: https://www.ssllabs.com/ssltest/analyze.html?d=luxiway.com

### 5. Monitor for 24 Hours
- [ ] Check error logs for issues
- [ ] Monitor uptime (should be 100%)
- [ ] Review user feedback
- [ ] Check performance metrics

---

## 🚨 Rollback Plan

**If critical issues detected:**

1. **Immediate Rollback**
   ```bash
   # Revert to previous deployment
   # (hosting provider specific)
   ```

2. **Incident Response**
   - Notify security team
   - Document issue
   - Fix in development
   - Re-test before re-deploy

3. **Communication**
   - Notify users (if affected)
   - Post status update
   - Provide timeline for fix

---

## 📞 Emergency Contacts

**Security Team:** hello@luxiway.com
**On-Call:** +33 6 01 96 33 52
**CEO:** Venerand Bryan GBAGUIDI

**Escalation Path:**
1. Security Engineer (immediate)
2. Tech Lead (within 1 hour)
3. CEO (within 4 hours for major incidents)

---

## 📋 Sign-Off

**Deployment Checklist Completed By:**
- **Name:** _________________________
- **Role:** _________________________
- **Date:** _________________________
- **Signature:** _________________________

**Approved For Production By:**
- **Security Lead:** _________________________
- **Tech Lead:** _________________________
- **CEO:** _________________________

---

## 📄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2025-10-01 | Initial deployment checklist |

---

**Next Review:** After every deployment
**Document Owner:** Security Team

---

*Keep this checklist for every production deployment and store completed checklists for audit purposes.*
