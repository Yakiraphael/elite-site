import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SocialFloat from '../components/SocialFloat';
import { motion } from 'framer-motion';
import { Check, Building2, Star, Baby, Crown, ArrowLeft, Sparkles, Users, Lock, Unlock, Landmark, TrendingDown, Coins, Zap } from 'lucide-react';
import { SYSTEM_URL, SYSTEM_OPEN } from '@/config';

import { usePageStrings } from '@/lib/i18n/homeStrings';
import PreRegistrationModal from '../components/PreRegistrationModal';

// Until the system opens, the pricing buttons open the early-registration form
// (the same one as on the home page), with the matching role already picked.
function SystemCta({ path, role, onPreReg, className, children }) {
  if (SYSTEM_OPEN) return <a href={`${SYSTEM_URL}${path}`} className={className}>{children}</a>;
  return <button type="button" onClick={() => onPreReg(role)} className={className}>{children}</button>;
}

const CLUB_TIERS = [
  { name: 'Micro', price: '149 ₪', color: 'border-white/15' },
  { name: 'Growth', price: '390 ₪', color: 'border-white/15' },
  { name: 'Elite', price: '890 ₪', featured: true, color: 'border-[#D4AF37]/50' },
  { name: 'Academy', price: '1,490 ₪', color: 'border-white/15' },
];

const SCOUTING_TOKENS = [
  { tokens: 10, price: '90 ₪' },
  { tokens: 50, price: '400 ₪' },
  { tokens: 200, price: '1,400 ₪' },
];

const REVENUE_STYLE = [
  { icon: Building2, color: 'text-[#D4AF37]' },
  { icon: TrendingDown, color: 'text-emerald-400' },
  { icon: Landmark, color: 'text-blue-400' },
  { icon: Zap, color: 'text-amber-400' },
  { icon: Coins, color: 'text-purple-400' },
  { icon: Users, color: 'text-cyan-400' },
];

export default function Pricing() {
  const [tab, setTab] = useState('player');
  const [preRegRole, setPreRegRole] = useState(null);
  const { pricing: p, dir } = usePageStrings();

  return (
    <div className="min-h-screen bg-[#0D1B2A]" dir={dir}>
      <Navbar />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B263B] to-[#0D1B2A]" />
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-6">
            <Sparkles size={28} className="text-[#D4AF37]" />
          </motion.div>
          <span className="text-[#D4AF37] text-xs tracking-[0.3em] font-bold uppercase">{p.eyebrow}</span>
          <h1 className="text-white text-4xl md:text-5xl font-black mt-4 mb-4">{p.title}</h1>
          <p className="text-white/50 text-sm max-w-xl mx-auto leading-relaxed">
            {p.introBefore}<span className="text-[#D4AF37] font-bold">{p.introFee}</span>{p.introAfter}
          </p>
        </div>
      </section>

      {/* Tab nav */}
      <div className="sticky top-0 bg-[#0D1B2A]/95 backdrop-blur-sm border-b border-white/10 z-20">
        <div className="max-w-2xl mx-auto px-6 flex justify-center gap-1">
          {[
            { id: 'player', label: p.tabs.player, icon: Baby },
            { id: 'clubs', label: p.tabs.clubs, icon: Building2 },
            { id: 'revenue', label: p.tabs.revenue, icon: Landmark },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-bold whitespace-nowrap transition-colors border-b-2 ${tab === t.id ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-white/40 border-transparent hover:text-white/70'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 pb-24">

        {/* PLAYER PLANS */}
        {tab === 'player' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
              {/* Free */}
              <div className="bg-[#1B263B] border border-white/15 rounded-lg p-7">
                <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center mb-4">
                  <Star size={20} className="text-white/50" />
                </div>
                <h3 className="text-white font-black text-xl">{p.free.title}</h3>
                <p className="text-white/40 text-xs mt-1">{p.free.subtitle}</p>
                <div className="text-4xl font-black text-white mt-4 mb-6">{p.free.price} <span className="text-sm font-normal text-white/40">{p.free.priceNote}</span></div>
                <ul className="space-y-2.5 mb-6">
                  {p.free.features.map(f => <li key={f} className="flex items-start gap-2 text-sm"><Check size={14} className="text-[#D4AF37] flex-shrink-0 mt-0.5" /><span className="text-white/70">{f}</span></li>)}
                </ul>
                <div className="text-[10px] text-white/30 mb-4">{p.free.note}</div>
                <SystemCta path="/player-profile" role="שחקן" onPreReg={setPreRegRole} className="block w-full text-center border border-white/20 text-white font-black text-sm py-3 rounded-sm hover:bg-white/5">
                  {p.free.cta}
                </SystemCta>
              </div>

              {/* Boost */}
              <div className="relative bg-[#1B263B] border border-[#D4AF37]/50 rounded-lg p-7 shadow-2xl shadow-[#D4AF37]/10">
                <span className="absolute -top-3 end-6 bg-[#D4AF37] text-[#0D1B2A] text-[10px] font-black px-3 py-1 rounded-full">{p.boost.badge}</span>
                <div className="w-11 h-11 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-4">
                  <Zap size={20} className="text-[#D4AF37]" />
                </div>
                <h3 className="text-white font-black text-xl">{p.boost.title}</h3>
                <p className="text-white/40 text-xs mt-1">{p.boost.subtitle}</p>
                <div className="flex items-baseline gap-1 mt-4 mb-6">
                  <span className="text-4xl font-black text-white">{p.boost.price}</span>
                  <span className="text-white/40 text-sm">{p.boost.priceNote}</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {p.boost.features.map(f => <li key={f} className="flex items-start gap-2 text-sm"><Check size={14} className="text-[#D4AF37] flex-shrink-0 mt-0.5" /><span className="text-white/70">{f}</span></li>)}
                </ul>
                <SystemCta path="/transfer-portal" role="שחקן" onPreReg={setPreRegRole} className="block w-full text-center bg-[#D4AF37] text-[#0D1B2A] font-black text-sm py-3 rounded-sm hover:bg-amber-400 transition-colors">
                  {p.boost.cta}
                </SystemCta>
              </div>
            </div>
          </motion.div>
        )}

        {/* CLUB PLANS */}
        {tab === 'clubs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Scalable tier table */}
            <div className="bg-[#1B263B] border border-white/10 rounded-lg p-6 mb-8">
              <h2 className="text-white font-black text-lg mb-1">{p.clubs.title}</h2>
              <p className="text-white/40 text-xs mb-5">{p.clubs.subtitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {CLUB_TIERS.map((t, i) => (
                  <div key={t.name} className={`relative bg-[#0D1B2A] border rounded-lg p-5 ${t.color}`}>
                    {t.featured && <span className="absolute -top-2.5 end-4 bg-[#D4AF37] text-[#0D1B2A] text-[9px] font-black px-2 py-0.5 rounded-full">{p.clubs.recommended}</span>}
                    <div className="text-white font-black text-sm">{t.name}</div>
                    <div className="text-[#D4AF37] text-xl font-black mt-2">{t.price}</div>
                    <div className="text-white/30 text-[10px]">{p.clubs.period}</div>
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <div className="text-white/60 text-xs font-bold">{p.clubs.tiers[i].players}</div>
                      <div className="text-white/30 text-[10px] mt-0.5">{p.clubs.tiers[i].desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-4">{p.clubs.enterprise}</p>
            </div>

            {/* Scouting tokens */}
            <div className="bg-[#1B263B] border border-white/10 rounded-lg p-6 mb-8">
              <h2 className="text-white font-black text-lg mb-1">{p.tokens.title}</h2>
              <p className="text-white/40 text-xs mb-5">{p.tokens.subtitle}</p>
              <div className="grid grid-cols-3 gap-3">
                {SCOUTING_TOKENS.map((t, i) => (
                  <div key={t.tokens} className="relative bg-[#0D1B2A] border border-white/10 rounded-lg p-4 text-center">
                    {p.tokens.badges[i] && <span className="absolute -top-2.5 end-3 bg-[#D4AF37] text-[#0D1B2A] text-[9px] font-black px-2 py-0.5 rounded-full">{p.tokens.badges[i]}</span>}
                    <div className="text-white font-black text-2xl">{t.tokens}</div>
                    <div className="text-white/40 text-xs">{p.tokens.unit}</div>
                    <div className="text-[#D4AF37] font-black text-lg mt-2">{t.price}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Success fee */}
            <div className="bg-[#1B263B] border border-[#D4AF37]/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Coins size={22} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h2 className="text-white font-black text-lg mb-1">{p.fee.title}</h2>
                  <p className="text-white/50 text-sm leading-relaxed mb-3">
                    <span className="text-[#D4AF37] font-bold">1.5%</span>{p.fee.clubPart}
                    <span className="text-[#D4AF37] font-bold"> 0.5%</span>{p.fee.playerPart}
                    {p.fee.exemptBefore}<span className="text-green-400 font-bold">{p.fee.exempt}</span>
                  </p>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-2 inline-block">
                    <span className="text-green-400 text-xs font-bold">{p.fee.donation}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* REVENUE STREAMS */}
        {tab === 'revenue' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {p.revenue.map((r, i) => ({ ...r, ...REVENUE_STYLE[i] })).map((m, i) => (
                <div key={i} className="bg-[#1B263B] border border-white/10 rounded-lg p-6">
                  <m.icon size={22} className={`${m.color} mb-3`} />
                  <h3 className="text-white font-bold text-sm mb-2">{m.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="mt-12 text-center">
          <SystemCta path="/transfer-portal" role={tab === 'clubs' ? 'סקאוטר / מועדון' : tab === 'player' ? 'שחקן' : ''} onPreReg={setPreRegRole} className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0D1B2A] font-black text-sm px-8 py-4 rounded-sm hover:bg-amber-400 transition-colors">
            {p.startNow} <ArrowLeft size={16} className="ltr:rotate-180" />
          </SystemCta>
        </div>
      </div>

      <Footer />
      <SocialFloat />
      {preRegRole !== null && <PreRegistrationModal initialRole={preRegRole} onClose={() => setPreRegRole(null)} />}
    </div>
  );
}