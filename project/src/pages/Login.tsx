import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const { language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-24 pb-16">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-3xl">L</span>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">
            {language === 'fr' ? 'Connexion' : 'Login'}
          </h1>
          <p className="text-slate-600 text-center mb-8">
            {language === 'fr'
              ? 'Accédez à votre espace LUXIWAY™'
              : 'Access your LUXIWAY™ account'
            }
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {language === 'fr' ? 'Email' : 'Email'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="hello@luxiway.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {language === 'fr' ? 'Mot de passe' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500" />
                <span className="ml-2 text-sm text-slate-600">
                  {language === 'fr' ? 'Se souvenir de moi' : 'Remember me'}
                </span>
              </label>
              <a href="#forgot-password" className="text-sm text-amber-600 hover:text-amber-700 font-semibold">
                {language === 'fr' ? 'Mot de passe oublié ?' : 'Forgot password?'}
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              {language === 'fr' ? 'Se connecter' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              {language === 'fr' ? 'Pas encore de compte ?' : "Don't have an account?"}{' '}
              <a href="#signup" className="text-amber-600 hover:text-amber-700 font-semibold">
                {language === 'fr' ? 'Créer un compte' : 'Sign up'}
              </a>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              {language === 'fr'
                ? 'En vous connectant, vous acceptez nos CGU et notre Politique de confidentialité.'
                : 'By signing in, you agree to our Terms of Use and Privacy Policy.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
