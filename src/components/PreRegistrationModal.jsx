import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { sendFormWithQuickAck } from '@/lib/sendForm';
import { usePageStrings } from '@/lib/i18n/homeStrings';
import { SYSTEM_OPEN, PUBLIC_EMAIL } from '@/config';
import Honeypot from './Honeypot';

// הערכים נשלחים לצוות בעברית; התוויות מוצגות בשפת האתר
const ROLE_VALUES = ['שחקן', 'מאמן', 'הורה', 'סקאוטר / מועדון', 'מנהל מקצועי', 'אחר'];

export default function PreRegistrationModal({ onClose, initialRole = '' }) {
  const { preReg: t, legal, dir } = usePageStrings();
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', role_interest: initialRole, club_name: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [openedAt] = useState(() => Date.now());

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.full_name || !form.email || !form.role_interest) return;
    setSubmitting(true);
    setFailed(false);
    try {
      await sendFormWithQuickAck(`רישום מקדים — ${form.full_name}`, {
        'שם מלא': form.full_name, 'מייל': form.email, 'טלפון': form.phone,
        'תחום עניין': form.role_interest, 'מועדון': form.club_name, 'הודעה': form.message,
        _replyto: form.email,
      }, { honeypot, openedAt }, { onLateError: () => { setSent(false); setFailed(true); } });
      setSent(true);
    } catch (e) {
      console.error(e);
      setFailed(true);
    }
    setSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md rounded-lg p-6 md:p-8 bg-[#1B263B] border border-white/10"
        onClick={e => e.stopPropagation()} dir={dir}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-lg text-white">{t.title}</h3>
          <button onClick={onClose} aria-label={t.close}><X size={18} className="text-white/40" /></button>
        </div>

        {sent ? (
          <div className="text-center py-6">
            <CheckCircle2 size={36} className="mx-auto mb-4 text-green-400" />
            <p className="text-white text-sm font-bold">{SYSTEM_OPEN ? t.successText : t.successTextClosed}</p>
            <button onClick={onClose} className="mt-6 text-sm font-bold text-[#D4AF37]">{t.successClose}</button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-white/50 text-xs leading-relaxed mb-2">
              {t.intro}
            </p>
            <Honeypot value={honeypot} onChange={setHoneypot} />
            <div>
              <label className="text-[#D4AF37] text-xs font-bold tracking-wide mb-1.5 block">{t.name}</label>
              <input name="full_name" value={form.full_name} onChange={handleChange} placeholder={t.namePlaceholder}
                className="w-full bg-[#0D1B2A] border border-white/15 rounded-sm px-4 py-2.5 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#D4AF37]/60" />
            </div>
            <div>
              <label className="text-[#D4AF37] text-xs font-bold tracking-wide mb-1.5 block">{t.email}</label>
              <input name="email" dir="ltr" value={form.email} onChange={handleChange} placeholder="you@email.com"
                className="w-full bg-[#0D1B2A] border border-white/15 rounded-sm px-4 py-2.5 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#D4AF37]/60" />
            </div>
            <div>
              <label className="text-[#D4AF37] text-xs font-bold tracking-wide mb-1.5 block">{t.phone}</label>
              <input name="phone" dir="ltr" value={form.phone} onChange={handleChange} placeholder="05X-XXXXXXX"
                className="w-full bg-[#0D1B2A] border border-white/15 rounded-sm px-4 py-2.5 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#D4AF37]/60" />
            </div>
            <div>
              <label className="text-[#D4AF37] text-xs font-bold tracking-wide mb-1.5 block">{t.role}</label>
              <select name="role_interest" value={form.role_interest} onChange={handleChange}
                className="w-full bg-[#0D1B2A] border border-white/15 rounded-sm px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#D4AF37]/60">
                <option value="">{t.choose}</option>
                {ROLE_VALUES.map((r, i) => <option key={r} value={r}>{t.roles[i]}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[#D4AF37] text-xs font-bold tracking-wide mb-1.5 block">{t.club}</label>
              <input name="club_name" value={form.club_name} onChange={handleChange} placeholder={t.clubPlaceholder}
                className="w-full bg-[#0D1B2A] border border-white/15 rounded-sm px-4 py-2.5 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#D4AF37]/60" />
            </div>
            {failed && (
              <p role="alert" className="text-xs text-red-300 leading-relaxed">
                {t.sendError} <a href={`mailto:${PUBLIC_EMAIL}`} dir="ltr" className="underline">{PUBLIC_EMAIL}</a>
              </p>
            )}
            <button
              onClick={handleSubmit}
              disabled={!form.full_name || !form.email || !form.role_interest || submitting}
              className="w-full font-black text-sm py-3 rounded-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all bg-[#D4AF37] text-[#0D1B2A] hover:bg-amber-400"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} {t.submit}
            </button>
            <p className="text-[11px] text-white/40 leading-relaxed">
              {t.privacyNote} <a href={`${import.meta.env.BASE_URL}privacy`} className="underline">{legal.privacyTitle}</a>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}