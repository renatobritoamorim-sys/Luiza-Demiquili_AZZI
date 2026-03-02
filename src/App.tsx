import { useState, useEffect } from 'react';
import { translations, Language } from './data/translations';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  MessageSquare, 
  Instagram, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Clock, 
  Navigation,
  Globe
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('BR');
  const t = translations[lang];

  // Prevent scrolling when mobile menu is open if we had one, but we don't.
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(t.whatsappMessage);
    window.open(`https://wa.me/message/BPB7UOJRCOO3P1?text=${message}`, '_blank');
  };

  const handleSMSClick = () => {
    const message = encodeURIComponent(t.whatsappMessage);
    const ua = navigator.userAgent.toLowerCase();
    const isIos = ua.indexOf('iphone') > -1 || ua.indexOf('ipad') > -1;
    const separator = isIos ? '&' : '?';
    window.open(`sms:+14752898860${separator}body=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-[#5F6F4E] selection:text-white overflow-x-hidden">

      {/* Language Switcher - Top Right */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3 bg-white/30 backdrop-blur-md py-1.5 px-3 rounded-full shadow-sm border border-white/20 hover:bg-white/50 transition-colors">
        {(['BR', 'US', 'ES'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`transition-all duration-300 hover:scale-110 ${
              lang === l 
                ? 'grayscale-0 scale-110 opacity-100 drop-shadow-sm' 
                : 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100'
            }`}
            aria-label={`Mudar para ${l}`}
          >
            <img 
              src={`https://flagcdn.com/${l === 'US' ? 'us' : l === 'BR' ? 'br' : 'es'}.svg`} 
              alt={l} 
              className="w-5 h-3.5 object-cover rounded-[2px] shadow-sm"
            />
          </button>
        ))}
      </div>

      {/* Fixed WhatsApp Popup */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] flex items-center justify-center"
      >
        <MessageCircle size={32} fill="white" />
      </motion.button>

      {/* Section 1: Hero */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/10 z-10" /> {/* Light overlay */}
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_Hero.jpg" 
          alt="Luiza Demiquili Hero" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 pb-16 px-6 text-center text-white flex flex-col items-center justify-end h-full">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl font-normal mb-2 tracking-wide drop-shadow-md flex flex-col items-center gap-1"
          >
            <span>Luiza Demiquili</span>
            <span>AZZI</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl font-light tracking-[0.2em] uppercase opacity-90 drop-shadow-sm mb-1"
          >
            {t.subtitle}
          </motion.p>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm opacity-90 drop-shadow-sm"
          >
            {t.location}
          </motion.p>
        </div>
      </section>

      {/* Section 2: CTA Buttons */}
      <section className="bg-white py-10 px-6 -mt-12 relative z-30 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex flex-col gap-4 items-center w-full">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsAppClick}
            className="w-full bg-[#5F6F4E] text-white py-3 px-4 rounded-full flex items-center justify-center gap-3 shadow-[0_10px_20px_-5px_rgba(95,111,78,0.4)] transition-all duration-300 border border-[#5F6F4E]"
          >
            <MessageCircle size={18} strokeWidth={1.5} className="shrink-0" />
            <span className="uppercase tracking-[0.15em] text-xs font-semibold whitespace-nowrap">{t.whatsappBtn}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSMSClick}
            className="w-full bg-white border border-[#5F6F4E]/40 text-[#5F6F4E] py-3 px-4 rounded-full flex items-center justify-center gap-3 shadow-sm hover:border-[#5F6F4E] hover:shadow-md transition-all duration-300"
          >
            <MessageSquare size={18} strokeWidth={1.5} className="shrink-0" />
            <span className="uppercase tracking-[0.15em] text-xs font-semibold whitespace-nowrap">{t.smsBtn}</span>
          </motion.button>
        </div>
      </section>

      {/* Logo Separator */}
      <div className="w-full bg-white flex justify-center py-8">
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/02/Logotipo-Luiza-demiquili.png" 
          alt="Luiza Demiquili Logo" 
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-md border-4 border-white"
        />
      </div>

      {/* Section 3: About Me */}
      <section className="py-16 px-6 bg-[#f9f9f9]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-3xl mb-8 text-[#5F6F4E]">{t.aboutTitle}</h2>
          <p className="text-gray-700 leading-relaxed text-lg font-light">
            {t.aboutText}
          </p>
        </div>
      </section>

      {/* Section 4: Services */}
      <section className="py-20 px-6 bg-[#5F6F4E] text-white overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl mb-12 text-center"
          >
            {t.servicesTitle}
          </motion.h2>
          
          <div className="space-y-6">
            {[
              { title: t.service1Title, desc: t.service1Desc, id: 1 },
              { title: t.service2Title, desc: t.service2Desc, id: 2 },
              { title: t.service3Title, desc: t.service3Desc, id: 3 },
              { title: t.service4Title, desc: t.service4Desc, id: 4 }
            ].map((service, index) => (
              <ServiceItem 
                key={service.id} 
                title={service.title} 
                desc={service.desc} 
                index={index} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Portfolio */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl mb-12 text-center text-[#5F6F4E]">{t.portfolioTitle}</h2>
          
          <div className="w-full overflow-hidden mb-12 relative group">
            <div className="absolute left-0 top-0 bottom-0 w-8 md:w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 md:w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            
            <motion.div 
              className="flex gap-4 w-max"
              animate={{ x: "-50%" }}
              transition={{ 
                repeat: Infinity, 
                ease: "linear", 
                duration: 60,
                repeatType: "loop"
              }}
            >
              {[
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_4-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_3-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_2-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_1.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_2.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_2.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_3.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_4.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_5.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_3.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_4.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_5.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_6.jpeg"
              ].concat([
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_4-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_3-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_2-scaled.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/Luiza-Demiquili_AZZI_Danbury-CT_1.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_2.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_2.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_3.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_4.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_5.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_3.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_4.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Bethel-CT_5.jpeg",
                "https://linkbioinsta.com/wp-content/uploads/2026/02/AZZI_professional-photographer_Danbury-CT_6.jpeg"
              ]).map((src, i) => (
                <div 
                  key={i}
                  className="w-[200px] md:w-[300px] aspect-[3/4] rounded-xl overflow-hidden shadow-md flex-shrink-0"
                >
                  <img 
                    src={src} 
                    alt={`Portfolio ${i+1}`} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex flex-col gap-4 max-w-sm mx-auto">
            <a 
              href="https://www.instagram.com/luiza_demiquili/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Instagram size={20} />
              {t.instagramBtn}
            </a>
            
            <a 
              href="https://g.page/r/Ce4OTDQ0XtVDEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 py-3 px-6 rounded-xl font-medium shadow-sm hover:shadow-md transition-all"
            >
              <div className="p-1 bg-white rounded-full shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.25 17.21 15.81 18.11V21.09H19.62C21.85 19.09 23.49 16.04 23.49 12.275Z" fill="#4285F4"/>
                  <path d="M12 24C15.24 24 17.95 22.92 19.97 21.09L16.16 18.11C15.09 18.83 13.71 19.36 12 19.36C8.87 19.36 6.22 17.25 5.27 14.41H1.35V17.38C3.37 21.4 7.55 24 12 24Z" fill="#34A853"/>
                  <path d="M5.27 14.41C5.01 13.61 4.87 12.81 4.87 12C4.87 11.19 5.01 10.39 5.27 9.59V6.62H1.35C0.49 8.24 0 10.06 0 12C0 13.94 0.49 15.76 1.35 17.38L5.27 14.41Z" fill="#FBBC05"/>
                  <path d="M12 4.64C13.77 4.64 15.35 5.25 16.6 6.44L19.95 3.1C17.95 1.23 15.24 0 12 0C7.55 0 3.37 2.6 1.35 6.62L5.27 9.59C6.22 6.75 8.87 4.64 12 4.64Z" fill="#EA4335"/>
                </svg>
              </div>
              {t.googleBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-16 px-6 bg-[#f5f5f0]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl mb-10 text-center text-[#5F6F4E]">{t.faqTitle}</h2>
          <div className="space-y-4">
            {[
              { q: t.faq1Q, a: t.faq1A },
              { q: t.faq2Q, a: t.faq2A },
              { q: t.faq3Q, a: t.faq3A },
              { q: t.faq4Q, a: t.faq4A }
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Hours */}
      <section className="py-12 px-6 bg-[#5F6F4E] text-white text-center">
        <div className="flex flex-col items-center gap-4">
          <Clock size={48} className="opacity-80" />
          <h2 className="font-serif text-2xl">{t.hoursTitle}</h2>
          <p className="text-lg opacity-90 font-light">{t.hoursText}</p>
        </div>
      </section>

      {/* Section 8: Location */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl mb-8 text-[#5F6F4E]">{t.locationTitle}</h2>
          
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 mb-8 h-64 md:h-96 w-full relative">
            <iframe 
              src="https://maps.google.com/maps?q=46+Well+Ave,+Danbury,+CT+06810&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              className="absolute inset-0"
            ></iframe>
            {/* Overlay to make it clickable to open app */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=46+Well+Ave,+Danbury,+CT+06810" 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute inset-0 z-10"
            />
          </div>

          <p className="text-gray-600 mb-6">46 Well Ave, Danbury, CT 06810, United States</p>

          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=46+Well+Ave,+Danbury,+CT+06810" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5F6F4E] text-white py-3 px-8 rounded-full font-medium shadow-lg hover:bg-[#4a573d] transition-colors"
          >
            <Navigation size={20} />
            {t.getDirectionsBtn}
          </a>
        </div>
      </section>

      {/* Section 9: Footer */}
      <footer className="bg-[#f0f2ee] pt-16 pb-8 px-6 border-t border-[#5F6F4E]/10">
        <div className="max-w-md mx-auto text-center flex flex-col items-center gap-6">
          <img 
            src="https://linkbioinsta.com/wp-content/uploads/2026/02/Logotipo-Luiza-demiquili.png" 
            alt="Luiza Demiquili Logo" 
            className="h-24 w-24 rounded-full object-cover shadow-sm border-2 border-white"
          />
          
          <div className="space-y-2 text-sm text-gray-600">
            <h3 className="font-serif text-xl text-[#5F6F4E] mb-2">Luiza Demiquili – AZZI</h3>
            <p className="flex items-center justify-center gap-2">
              <MapPin size={14} /> 46 Well Ave, Danbury, CT 06810
            </p>
            <p className="flex items-center justify-center gap-2">
              <MessageCircle size={14} /> +1 (475) 289-8860
            </p>
          </div>

          <div className="w-full h-px bg-gray-200 my-4" />

          <div className="text-center">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#5F6F4E] mb-3">{t.paymentTitle}</h4>
            <div className="flex justify-center gap-4 text-sm text-gray-500 font-medium">
              <span>Zelle</span>
              <span>•</span>
              <span>Cash</span>
              <span>•</span>
              <span>Venmo</span>
            </div>
          </div>
          
          <p className="text-[10px] text-gray-400 mt-8">
            © {new Date().getFullYear()} Luiza Demiquili Photography. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function ServiceItem({ title, desc, index }: { title: string, desc: string, index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 50 }}
      className="border-b border-white/30"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${isOpen ? 'text-[#D4E09B]' : 'text-white group-hover:text-white/80'}`}>
          {title}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className={`text-2xl font-light ${isOpen ? 'text-[#D4E09B]' : 'text-white'}`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-white/80 font-light leading-relaxed text-lg">
              {desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition-colors"
      >
        <span className="pr-4">{question}</span>
        {isOpen ? <ChevronUp size={20} className="text-[#5F6F4E]" /> : <ChevronDown size={20} className="text-gray-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
