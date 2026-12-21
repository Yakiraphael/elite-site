import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { usePageStrings } from '@/lib/i18n/homeStrings';
import { CONTACT_EMAIL } from '@/config';

// Interim privacy policy / terms page (21.12.2026) until the full documents are written.
export default function Legal({ kind = 'privacy' }) {
  const { legal: t, dir } = usePageStrings();
  const title = kind === 'terms' ? t.termsTitle : t.privacyTitle;
  const lines = kind === 'terms' ? t.terms : t.privacy;

  return (
    <div className="min-h-screen bg-[#0D1B2A]" dir={dir}>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <p className="text-xs text-[#D4AF37] tracking-widest mb-2">{t.interim}</p>
        <h1 className="text-3xl font-black text-white mb-8">{title}</h1>
        <div className="space-y-4 text-white/75 leading-relaxed text-sm">
          {lines.map((line, i) => (
            <p key={i}>
              {line}
              {i === lines.length - 1 && (
                <> <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="text-[#D4AF37] underline">{CONTACT_EMAIL}</a></>
              )}
            </p>
          ))}
        </div>
        <Link to="/" className="inline-block mt-10 text-sm text-[#D4AF37] underline">{t.back}</Link>
      </main>
      <Footer />
    </div>
  );
}
