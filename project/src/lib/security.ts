/**
 * Security Utilities for LUXIWAY™
 *
 * This module provides security functions for input validation,
 * sanitization, and protection against common web vulnerabilities.
 */

// Email validation (RFC 5322 simplified)
export function validateEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email) && email.length <= 320;
}

// Password strength validation
export interface PasswordStrength {
  isValid: boolean;
  score: number; // 0-100
  errors: string[];
}

export function validatePassword(password: string): PasswordStrength {
  const errors: string[] = [];
  let score = 0;

  // Minimum length (12 characters)
  if (password.length < 12) {
    errors.push('Password must be at least 12 characters long');
  } else {
    score += 25;
  }

  // Maximum length (128 characters to prevent DoS)
  if (password.length > 128) {
    errors.push('Password must not exceed 128 characters');
    return { isValid: false, score: 0, errors };
  }

  // Uppercase letter
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  } else {
    score += 25;
  }

  // Lowercase letter
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  } else {
    score += 25;
  }

  // Number
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  } else {
    score += 15;
  }

  // Special character
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character');
  } else {
    score += 10;
  }

  // Common passwords check (basic)
  const commonPasswords = ['password', '12345678', 'qwerty', 'admin', 'letmein'];
  if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
    errors.push('Password contains common patterns');
    score = Math.max(0, score - 50);
  }

  return {
    isValid: errors.length === 0,
    score: Math.min(100, score),
    errors,
  };
}

// Phone number validation (international format)
export function validatePhone(phone: string): boolean {
  // Remove spaces, dashes, parentheses
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');

  // Check for international format (+XX followed by 4-15 digits)
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  return phoneRegex.test(cleaned);
}

// Name validation (prevents XSS and injection)
export function validateName(name: string): boolean {
  // Allow letters, spaces, hyphens, apostrophes (2-100 chars)
  const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']{2,100}$/;
  return nameRegex.test(name.trim());
}

// Sanitize string (remove HTML tags and dangerous characters)
export function sanitizeString(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim();
}

// Sanitize HTML (very basic - for better protection, use DOMPurify)
export function sanitizeHTML(html: string): string {
  // Remove all HTML tags
  return html.replace(/<[^>]*>/g, '');
}

// Validate URL (prevents javascript:, data:, etc.)
export function validateURL(url: string): boolean {
  try {
    const parsed = new URL(url);
    // Only allow http and https protocols
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

// Rate limiting helper (client-side)
export class RateLimiter {
  private attempts: Map<string, number[]> = new Map();

  /**
   * Check if action is allowed based on rate limit
   * @param key - Unique identifier (e.g., 'login', 'signup')
   * @param maxAttempts - Maximum attempts allowed
   * @param windowMs - Time window in milliseconds
   * @returns true if allowed, false if rate limited
   */
  isAllowed(key: string, maxAttempts: number, windowMs: number): boolean {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];

    // Remove old attempts outside the window
    const recentAttempts = attempts.filter(time => now - time < windowMs);

    if (recentAttempts.length >= maxAttempts) {
      return false;
    }

    // Record new attempt
    recentAttempts.push(now);
    this.attempts.set(key, recentAttempts);

    return true;
  }

  /**
   * Get remaining attempts
   */
  getRemainingAttempts(key: string, maxAttempts: number, windowMs: number): number {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];
    const recentAttempts = attempts.filter(time => now - time < windowMs);
    return Math.max(0, maxAttempts - recentAttempts.length);
  }

  /**
   * Clear attempts for a key
   */
  clear(key: string): void {
    this.attempts.delete(key);
  }
}

// CSRF token generator (for future use)
export function generateCSRFToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Secure random string generator
export function generateSecureRandom(length: number = 32): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return btoa(String.fromCharCode(...array))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
    .substring(0, length);
}

// Check if running in secure context (HTTPS)
export function isSecureContext(): boolean {
  return window.isSecureContext;
}

// Content Security Policy violation reporter
export function reportCSPViolation(violation: SecurityPolicyViolationEvent): void {
  console.warn('CSP Violation:', {
    blockedURI: violation.blockedURI,
    violatedDirective: violation.violatedDirective,
    originalPolicy: violation.originalPolicy,
  });

  // In production, send to logging service
  // fetch('/api/csp-report', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ violation }),
  // });
}

// Initialize CSP violation reporting
if (typeof window !== 'undefined') {
  document.addEventListener('securitypolicyviolation', reportCSPViolation);
}

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateURL,
  sanitizeString,
  sanitizeHTML,
  RateLimiter,
  generateCSRFToken,
  generateSecureRandom,
  isSecureContext,
  reportCSPViolation,
};
