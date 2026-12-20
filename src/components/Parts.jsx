import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import Img from './Img';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { imageAlt } from '@/data/images';
import { rich } from '@/lib/rich';

// Header block of every inner page: breadcrumbs, one H1, a lead paragraph.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="ts-pagehead">
      <div className="ts-wrap ts-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="ts-lead">{rich(lead)}</p>}
        {updated && <p className="ts-updated">Last updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '' }) {
  return (
    <section className={`ts-sec${alt ? ' ts-sec--alt' : ''} ${className}`}>
      <div className={`ts-wrap${narrow ? ' ts-narrow ts-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="ts-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, two buttons (the secondary one is an internal link, text set per page).
export function CtaBand({ title, text, waText, waLabel = 'Message us on WhatsApp', href, hrefLabel }) {
  return (
    <section className="ts-sec ts-cta">
      <div className="ts-wrap ts-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="ts-cta-actions">
          <a className="ts-btn ts-btn--wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="ts-btn ts-btn--ghost" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Sideways strip of generic cinema photos (real photos, never film posters).
export function Reel() {
  const names = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `strip-${n}`);
  return (
    <div className="ts-strip" role="group" aria-label="Cinema and movie night photos, sliding sideways">
      <div className="ts-strip-track">
        {names.map((n) => (
          <figure key={n} className="ts-strip-item">
            <Img name={n} alt={imageAlt[n]} sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
        {names.map((n) => (
          <figure key={`${n}-b`} className="ts-strip-item" aria-hidden="true">
            <Img name={n} alt="" sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
      </div>
    </div>
  );
}
