import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SocialFloat from '../components/SocialFloat';
import { motion, AnimatePresence } from 'framer-motion';
import { usePageStrings } from '@/lib/i18n/homeStrings';
import { ChevronDown, HelpCircle, ShieldCheck, CreditCard, Users, Send, Star, Baby, TrendingUp } from 'lucide-react';

const CATEGORY_STYLE = [
  { icon: Baby, color: 'text-blue-400' },
  { icon: TrendingUp, color: 'text-emerald-400' },
  { icon: CreditCard, color: 'text-[#D4AF37]' },
  { icon: ShieldCheck, color: 'text-red-400' },
];

export default function FAQ() {
  const [openCat, setOpenCat] = useState(0);
  const [openQ, setOpenQ] = useState(null);
  const { faq: f, dir } = usePageStrings();
  const FAQ_CATEGORIES = f.categories.map((c, i) => ({ ...c, ...CATEGORY_STYLE[i] }));

  return (
    <div className="min-h-screen bg-[#0D1B2A]" dir={dir}>
      <Navbar />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B263B] to-[#0D1B2A]" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-6">
            <HelpCircle size={28} className="text-[#D4AF37]" />
          </motion.div>
          <span className="text-[#D4AF37] text-xs tracking-[0.3em] font-bold uppercase">{f.eyebrow}</span>
          <h1 className="text-white text-4xl md:text-5xl font-black mt-4 mb-4">{f.title}</h1>
          <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto">
            {f.intro}
          </p>
        </div>
      </section>

      {/* Categories tabs */}
      <div className="sticky top-0 bg-[#0D1B2A]/95 backdrop-blur-sm border-b border-white/10 z-20">
        <div className="max-w-4xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {FAQ_CATEGORIES.map((cat, i) => (
            <button
              key={i}
              onClick={() => { setOpenCat(i); setOpenQ(null); }}
              aria-label={`${f.categoryAria}${cat.title}`}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${openCat === i ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-white/40 border-transparent hover:text-white/70'}`}
            >
              <cat.icon size={15} /> {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Questions */}
      <div className="max-w-3xl mx-auto px-6 py-12 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={openCat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {FAQ_CATEGORIES[openCat].questions.map((item, i) => (
              <div key={i} className="bg-[#1B263B] border border-white/10 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenQ(openQ === i ? null : i)}
                  aria-expanded={openQ === i}
                  className="w-full flex items-center justify-between gap-4 p-5 text-start hover:bg-white/5 transition-colors"
                >
                  <span className="text-white font-bold text-sm flex-1">{item.q}</span>
                  <ChevronDown size={18} className={`text-[#D4AF37] flex-shrink-0 transition-transform ${openQ === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openQ === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-white/60 text-sm leading-relaxed px-5 pb-5">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-l ltr:bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20 rounded-lg p-6 text-center">
          <h3 className="text-white font-black text-lg mb-2">{f.ctaTitle}</h3>
          <p className="text-white/50 text-sm mb-4">{f.ctaText}</p>
          <a href={`${import.meta.env.BASE_URL}#contact`} className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0D1B2A] font-black text-sm px-6 py-3 rounded-sm hover:bg-amber-400 transition-colors">
            <Send size={15} /> {f.ctaBtn}
          </a>
        </div>
      </div>

      <Footer />
      <SocialFloat />
    </div>
  );
}