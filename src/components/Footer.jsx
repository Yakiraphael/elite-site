import { ExternalLink, Mail } from 'lucide-react';
import { PUBLIC_EMAIL } from '@/config';
import { Link } from 'react-router-dom';
import { useHomeStrings } from '@/lib/i18n/homeStrings';

const LOGO = `${import.meta.env.BASE_URL}images/d4c51af10_OfficialLogo-noBG.png`;

export default function Footer() {
  const s = useHomeStrings();

  return (
    <footer className="relative overflow-hidden bg-surface border-t border-hairline">
      <div className="border-b border-hairline py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="text-xs text-ink-muted font-semibold">{s.footer.transparency}</span>
          <a href="https://www.guidestar.org.il/organization/517165627/documents" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-brand border border-brand-line bg-brand-soft hover:bg-brand hover:text-brand-ink transition-colors px-4 py-2 rounded-full">
            <ExternalLink size={13} /> {s.footer.guidestar}
          </a>
        </div>
      </div>

      <div className="py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <img src={LOGO} alt={s.nav.home} className="h-11 w-auto" />
          <div className="text-center">
            <p className="text-xs text-ink-faint">{s.footer.copyright}</p>
            <p className="text-[10px] text-brand/70 mt-1 tracking-[0.3em] uppercase">{s.footer.motto}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {s.footer.links.map((link, i) => (
              <Link key={link} to={['/privacy', '/terms', '/cookies', '/#contact'][i] || '/'} className="text-xs text-ink-faint hover:text-brand transition-colors">{link}</Link>
            ))}
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-soft border border-brand-line flex items-center justify-center">
              <Mail size={16} className="text-brand" />
            </div>
            <div className="text-right">
              <span className="text-xs text-brand font-bold block">{s.contact.email}</span>
              <a href={`mailto:${PUBLIC_EMAIL}`} dir="ltr" className="text-sm text-ink-muted mt-0.5 block hover:text-brand transition-colors">{PUBLIC_EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}