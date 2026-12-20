import manifest from '@/data/hero-manifest.json';

const set = (key, ext) => manifest[key].widths.map((w) => `/img/hero-${key}-${w}.${ext} ${w}w`).join(', ');
const PHONE = '(max-width: 640px)';
const DESK = '(min-width: 641px)';

// The hero photo as a real picture: phone crop under 641px, AVIF first, WebP fallback, preloaded to match.
export default function HeroPicture({ alt }) {
  const d = manifest.d;
  const m = manifest.m;
  return (
    <>
      <link rel="preload" as="image" type="image/avif" media={PHONE} imageSrcSet={set('m', 'avif')} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media={DESK} imageSrcSet={set('d', 'avif')} imageSizes="100vw" fetchPriority="high" />
      <picture>
        <source media={PHONE} type="image/avif" srcSet={set('m', 'avif')} sizes="100vw" />
        <source media={PHONE} type="image/webp" srcSet={set('m', 'webp')} sizes="100vw" />
        <source type="image/avif" srcSet={set('d', 'avif')} sizes="100vw" />
        <source type="image/webp" srcSet={set('d', 'webp')} sizes="100vw" />
        <img src={`/img/hero-d-${d.widths[1]}.webp`} width={d.width} height={d.height} alt={alt} loading="eager" fetchPriority="high" />
      </picture>
    </>
  );
}
