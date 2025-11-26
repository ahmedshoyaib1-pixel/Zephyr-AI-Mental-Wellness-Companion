import React, { useState, useEffect } from 'react';
import { LogIn, Mail, Globe } from 'lucide-react';
import { UserRole } from '../../App';

interface LoginScreenProps {
  onLogin: (role: UserRole) => void;
}

const LANGUAGE_KEY = 'zephyr-language-preference';

const languages = [
  { code: 'en-US', name: 'English' },
  { code: 'zh-CN', name: '中文 (简体)' },
  { code: 'hi-IN', name: 'हिन्दी' },
  { code: 'es-ES', name: 'Español' },
  { code: 'fr-FR', name: 'Français' },
  { code: 'ar-SA', name: 'العربية' },
  { code: 'bn-BD', name: 'বাংলা' },
  { code: 'ru-RU', name: 'Русский' },
  { code: 'pt-BR', name: 'Português' },
  { code: 'id-ID', name: 'Bahasa Indonesia' },
  { code: 'de-DE', name: 'Deutsch' },
  { code: 'ja-JP', name: '日本語' },
  { code: 'pa-IN', name: 'ਪੰਜਾਬੀ' },
  { code: 'jv-ID', name: 'Basa Jawa' },
  { code: 'ko-KR', name: '한국어' },
  { code: 'tr-TR', name: 'Türkçe' },
  { code: 'vi-VN', name: 'Tiếng Việt' },
  { code: 'it-IT', name: 'Italiano' },
  { code: 'th-TH', name: 'ไทย' },
  { code: 'pl-PL', name: 'Polski' },
];


const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<UserRole>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');

  useEffect(() => {
    const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (storedLanguage) {
      setSelectedLanguage(storedLanguage);
    }
  }, []);


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (email.trim() !== '' && password.trim() !== '') {
        onLogin(activeTab);
      } else {
        setError('Please enter both email and password.');
      }
      setIsLoading(false);
    }, 1000);
  };
  
  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResetMessage('');
    setTimeout(() => {
      // Simulate API call
      setResetMessage(`If an account with ${resetEmail} exists, a password reset link has been sent.`);
      setIsLoading(false);
    }, 1500);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    localStorage.setItem(LANGUAGE_KEY, newLang);
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-200 animate-fade-in">
        <div className="text-center mb-8">
           <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text">
            SereneU
          </h1>
          <p className="text-slate-500 mt-2 animate-pulse">Your AI Mental Wellness Companion</p>
        </div>

        {view === 'login' ? (
          <>
            <div className="flex border-b border-slate-200 mb-6">
              <button
                onClick={() => setActiveTab('user')}
                className={`w-1/3 py-3 text-sm font-semibold transition-colors ${
                  activeTab === 'user'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                User
              </button>
              <button
                onClick={() => setActiveTab('parent')}
                className={`w-1/3 py-3 text-sm font-semibold transition-colors ${
                  activeTab === 'parent'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Parent
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`w-1/3 py-3 text-sm font-semibold transition-colors ${
                  activeTab === 'admin'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Admin
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="password"className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>

              <div className="text-right">
                <button
                    type="button"
                    onClick={() => setView('forgot')}
                    className="text-sm font-medium text-blue-600 hover:underline"
                >
                    Forgot password?
                </button>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                  ) : (
                    <span className="flex items-center">
                      <LogIn size={18} className="mr-2" />
                      Sign In
                    </span>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
           <div className="animate-fade-in">
                <h2 className="text-xl font-semibold text-center text-slate-800 mb-2">Reset Password</h2>
                <p className="text-sm text-slate-500 text-center mb-6">Enter your email and we'll send you a link to get back into your account.</p>

                {resetMessage ? (
                     <div className="p-4 bg-green-100 text-green-800 border border-green-200 rounded-lg text-sm text-center">
                        {resetMessage}
                     </div>
                ) : (
                    <form onSubmit={handleForgotPassword} className="space-y-4">
                        <div>
                            <label htmlFor="reset-email" className="block text-sm font-medium text-slate-700">
                            Email Address
                            </label>
                            <input
                                id="reset-email"
                                name="reset-email"
                                type="email"
                                autoComplete="email"
                                required
                                value={resetEmail}
                                onChange={(e) => setResetEmail(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
                                >
                                {isLoading ? (
                                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                                ) : (
                                    <span className="flex items-center">
                                    <Mail size={18} className="mr-2" />
                                    Send Reset Link
                                    </span>
                                )}
                            </button>
                        </div>
                    </form>
                )}
                <div className="mt-4 text-center">
                     <button
                        type="button"
                        onClick={() => {
                            setView('login');
                            setResetMessage('');
                            setResetEmail('');
                        }}
                        className="text-sm font-medium text-blue-600 hover:underline"
                    >
                        Back to Login
                    </button>
                </div>
           </div>
        )}

        <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between text-sm">
                <label htmlFor="language-select" className="text-slate-600 font-medium flex items-center">
                    <Globe size={16} className="mr-2" /> Language
                </label>
                <select
                    id="language-select"
                    value={selectedLanguage}
                    onChange={handleLanguageChange}
                    className="p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 text-slate-800 bg-white"
                >
                    {languages.map(lang => (
                        <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                </select>
            </div>
        </div>

      </div>
    </div>
  );
};

export default LoginScreen;