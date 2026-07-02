import React from 'react';
import { Download, Monitor, FileText, ExternalLink, HelpCircle, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { softwareDownloads } from '../lib/data';
import { motion } from 'motion/react';

export const DownloadsView: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div id="downloads-catalog-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
          {t('downloadsTitle')}
        </h1>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        <p className="text-gray-400 text-sm font-sans">
          {t('downloadsSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
        {softwareDownloads.map((soft) => (
          <motion.div
            key={soft.id}
            whileHover={{ y: -6, borderColor: 'rgba(245, 158, 11, 0.3)' }}
            className="bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl transition-all relative overflow-hidden group"
          >
            {/* Ambient branding tag */}
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gray-900 border-b border-l border-gray-800 text-gray-400 font-mono text-[9px] uppercase tracking-widest rounded-bl-xl font-bold">
              {soft.brand}
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3.5 bg-gray-950 border border-gray-850 rounded-2xl text-amber-500 group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-all shrink-0">
                <Monitor className="w-7 h-7" />
              </div>
              <div className="space-y-1 pr-12">
                <h3 className="text-white font-sans font-extrabold text-base uppercase leading-snug group-hover:text-amber-400 transition-colors">
                  {soft.name}
                </h3>
                <div className="flex items-center gap-3 font-mono text-[10px] text-gray-500 uppercase">
                  <span>{t('version')}: <span className="text-gray-300 font-bold">{soft.version}</span></span>
                  <span>|</span>
                  <span>{t('fileSize')}: <span className="text-gray-300 font-bold">{soft.fileSize}</span></span>
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-sans min-h-[48px]">
              {soft.description[language] || soft.description['az']}
            </p>

            <div className="pt-4 border-t border-gray-900 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-gray-500 text-[10px] font-mono uppercase">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                <span>Rəsmi Sürücü</span>
              </div>

              <a
                href={soft.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md group-hover:shadow-amber-500/10 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{t('downloadNow')}</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center max-w-xl mx-auto p-6 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
        <HelpCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
        <h4 className="text-white font-sans font-bold text-sm mb-1 uppercase">Proqram tapılmadı?</h4>
        <p className="text-gray-400 text-xs font-sans leading-relaxed">
          Kamera, dvr və ya turniket avadanlıqlarınızın digər xüsusi idarəetmə proqramları və ya mühəndis utilitləri üçün <strong>077 611 77 80</strong> nömrəsi ilə əlaqə saxlaya bilərsiniz.
        </p>
      </div>

    </div>
  );
};
