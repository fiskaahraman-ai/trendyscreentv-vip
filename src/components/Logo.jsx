// Own logo mark: a rounded screen with a play triangle and a small stand, drawn as inline SVG.
export function LogoMark({ size = 36 }) {
  return (
    <svg className="ts-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="3" y="6" width="42" height="29" rx="8" fill="#F07167" />
      <path d="M20 14.5v12.5l11-6.25z" fill="#0F2C30" />
      <rect x="15" y="39" width="18" height="4" rx="2" fill="#F2E9DC" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="ts-logo">
      <LogoMark />
      <span className="ts-logo-word">TrendyScreen<span> TV</span></span>
    </span>
  );
}
