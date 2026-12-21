// Image registry. Sources live in assets/source (real Unsplash photos, free licence incl. commercial use, copied and re-encoded).
// scripts/images.mjs writes public/img/<name>-<width>.webp and src/data/image-manifest.json from this list.
const strip = (n) => ({ name: `strip-${n}`, source: `strip-${n}.jpg`, widths: [320, 480, 640], ratio: [2, 3], position: 'attention' });

export const images = [
  { name: 'match-night', source: 'match-night.jpg', quality: 76, widths: [640, 960, 1280, 1920], ratio: [16, 9], position: 'centre' },
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(strip),
];

export const imageAlt = {
  'match-night': 'Friends cheer a touchdown on a big TV during a best IPTV subscription test',
  'strip-1': 'A film projector sending a beam of light through smoke in the dark',
  'strip-2': 'An old cinema hall with a curved ceiling and a bright screen',
  'strip-3': 'Empty red cinema seats beside a lit staircase in a dark auditorium',
  'strip-4': 'A cinema entrance lit in pink neon with a staircase behind the glass',
  'strip-5': 'Silhouetted audience facing a glowing screen in a small cinema room',
  'strip-6': 'Two viewers on a sofa facing a large TV in a dim room',
  'strip-7': 'A striped popcorn bucket tipped over with popcorn spread on a dark floor',
  'strip-8': 'Rows of red paper cups filled with fresh popcorn',
};
