import React, { useState } from 'react';
import { Shield, ShoppingCart, Heart, GitCompare, Globe, Menu, X, User, ShieldCheck, Download, Sun, Moon } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { UserProfile, Language } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  userProfile: UserProfile | null;
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  onOpenCart: () => void;
  onOpenCompare: () => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  userProfile,
  cartCount,
  wishlistCount,
  compareCount,
  onOpenCart,
  onOpenCompare,
  onLogout,
  theme,
  onToggleTheme
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t('home') },
    { id: 'products', label: t('products') },
    { id: 'blog', label: t('blog') },
    { id: 'downloads', label: t('downloads'), icon: Download },
    { id: 'contact', label: t('contact') }
  ];

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
  };

  const selectLanguage = (lang: Language) => {
    setLanguage(lang);
    setLangDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-gray-800/60 shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-2 cursor-pointer group"
          id="brand-logo"
        >
          <div className="relative p-2 bg-zinc-100 dark:bg-gradient-to-br dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-zinc-500/30 rounded-xl group-hover:border-zinc-400 transition-all shadow-[0_0_15px_rgba(255,255,255,0.08)]">
            <Shield className="w-7 h-7 text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
          </div>
          <div>
            <span className="font-sans font-extrabold text-xl tracking-wider text-zinc-900 dark:text-white">
              PRO<span className="text-zinc-600 dark:text-zinc-300">SECURITY</span>.AZ
            </span>
            <div className="font-mono text-[8px] text-gray-400 dark:text-gray-500 tracking-widest uppercase">
              Security Equipment & Systems
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 font-sans text-sm font-semibold rounded-full transition-colors ${
                  isActive ? 'text-zinc-900 dark:text-zinc-200' : 'text-gray-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-zinc-100 dark:bg-zinc-500/10 border border-zinc-200 dark:border-zinc-500/20 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-4">
          {/* Theme Toggler */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 bg-zinc-100 dark:bg-gray-900 hover:bg-zinc-200 dark:hover:bg-gray-800 border border-zinc-200 dark:border-gray-800 rounded-xl text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-300 transition-all cursor-pointer shadow-sm"
            id="theme-toggler-btn"
            title={theme === 'dark' ? 'Açıq rejim' : 'Qaranlıq rejim'}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-yellow-500 animate-pulse" />
            ) : (
              <Moon className="w-5 h-5 text-zinc-700" />
            )}
          </button>

          {/* Product Comparison Trigger */}
          <button
            onClick={onOpenCompare}
            className="relative p-2.5 bg-zinc-100 dark:bg-gray-900 hover:bg-zinc-200 dark:hover:bg-gray-800 border border-zinc-200 dark:border-gray-800 rounded-xl transition-all hover:border-zinc-400 dark:hover:border-zinc-500/30 group"
            title={t('comparison')}
            id="compare-trigger-btn"
          >
            <GitCompare className="w-5 h-5 text-zinc-600 dark:text-gray-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors" />
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-zinc-900 dark:bg-zinc-300 text-white dark:text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-md">
                {compareCount}
              </span>
            )}
          </button>

          {/* Wishlist Trigger */}
          <button
            onClick={() => handleNavClick('products?filter=wishlist')}
            className="relative p-2.5 bg-zinc-100 dark:bg-gray-900 hover:bg-zinc-200 dark:hover:bg-gray-800 border border-zinc-200 dark:border-gray-800 rounded-xl transition-all hover:border-zinc-400 dark:hover:border-zinc-500/30 group"
            title={t('wishlist')}
            id="wishlist-trigger-btn"
          >
            <Heart className="w-5 h-5 text-zinc-600 dark:text-gray-400 group-hover:text-red-500 transition-colors" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-zinc-900 dark:bg-zinc-300 text-white dark:text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-md">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-zinc-100 dark:bg-gray-900 hover:bg-zinc-200 dark:hover:bg-gray-800 border border-zinc-200 dark:border-gray-800 rounded-xl transition-all hover:border-zinc-400 dark:hover:border-zinc-500/30 group"
            title={t('cart')}
            id="cart-trigger-btn"
          >
            <ShoppingCart className="w-5 h-5 text-zinc-600 dark:text-gray-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-zinc-900 dark:bg-zinc-300 text-white dark:text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-md animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-2 bg-zinc-100 dark:bg-gray-900 hover:bg-zinc-200 dark:hover:bg-gray-800 border border-zinc-200 dark:border-gray-800 rounded-xl text-zinc-700 dark:text-gray-300 text-xs font-mono tracking-wider transition-all uppercase cursor-pointer"
              id="lang-dropdown-btn"
            >
              <Globe className="w-4 h-4 text-zinc-500 dark:text-gray-400" />
              {language}
            </button>
            <AnimatePresence>
              {langDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-28 bg-white dark:bg-[#0e1118] border border-zinc-200 dark:border-gray-800 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    {(['az', 'en', 'ru'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => selectLanguage(lang)}
                        className={`w-full text-left px-4 py-2 text-xs font-mono uppercase hover:bg-zinc-100 dark:hover:bg-zinc-500/10 hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors ${
                          language === lang ? 'text-zinc-900 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-500/5 font-semibold' : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {lang === 'az' ? 'AZ' : lang === 'en' ? 'EN' : 'RU'}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Auth Buttons */}
          <div className="border-l border-zinc-200 dark:border-gray-800 pl-4 flex items-center gap-2">
            {userProfile ? (
              <div className="flex items-center gap-2">
                {userProfile.role === 'admin' ? (
                  <button
                    onClick={() => handleNavClick('admin')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-500/10 border border-zinc-200 dark:border-zinc-500/30 hover:border-zinc-400 dark:hover:border-zinc-500/50 rounded-lg text-zinc-800 dark:text-zinc-300 text-xs font-semibold transition-all cursor-pointer shadow-sm"
                    title={t('admin')}
                    id="header-admin-btn"
                  >
                    <ShieldCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <span>Admin</span>
                  </button>
                ) : (
                  <div className="flex flex-col items-end">
                    <span className="text-zinc-800 dark:text-white text-xs font-semibold max-w-[100px] truncate">{userProfile.fullName}</span>
                    <span className="text-[10px] font-mono text-zinc-500 dark:text-gray-500 capitalize">{userProfile.role}</span>
                  </div>
                )}
                <button
                  onClick={onLogout}
                  className="p-2.5 bg-zinc-100 dark:bg-gray-900 hover:bg-red-500/10 hover:text-red-500 dark:hover:text-red-400 border border-zinc-200 dark:border-gray-800 text-zinc-500 dark:text-gray-400 transition-all cursor-pointer"
                  title={t('logout')}
                  id="header-logout-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-gradient-to-r dark:from-zinc-400 dark:to-slate-200 text-white dark:text-black font-sans text-sm font-semibold rounded-xl hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all cursor-pointer hover:brightness-110"
                id="header-login-btn"
              >
                <User className="w-4 h-4 text-white dark:text-black" />
                <span>{t('login')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          {/* Small Cart Trigger */}
          <button onClick={onOpenCart} className="relative p-2 bg-zinc-100 dark:bg-gray-900 border border-zinc-200 dark:border-gray-800 rounded-lg">
            <ShoppingCart className="w-5 h-5 text-zinc-600 dark:text-gray-400" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-zinc-900 dark:bg-zinc-300 text-white dark:text-black text-[9px] font-bold px-1 py-0.5 rounded-full min-w-[16px] text-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-zinc-100 dark:bg-gray-900 border border-zinc-200 dark:border-gray-800 rounded-lg text-zinc-600 dark:text-gray-400 focus:outline-none"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-200 dark:border-gray-800/80 bg-white dark:bg-black/95 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl font-sans text-base font-semibold transition-colors ${
                    currentView === item.id ? 'bg-zinc-100 dark:bg-zinc-500/10 text-zinc-900 dark:text-zinc-300' : 'text-zinc-700 dark:text-gray-300 hover:bg-zinc-50 dark:hover:bg-gray-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="border-t border-zinc-200 dark:border-gray-800 pt-4 flex flex-col gap-3">
                {/* Mobile Language selector */}
                <div className="flex items-center justify-between px-4 py-2">
                  <span className="text-zinc-600 dark:text-gray-400 text-sm font-sans flex items-center gap-2">
                    <Globe className="w-4 h-4 text-zinc-400" /> Dil (Language)
                  </span>
                  <div className="flex gap-2">
                    {(['az', 'en', 'ru'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => selectLanguage(lang)}
                        className={`px-3 py-1 text-xs font-mono uppercase rounded-lg border transition-colors ${
                          language === lang ? 'border-zinc-800 dark:border-zinc-500 text-zinc-900 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-500/5' : 'border-zinc-200 dark:border-gray-800 text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Comparison Trigger */}
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenCompare(); }}
                  className="flex items-center justify-between w-full px-4 py-3 text-left text-zinc-700 dark:text-gray-300 hover:bg-zinc-100 dark:hover:bg-gray-900 rounded-xl"
                >
                  <span className="flex items-center gap-2"><GitCompare className="w-4 h-4 text-zinc-500 dark:text-gray-400" /> {t('comparison')}</span>
                  {compareCount > 0 && <span className="bg-zinc-950 dark:bg-zinc-300 text-white dark:text-black text-xs font-bold px-2 py-0.5 rounded-full">{compareCount}</span>}
                </button>

                {/* Mobile Wishlist Trigger */}
                <button
                  onClick={() => { setMobileMenuOpen(false); handleNavClick('products?filter=wishlist'); }}
                  className="flex items-center justify-between w-full px-4 py-3 text-left text-zinc-700 dark:text-gray-300 hover:bg-zinc-100 dark:hover:bg-gray-900 rounded-xl"
                >
                  <span className="flex items-center gap-2"><Heart className="w-4 h-4 text-red-500" /> {t('wishlist')}</span>
                  {wishlistCount > 0 && <span className="bg-zinc-950 dark:bg-zinc-300 text-white dark:text-black text-xs font-bold px-2 py-0.5 rounded-full">{wishlistCount}</span>}
                </button>

                {/* Mobile Theme Selector */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 dark:border-gray-800">
                  <span className="text-zinc-600 dark:text-gray-400 text-sm font-sans flex items-center gap-2">
                    {theme === 'dark' ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4 text-zinc-500" />} {theme === 'dark' ? 'Açıq rejimə keç' : 'Qaranlıq rejimə keç'}
                  </span>
                  <button
                    onClick={onToggleTheme}
                    className="px-3 py-1 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-gray-800 text-zinc-700 dark:text-gray-300 bg-zinc-100 dark:bg-gray-900"
                  >
                    {theme === 'dark' ? 'Açıq' : 'Qaranlıq'}
                  </button>
                </div>

                {/* User Status / Login */}
                <div className="px-4 pt-2 border-t border-zinc-200 dark:border-gray-800">
                  {userProfile ? (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-zinc-100 dark:bg-gray-900 border border-zinc-200 dark:border-gray-800 rounded-full flex items-center justify-center text-zinc-800 dark:text-zinc-300 font-bold uppercase">
                          {userProfile.fullName.charAt(0)}
                        </div>
                        <div>
                          <div className="text-zinc-900 dark:text-white text-sm font-semibold">{userProfile.fullName}</div>
                          <div className="text-zinc-500 dark:text-gray-500 text-xs font-mono uppercase">{userProfile.role}</div>
                        </div>
                      </div>
                      {userProfile.role === 'admin' && (
                        <button
                          onClick={() => handleNavClick('admin')}
                          className="w-full text-center py-2.5 bg-zinc-100 dark:bg-zinc-500/10 border border-zinc-200 dark:border-zinc-500/30 rounded-xl text-zinc-800 dark:text-zinc-300 text-sm font-semibold"
                        >
                          {t('admin')}
                        </button>
                      )}
                      <button
                        onClick={onLogout}
                        className="w-full text-center py-2.5 bg-red-500/5 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-xl text-red-600 dark:text-red-400 text-sm font-semibold"
                      >
                        {t('logout')}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleNavClick('login')}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-zinc-400 to-slate-200 text-black font-sans text-base font-bold rounded-xl"
                    >
                      <User className="w-4 h-4 text-black" />
                      <span>{t('login')}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
