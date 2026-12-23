import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { usePageStrings } from '@/lib/i18n/homeStrings';
import { PUBLIC_EMAIL } from '@/config';

// The association's legal documents, published as the PDFs the CEO approved.
// The Hebrew PDF is the binding text in every language.
const DOCS = {
  privacy: { file: '/docs/privacy-policy.pdf', downloadName: 'מדיניות פרטיות גרסה 1.0.pdf', version: '1.0', effective: '22.12.2026' },
  terms: { file: '/docs/terms-of-use.pdf', downloadName: 'תנאי שימוש גרסה 1.0.pdf', version: '1.0', effective: '23.12.2026' },
};

const gold = 'text-[#D4AF37]';

export default function Legal({ kind = 'privacy' }) {
  const { legal: t, dir } = usePageStrings();
  const title = kind === 'terms' ? t.termsTitle : kind === 'cookies' ? t.cookiesTitle : t.privacyTitle;
  const doc = DOCS[kind];

  return (
    <div className="min-h-screen bg-[#0D1B2A]" dir={dir}>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-3xl font-black text-white mb-3">{title}</h1>

        {doc ? (
          <>
            <p className="text-sm text-white/60 mb-2">
              {t.version} {doc.version} · {t.effective}<span dir="ltr">{doc.effective}</span>
            </p>
            {t.hebrewNote && <p className="text-sm text-white/75 mb-4">{t.hebrewNote}</p>}
            <div className="flex flex-wrap gap-3 mb-6">
              <a href={doc.file} download={doc.downloadName}
                 className="inline-block rounded-lg bg-[#D4AF37] text-[#0D1B2A] font-bold text-sm px-5 py-2.5">
                {t.download}
              </a>
              <a href={doc.file} target="_blank" rel="noopener"
                 className={`inline-block rounded-lg border border-[#D4AF37]/60 ${gold} text-sm px-5 py-2.5`}>
                {t.open}
              </a>
            </div>
            <iframe src={doc.file} title={title}
                    className="w-full h-[80vh] rounded-lg border border-white/10 bg-white" />
          </>
        ) : (
          <div className="space-y-4 text-white/75 leading-relaxed text-sm">
            {t.cookies.map((line, i) => <p key={i}>{line}</p>)}
            <p className="text-white/50 text-xs">{t.cookiesSource}</p>
            <Link to="/privacy" className={`inline-block ${gold} underline`}>{t.cookiesFull}</Link>
          </div>
        )}

        <p className="text-sm text-white/75 mt-8">
          {t.contact} <a href={`mailto:${PUBLIC_EMAIL}`} dir="ltr" className={`${gold} underline`}>{PUBLIC_EMAIL}</a>
        </p>
        <Link to="/" className={`inline-block mt-6 text-sm ${gold} underline`}>{t.back}</Link>
      </main>
      <Footer />
    </div>
  );
}
