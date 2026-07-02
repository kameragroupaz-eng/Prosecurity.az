import React from 'react';
import { Shield, Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { SiteSettings } from '../types';

interface FooterProps {
  setCurrentView: (view: string) => void;
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, settings }) => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-zinc-100 dark:bg-black border-t border-zinc-200 dark:border-gray-800/80 pt-16 pb-8 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Intro */}
          <div className="col-span-1 md:col-span-1.5 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="p-2 bg-white dark:bg-gray-900 border border-zinc-200 dark:border-zinc-500/20 rounded-xl">
                <Shield className="w-6 h-6 text-zinc-700 dark:text-zinc-300" />
              </div>
              <span className="font-sans font-extrabold text-lg tracking-wider text-zinc-900 dark:text-white">
                PRO<span className="text-zinc-600 dark:text-zinc-300">SECURITY</span>.AZ
              </span>
            </div>
            <p className="text-zinc-600 dark:text-gray-400 text-sm leading-relaxed font-sans">
              {t('heroSubtitle')}
            </p>
            <div className="text-[11px] text-zinc-400 dark:text-gray-500 font-mono">
              IT Specialist: Tebriz Ibrahimov
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-zinc-900 dark:text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => setCurrentView('home')}
                  className="text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-sm font-sans transition-colors block text-left"
                >
                  {t('home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('products')}
                  className="text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-sm font-sans transition-colors block text-left"
                >
                  {t('products')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('blog')}
                  className="text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-sm font-sans transition-colors block text-left"
                >
                  {t('blog')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('downloads')}
                  className="text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-sm font-sans transition-colors block text-left"
                >
                  {t('downloads')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('contact')}
                  className="text-zinc-600 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-200 text-sm font-sans transition-colors block text-left"
                >
                  {t('contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-zinc-900 dark:text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              {t('contactUs')}
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2 text-zinc-600 dark:text-gray-400 text-sm font-sans">
                <Phone className="w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
                <span>077 611 77 80</span>
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-gray-400 text-sm font-sans">
                <MessageSquare className="w-4 h-4 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
                <span>077 611 77 80 (WhatsApp)</span>
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-gray-400 text-sm font-sans">
                <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
                <span>info@prosecurity.az</span>
              </li>
              <li className="flex items-start gap-2 text-zinc-600 dark:text-gray-400 text-sm font-sans leading-relaxed">
                <MapPin className="w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
                <span>{settings.address[language] || settings.address['az']}</span>
              </li>
            </ul>
          </div>

          {/* Opening hours & brand confidence */}
          <div>
            <h3 className="text-zinc-900 dark:text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              {t('hours')}
            </h3>
            <div className="flex items-start gap-2 text-zinc-600 dark:text-gray-400 text-sm font-sans mb-4">
              <Clock className="w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
              <span>{settings.workingHours[language] || settings.workingHours['az']}</span>
            </div>
            <div className="p-3 bg-white dark:bg-gray-950 border border-zinc-200 dark:border-gray-800 rounded-xl">
              <div className="text-[10px] text-zinc-700 dark:text-gray-400 uppercase tracking-widest font-mono font-bold mb-1">
                Security Shield Active
              </div>
              <div className="text-xs text-zinc-500 dark:text-gray-500 font-sans leading-relaxed">
                Full-scale encryptions protect and guide client transactions across our databases.
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-zinc-200 dark:border-gray-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 font-sans text-center sm:text-left">
            &copy; 2026 PROSECURITY.AZ. All rights reserved.
          </p>
          <p className="text-xs text-zinc-500 font-sans text-center sm:text-right font-medium tracking-wide">
            Site protected and maintained by <span className="text-zinc-800 dark:text-zinc-300 hover:underline transition-all cursor-pointer">Memmedoff</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
