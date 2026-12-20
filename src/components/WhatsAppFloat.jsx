'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('ts-tip-off')) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => {
    setTip(false);
    sessionStorage.setItem('ts-tip-off', '1');
  };

  return (
    <div className="ts-float">
      {tip && (
        <div className="ts-float-tip" role="status">
          <p>Questions before you order? Ask on WhatsApp, we answer day and night.</p>
          <button type="button" onClick={closeTip} aria-label="Close this message"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="ts-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with TrendyScreen TV on WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}
