// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'TrendyScreen TV',
  url: 'https://www.trendyscreentv.vip',
  domain: 'trendyscreentv.vip',
  alternateNames: ['TrendyScreen', 'Trendy Screen TV', 'TrendyScreenTV', 'TrendyScreen IPTV', 'Trendy Screen IPTV', 'trendyscreentv'],
  tagline: 'IPTV you can test before you commit',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-18',
  updated: '2026-12-18',
  facts: {
    channels: '40,000+',
    vod: '200,000+',
    uptime: '99.9%',
    refundDays: 5,
    lowestMonthly: '$5.75',
    regions: 'USA, Canada and Europe',
  },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: ',
  help: 'Hi TrendyScreen TV, my subscription has a problem. What happens is: ',
  general: 'Hi TrendyScreen TV, I have a question before I order: ',
  reseller: 'Hi TrendyScreen TV, please send me the reseller credit packages: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Pricing' },
    { href: '/channels/', label: 'Channels' },
    { href: '/features/', label: 'Features' },
    { href: '/devices/', label: 'Devices' },
    { href: '/setup/', label: 'Setup' },
    { href: '/support/', label: 'Support' },
  ],
  more: [
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy-policy/', label: 'Privacy policy' },
    { href: '/refund-policy/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
