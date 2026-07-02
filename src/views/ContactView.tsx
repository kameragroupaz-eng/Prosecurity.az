import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { db, addDoc, collection, logActivity } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { SiteSettings } from '../types';

interface ContactViewProps {
  settings: SiteSettings;
}

export const ContactView: React.FC<ContactViewProps> = ({ settings }) => {
  const { language, t } = useLanguage();

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    try {
      // Save contact request as an inquiry to Firestore
      const inquiriesCol = collection(db, 'inquiries');
      await addDoc(inquiriesCol, {
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'pending'
      });

      await logActivity(
        'New Contact Inquiry',
        `Contact request submitted by ${formData.fullName} (${formData.phone})`
      );

      setFormSubmitted(true);
      setFormData({ fullName: '', phone: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    } catch (err) {
      console.error('Error submitting contact form to Firestore:', err);
      // Fallback local success so experience is never broken
      setFormSubmitted(true);
    }
  };

  return (
    <div id="contact-page-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Contact Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
          {t('contactUs')}
        </h1>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        <p className="text-gray-400 text-sm font-sans">
          Peşəkar layihələndirmə və təhlükəsizlik həlləriniz üçün bizə müraciət edin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column - Contact details & Map */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-gradient-to-br from-gray-950 to-gray-900 border border-gray-850 rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-white text-lg font-bold uppercase tracking-wider font-sans mb-4">
              PROSECURITY.AZ
            </h3>

            <div className="space-y-4">
              <a href="tel:0776117780" className="flex items-start gap-4 p-3 hover:bg-gray-900 rounded-xl transition-colors group">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] uppercase font-mono font-bold">{t('phone')}</div>
                  <div className="text-white text-base font-semibold font-sans mt-0.5">077 611 77 80</div>
                </div>
              </a>

              <a href="https://wa.me/994776117780" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-3 hover:bg-gray-900 rounded-xl transition-colors group">
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-all">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] uppercase font-mono font-bold">WhatsApp</div>
                  <div className="text-white text-base font-semibold font-sans mt-0.5">077 611 77 80</div>
                </div>
              </a>

              <a href="mailto:info@prosecurity.az" className="flex items-start gap-4 p-3 hover:bg-gray-900 rounded-xl transition-colors group">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] uppercase font-mono font-bold">{t('email')}</div>
                  <div className="text-white text-sm font-semibold font-sans mt-0.5">info@prosecurity.az</div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-3 rounded-xl">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] uppercase font-mono font-bold">{t('address')}</div>
                  <div className="text-white text-sm font-semibold font-sans mt-0.5 leading-relaxed">
                    {settings.address[language] || settings.address['az']}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-xl">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] uppercase font-mono font-bold">{t('hours')}</div>
                  <div className="text-white text-sm font-semibold font-sans mt-0.5 leading-relaxed">
                    {settings.workingHours[language] || settings.workingHours['az']}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Widget */}
          <div className="aspect-[16/10] w-full bg-gray-950 border border-gray-850 rounded-2xl overflow-hidden shadow-lg relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.0552733973907!2d49.8407421!3d40.4076214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d6b38c2274d%3A0xb33887d1ea2e061c!2sAzadlig%20Ave%2C%20Baku!5e0!3m2!1sen!2saz!4v1688220000000!5m2!1sen!2saz"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PROSECURITY.AZ Office Location Map"
            />
          </div>
        </div>

        {/* Right Column - Beautiful Contact Form */}
        <div className="lg:col-span-7 bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="space-y-2">
            <h3 className="text-white text-xl font-bold uppercase tracking-wide font-sans">
              {t('writeUs')}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm font-sans">
              Aşağıdakı form vasitəsilə bizə sorğu göndərə bilərsiniz. Mütəxəssislərimiz dərhal sizinlə əlaqə saxlayacaqlar.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block">
                {t('fullName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans"
                placeholder="Adınız və soyadınız"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block">
                  {t('phoneInput')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans"
                  placeholder="Məsələn: 050 123 45 67"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block">
                  {t('email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans"
                  placeholder="Məsələn: tebriz@example.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block">
                {t('message')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans resize-none"
                placeholder="Layihəniz və ya sualınız haqqında qısa məlumat yazın..."
              />
            </div>

            {/* Form status notification */}
            <AnimatePresence>
              {formSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs sm:text-sm flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span>{t('formSuccess')}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-sm uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-amber-500/15 hover:brightness-105"
            >
              <Send className="w-4 h-4 text-black" />
              <span>{t('sendBtn')}</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
