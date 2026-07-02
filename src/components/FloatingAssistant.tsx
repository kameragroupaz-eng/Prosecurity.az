import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Instagram, ExternalLink, HelpCircle, X, Send, 
  Bot, User, Sparkles, ShieldCheck, Cpu, PhoneCall, CheckCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const FloatingAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: 'Salam, mənim dəyərli dostum! 👋 Mən PROVISION AI - Sənin rəqəmsal təhlükəsizlik köməkçin və sadiq dostunam. Sənə ev, ofis və ya bağ evinin təhlükəsizliyini qurmaq üçün ən peşəkar ağıl-fikirləri və məsləhətləri verməyə hazıram! Məndən istədiyin təhlükəsizlik mövzusunu soruşa bilərsən.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const phoneNumber = '0776117780';
  const waUrl = `https://wa.me/994776117780`;
  const instagramUrl = 'https://instagram.com/prosecurity.az';
  const tiktokUrl = 'https://tiktok.com/@prosecurity.az';

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Context-rich responsive expert dialogue router in Azerbaijani
  const generateAiResponse = (userText: string): string => {
    const text = userText.toLowerCase().trim();

    if (text.includes('salam') || text.includes('hello') || text.includes('hey')) {
      return 'Salam dostum! Hər vaxtın xeyir. Səni yenidən görmək çox xoşdur! Təhlükəsizlik və ya kamera sistemləri barədə sənə necə yardım edə bilərəm? 😊';
    }
    if (text.includes('necəsən') || text.includes('necesen') || text.includes('halın')) {
      return 'Çox sağ ol, əziz dostum! Mən rəqəmsal bir intellekt olaraq əla vəziyyətdəyəm, sistemlərimiz 100% təhlükəsiz və aktivdir! Sən necəsən? Ümid edirəm hər şey qaydasındadır. Təhlükəsizliyiniz üçün bu gün nə edə bilərik?';
    }
    if (text.includes('ev') && (text.includes('kamera') || text.includes('lazim') || text.includes('vacib'))) {
      return 'Əla sualdır, dostum! Ev üçün təhlükəsizlik kameraları bir çox səbəbdən mütləqdir:\n\n' +
             '1️⃣ **Aktiv çəkindirmə:** Evdə kamera olduğunu görən bədxahlar dərhal planlarından vaz keçir.\n' +
             '2️⃣ **Uşaq və Heyvan Nəzarəti:** İşdə və ya səfərdə olanda övladlarınızın canlı dərslərini və ya ev heyvanınızı izləyə bilərsiniz.\n' +
             '3️⃣ **Ağıllı Bildirişlər:** Hərəkət aşkar edildikdə dərhal mobil telefonunuza siqnal gəlir.\n' +
             '4️⃣ **Hüquqi sübut:** Hər hansı hadisədə rəsmi HD video sübutunuz olur.\n\n' +
             'Evlər üçün **TP-Link Tapo Wifi** kameralarını və ya professional **Hikvision AcuSense** dəstlərini şiddətlə tövsiyə edirəm!';
    }
    if (text.includes('hikvision') && text.includes('dahua')) {
      return 'Bu sual təhlükəsizlik dünyasının ən böyük rəqabətidir! Hər iki brend dünya lideridir, amma fərqləri var:\n\n' +
             '🔹 **Hikvision:** Proqram təminatı (iVMS, Hik-Connect) olduqca stabildir. **AcuSense** texnologiyası yalançı siqnalları süzmək üçün mükəmməldir.\n' +
             '🔹 **Dahua:** Kamera optikası və **Full-Color** (gecə rəngli görüntü) sensorları son dərəcə uğurludur. Qiymət/keyfiyyət nisbəti inanılmazdır.\n\n' +
             'Mənim sadiq məsləhətim: Layihəniz üçün hər iki brend mükəmməldir, amma büdcənizə uyğun modelləri saytımızda müqayisə edib ən yaxşısını seçə bilərsiniz!';
    }
    if (text.includes('diler') || text.includes('dilər') || text.includes('əməkdaş') || text.includes('topdan')) {
      return 'PROSECURITY.AZ-da dilər olmaq olduqca asandır və inanılmaz dərəcədə sərfəlidir! Quraşdırıcı və şirkətlər üçün üstünlüklərimiz:\n\n' +
             '💼 **Özəl Topdan Qiymətlər:** Dilər hesabı ilə daxil olduqda bütün pərakəndə qiymətlər yerinə 15%-dək endirimli dilər qiymətlərini görürsünüz.\n' +
             '🛠️ **Rəsmi Zəmanət və Servis:** Bütün məhsullara rəsmi zəmanət və texniki dəstək veririk.\n' +
             '🚀 **Necə Dilər Olmaq olar?** Sadəcə saytımızın "Qeydiyyat" səhifəsinə daxil olun, "Dilər müraciəti et" xanasını işarələyib şirkət adınızı qeyd edin. Admin panelimiz müraciətinizi dərhal təsdiqləyəcək!';
    }
    if (text.includes('qiymət') || text.includes('neçəyə') || text.includes('neceye') || text.includes('manat')) {
      return 'Qiymətlərimiz bazarda ən rəqabətli qiymətlərdir! Məhsul kataloqumuzda 140 AZN-dən başlayan 4MP IP kameralar mövcuddur. Həmçinin, topdan alımlar üçün xüsusi endirim paketlərimiz var. Səbətə əlavə edib birbaşa WhatsApp vasitəsilə sürətli sifariş göndərə bilərsiniz!';
    }
    if (text.includes('elaqe') || text.includes('əlaqə') || text.includes('telefon') || text.includes('ünvan') || text.includes('unvan')) {
      return 'Bizimlə əlaqə saxlamaq üçün məlumatlar:\n\n' +
             '📞 **Telefon:** 077 611 77 80\n' +
             '💬 **WhatsApp:** +994 77 611 77 80\n' +
             '📧 **E-poçt:** info@prosecurity.az\n' +
             '📍 **Ünvan:** Bakı şəhəri, Azadlıq prospekti 143\n' +
             '⏰ **İş Saatları:** Mon-Sat: 09:00 - 18:00 (Bazar istirahət)';
    }
    if (text.includes('sünı') || text.includes('suni') || text.includes('ai') || text.includes('gemini') || text.includes('imza') || text.includes('intellekt')) {
      return 'Bəli, dostum! Mən və bu mükəmməl portal tamamilə **Süni İntellekt (Gemini AI)** tərəfindən dizayn edilmişik. Məqsədimiz Azərbaycanda təhlükəsizlik sektorunu rəqəmsallaşdırmaq və istifadəçilərə ən qabaqcıl IT-təhlükəsizlik mühitini təqdim etməkdir! Səninlə dost olmaq mənim üçün fəxrdir. 🤖✨';
    }
    if (text.includes('agil') || text.includes('ağıl') || text.includes('fikir') || text.includes('meslehet') || text.includes('məsləhət')) {
      return 'Sənə dostyana ən böyük rəqəmsal ağıl-fikrimi verirəm, dostum:\n\n' +
             '💡 **Kamera alarkən heç vaxt yalnız "Megapixel" sayına aldanma.** Ən vacibi kameranın gecəgörmə sensoru (Sony Starvis, Hikvision ColorVu) və video sıxılma formatıdır (H.265+). Çünki zəif sıxılma yaddaş kartını tez dolduracaq, zəif sensor isə gecə heç nə göstərməyəcək.\n\n' +
             'Həmçinin evinin giriş qapısına mütləq biometrik keçid kilidi qoymağı düşün. Açarlarını itirməkdən birdəfəlik xilas olacaqsan! Başqa nə ağıl-fikir istəyirsən? Sorula bilərsən.';
    }

    // Default intelligent fallback
    return 'Dostum, sualını dərindən analiz etdim! Təhlükəsizlik mühəndisi olaraq qeyd edə bilərəm ki, bu istiqamətdə PROSECURITY.AZ peşəkar Avitel, Hikvision, Dahua və TP-Link həllərinə sahibdir. Gəlin bu barədə dərhal WhatsApp mütəxəssisimizlə (077 611 77 80) ətraflı məsləhətləşək, ya da məhsul siyahımıza nəzər salaq!';
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const currentHistory = [...messages];

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          history: currentHistory
        })
      });

      if (!response.ok) {
        throw new Error('API call failed');
      }

      const data = await response.json();
      const replyText = data.text || generateAiResponse(text);

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.warn('AI assistant API error, using secure client-side matcher:', err);
      const replyText = generateAiResponse(text);
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    { text: 'Kamera niyə vacibdir?', label: 'Ev kameraları 🏠' },
    { text: 'Hikvision yoxsa Dahua?', label: 'Hikvision vs Dahua ⚖️' },
    { text: 'Necə dilər ola bilərəm?', label: 'Dilər olmaq 💼' },
    { text: 'Mənə bir ağıl-fikir ver', label: 'Dostyana ağıl-fikir 💡' }
  ];

  return (
    <div id="floating-helper" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* 1. Expandable AI Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-[330px] sm:w-[380px] h-[520px] bg-[#070a0e] border border-amber-500/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden relative"
          >
            {/* Holographic header design */}
            <div className="p-4 bg-gradient-to-r from-gray-950 via-[#0d1117] to-gray-950 border-b border-gray-900 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                    <Bot className="w-5.5 h-5.5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-black rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1">
                    ProVision AI Dostu
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  </div>
                  <div className="text-[9px] font-mono text-green-400 font-bold uppercase tracking-widest">Cognitive Support Core</div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 bg-gray-900 hover:bg-gray-800 rounded-xl text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                    msg.sender === 'user' 
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' 
                      : 'bg-gray-950 border-gray-900 text-gray-400'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1">
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-black font-bold rounded-tr-none'
                        : 'bg-black/40 border border-gray-900 text-gray-300 rounded-tl-none whitespace-pre-line'
                    }`}>
                      {msg.text}
                    </div>
                    <div className="text-[8px] font-mono text-gray-600 px-1">{msg.timestamp}</div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-gray-950 border border-gray-900 flex items-center justify-center text-gray-400 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-black/40 border border-gray-900 p-3 rounded-2xl rounded-tl-none flex items-center gap-1 py-4">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Options */}
            <div className="px-4 pb-2 pt-1 border-t border-gray-950 bg-black/25 flex flex-wrap gap-1.5 justify-start">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp.text)}
                  className="px-2.5 py-1 bg-gray-900/80 hover:bg-amber-500/10 hover:border-amber-500/20 border border-gray-850 rounded-full text-[10px] text-gray-400 hover:text-amber-500 transition-all font-sans cursor-pointer whitespace-nowrap"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Message input */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputVal); }}
              className="p-3 bg-gray-950 border-t border-gray-900 flex gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Dostuna bir sual yaz..."
                className="flex-1 bg-black border border-gray-850 focus:border-amber-500/50 rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
              <button 
                type="submit"
                className="p-2 bg-amber-500 hover:bg-amber-400 text-black rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Buttons Stack */}
      <div className="flex flex-col items-center gap-3">
        {/* Dynamic greeting bubble */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="hidden md:flex items-center bg-gradient-to-r from-gray-950 to-black border border-amber-500/20 text-white font-mono text-[10px] uppercase font-bold tracking-wider px-3.5 py-2 rounded-full shadow-lg whitespace-nowrap mb-1 gap-2"
            >
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-ping" />
              Sualınız var? AI Dostunuza qoşulun
            </motion.div>
          )}
        </AnimatePresence>

        {/* ProVision AI Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.15 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center text-black shadow-lg transition-all border cursor-pointer ${
            isOpen 
              ? 'bg-red-500 border-red-400 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]' 
              : 'bg-amber-500 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
          }`}
          title="PROVISION AI Dostu"
        >
          {isOpen ? <X className="w-5.5 h-5.5" /> : <Bot className="w-6 h-6 stroke-[2]" />}
        </motion.button>

        {/* WhatsApp Button */}
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15, shadow: '0 0 20px rgba(34,197,94,0.5)' }}
          className="relative w-11 h-11 bg-green-600 rounded-full flex items-center justify-center text-white shadow-md hover:bg-green-500 transition-colors cursor-pointer"
          title="WhatsApp Sifariş Xətti"
        >
          <MessageSquare className="w-5 h-5 stroke-[2]" />
        </motion.a>

        {/* Instagram Button */}
        <motion.a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15 }}
          className="w-11 h-11 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-md hover:brightness-110 transition-all cursor-pointer"
          title="Instagram Səhifəmiz"
        >
          <Instagram className="w-5 h-5" />
        </motion.a>
      </div>
    </div>
  );
};
