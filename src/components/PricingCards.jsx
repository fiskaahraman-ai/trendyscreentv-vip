'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, planName, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// The 1/2/3-screens switch re-keys the cards inside a React <ViewTransition>, so the prices cross-fade
// where the browser supports view transitions and simply swap everywhere else.
const Swap = ViewTransition || Fragment;

const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];

export default function PricingCards({ idPrefix = 'plans', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));

  return (
    <div className="ts-plans">
      <div className="ts-switch-row">
        <p className="ts-switch-label" id={`${idPrefix}-label`}>How many screens play at once</p>
        <div className="ts-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={screens === n}
              className={`ts-switch-opt${screens === n ? ' ts-on' : ''}`}
              onClick={() => choose(n)}
            >
              {n} {n === 1 ? 'screen' : 'screens'}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="ts-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens === 2 ? (p.prices[1] * 2 - price) : 0;
            const msg = `Hi TrendyScreen TV, I want the ${p.months}-month plan on ${screens} ${screens === 1 ? 'screen' : 'screens'} at ${fmt(price)}.`;
            return (
              <article key={p.id} className={`ts-plan${p.recommended ? ' ts-pick' : ''}`}>
                <div className="ts-plan-head">
                  <h3>{planName(p.months)}</h3>
                  {p.recommended && <span className="ts-badge">Best value</span>}
                </div>
                <p className="ts-plan-price"><span>{fmt(price)}</span> in total</p>
                <p className="ts-plan-month">{perMonth(price, p.months)} per month</p>
                <p className="ts-plan-note">
                  {saving > 0 ? `${saving}% cheaper than 3 months` : 'Shortest plan, full lineup'}
                  {discountSave > 0 ? `. Two screens take 10% off: you keep ${fmt(discountSave)}` : ''}
                </p>
                <ul className="ts-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {screens === 1 ? 'screen' : 'screens'} at once</li>
                  {included.map((t) => (
                    <li key={t}><IconCheck width={18} height={18} />{t}</li>
                  ))}
                </ul>
                <a className={p.recommended ? 'ts-btn ts-btn--wa' : 'ts-btn ts-btn--ghost'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Get started with the ${p.months}-month plan`}>Get started</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
