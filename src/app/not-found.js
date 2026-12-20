import Link from '@/components/Link';

export const metadata = { title: 'Page not found | TrendyScreen TV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="ts-sec">
      <div className="ts-wrap ts-narrow">
        <h1>This page does not exist</h1>
        <p className="ts-lead">The link may be old or mistyped. Start from the home page or the pricing page instead.</p>
        <p><Link className="ts-btn" href="/">Go to the home page</Link> <Link className="ts-btn ts-btn--ghost" href="/pricing/">See pricing</Link></p>
      </div>
    </section>
  );
}
