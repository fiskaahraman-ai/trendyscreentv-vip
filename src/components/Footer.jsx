import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="ts-footer">
      <div className="ts-wrap ts-footer-grid">
        <div className="ts-footer-brand">
          <Link href="/" className="ts-logo-link" aria-label="TrendyScreen TV home"><Logo /></Link>
          <p>{site.tagline}. Live channels and on-demand films on one, two or three screens, with WhatsApp help day and night.</p>
        </div>
        <nav aria-label="Browse the site" className="ts-footer-col">
          <p className="ts-footer-title">Browse</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Get started" className="ts-footer-col">
          <p className="ts-footer-title">Get started</p>
          {nav.more.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Policies" className="ts-footer-col">
          <p className="ts-footer-title">Policies</p>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="ts-wrap ts-footer-base">
        <p>&copy; {new Date().getFullYear()} {site.name}. Plans and prices checked December 2026.</p>
      </div>
    </footer>
  );
}
