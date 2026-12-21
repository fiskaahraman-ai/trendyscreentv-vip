# trendyscreentv.vip: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand: **TrendyScreen TV** (main spelling, owner confirmed Dec 18 2026; variants: TrendyScreen, Trendy Screen TV, TrendyScreenTV, Trendy Screen IPTV, trendyscreentv). qa-check <Brand> = `TrendyScreen TV`.
- Domain: **trendyscreentv.vip**. Canonical URL: **https://www.trendyscreentv.vip** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-18 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip**, built from GENERIC movie-night / cinema / screen photos from Pexels or Unsplash (commercial licence, never AI), NEVER real film or series posters and never images\posters\_risky (owner proposal 10, Dec 18 2026).
- Images: the hero and every large image = real Pexels/Unsplash photos only (commercial licence, never AI, never from C:\pr\websits or the images\ files that came from it: see images\SOURCES.md). Small secondary images (device icons, small thumbnails) may come from the pool, always copied, re-encoded to WebP without EXIF, renamed and re-cropped.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder: C:\pr\aagent atoumiotn

## Run of Dec 18 2026: decisions for this site (main session, owner approved)
- Stack: Next.js **16.5.3**, React **19.3.1** (stable latest, checked Dec 18 2026), JavaScript, App Router, static export, trailingSlash. Port: **3102**. Starter: **bases\photo-hero-base**.
- Brand research (done by the main session, owner confirmed "TrendyScreen TV"): see C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\run1\trendyscreentv.vip-brand.md; copy its findings into seo-keywords.md. Same-name sellers exist (trendyscreen.com, trendyscreeniptv.org, trendyscreens.io): never copy or mention them. The saved copy of trendyscreen.com in images\ must NOT be used at all.
- Theme: **DARK** deep petrol page background (e.g. #0F2C30, one slightly lighter petrol for alternate sections). Accent: **coral** (e.g. #F07167; check AA contrast). Fonts: **Space Grotesk** (headings) + **DM Sans** (body), both variable: no weight array. Re-check design-used.md before choosing, append your line at once.
- Hero: **full-width lifestyle background PHOTO** with a soft dark overlay, **text + 2 buttons CENTRED**, small facts row. Photo: a real Pexels/Unsplash photo of friends or fans cheering a match in front of a big TV at home (or a couple with popcorn in front of a big screen), from a DIFFERENT shoot than sofatv.shop's hero and every hero in hero-used.md (grep the ID, compare by eye). Reserve it in hero-used.md at once with the exact URL.
- Signature technique (Owner's rule 4): **Motion (motion.dev) subtle parallax on the hero photo layer, loaded lazily after first paint** (off under prefers-reduced-motion and on small/weak devices; never the LCP element itself moving before paint) + **CSS container queries** for the pricing cards and device cards. Lighthouse perf >= 90 wins: if Motion hurts it, drop it for a CSS scroll-driven version.
- Posters: **YES** (generic movie-night photos only, see the posters line above).
- Prices (owner, Dec 18 2026): 1 screen 3m $35 / 6m $49 / 12m $69; 2 screens $63 / $88.20 / $124.20; 3 screens $105 / $147 / $207. Lowest monthly price **$5.75**. Facts: **40,000+ channels**, 200,000+ VOD, 4K/FHD, EPG, Xtream Codes + M3U, 99.9% uptime, 24/7 WhatsApp, free trial on request, 5-day refund window, USA/Canada/Europe.
- Accepted quality proposals (owner, Dec 18 2026): (1) real Pexels/Unsplash photos for the hero and large images, never AI; (3) responsive images at build time (640/960/1280/1920 WebP + srcset/sizes, width/height; hero fetchpriority high, others lazy); (4) own OG image per page (1200x630, generated at build time with sharp); (10) a poster strip, if this site has one, from generic movie-night photos only, never real posters.
- Owner's SEO decisions (Dec 18 2026, same spec as the first site of the run):
  - No SEO stop point: research, write competitor-gap.md + keyword-map.md + internal-links.md, then build on. Put a short gap summary and the 3 blog topics in your final report.
  - URLs: core pages fixed and short (/pricing/, /channels/, /features/, /devices/, /free-trial/, /faq/, /about/, /contact/, /reseller/, /support/, /setup/ + the policy pages). Device guides: **/setup/iptv-<device>/**. Blog: /blog/<slug>/ with the focus keyword in the slug.
  - The HOME page owns the brand queries. Owner, Dec 18 2026 (later the same day): the brand appears ONCE in every title and H1 (no variant next to it); variants only in schema alternateName, one FAQ question, one natural /about/ sentence, alt text and natural sentences; never "also searched as / known as / called / written / typed". **/about/ and /contact/ have NO focus keyword** (row with `-` in keyword-map.md).
  - **Indexed:** every core page, /blog/ (hub of the 3 articles, own focus keyword), /contact/, /faq/ (own focus keyword, not /support/'s). **Noindex + out of the sitemap: ONLY the policy pages** (terms, privacy, refund, dmca).
  - /channels/: GENERAL categories only (sports, movies, series, kids, news, international), **no channel names and no channel logos**.
  - **No licensing claim.** The words "legal", "licensed", "licence"/"license" and "official" must appear NOWHERE in the built site (text, headings, metas, alt, schema, footer headings, button labels, URLs). Policy pages: e.g. "Terms of service", "Privacy policy", "Refund policy", "DMCA"; footer column title e.g. "Policies". Before the gate, grep the built HTML (out/ and .next/server/app) case-insensitively for `\b(legal|licensed|licen[cs]e|official)\b`: zero hits.
- **Competitor research with head data (owner's fix):** for each MAIN query (the brand in its spellings, the home keyword, the focus keyword of every core page, one device-guide keyword and the 3 blog keywords), web-search it and collect the top 5-8 organic URLs (skip obvious spam), write them to C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\trendyscreentv-vip\urls.txt (a line "# <query>" before each group, then one URL per line), run node "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\run1\head-scan.mjs" "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\trendyscreentv-vip\urls.txt" --out "C:\Users\HP\AppData\Local\Temp\claude\s\555643907327\scratchpad\trendyscreentv-vip\head-scan.md" (title, meta, robots, canonical, H1, H2s, JSON-LD types, dates, word count) and use it in competitor-gap.md. Never copy that script into the project.
- Starter: the clean starter in bases\ (built from scratch for sofatv.shop this run): skeleton only. Change the class prefix, component names, section components and their order, layout, palette, fonts, all copy, schema wording and image names. fingerprint-check must pass against it and against site-brands\sofatv-shop.

## Build notes (builder, Dec 18 2026)
- Class prefix `ts-`; components renamed (Parts, Content, HeroLayer); fonts Space Grotesk + DM Sans (variable, no weight array); palette petrol #0F2C30 / #143A3F, coral #F07167, sand #F2E9DC (design-used.md line appended).
- Signature techniques (Owner's rule 4): (1) Motion (motion.dev) parallax on the hero photo layer, imported lazily after window load and idle, only on screens of 900px and wider that are not weak/save-data and not under prefers-reduced-motion; the photo itself paints first and is the LCP element. (2) CSS container queries: the pricing plan grid (1 / 2 / 3 columns by container width), the card grids and the device tiles.
- Hero: Unsplash photo-1772724317636-d876f3986b7e (Apartment Life, free licence incl. commercial use), reserved in hero-used.md. Strip photos: 8 generic cinema / movie night photos from Unsplash (never posters, no film titles visible).
- Policy URLs: /terms/, /privacy-policy/, /refund-policy/, /dmca/ (noindex, out of the sitemap). No xtream page: the login chooser lives on /setup/.
- Blog (3): iptv-free-trial-checklist, iptv-login-failed, internet-speed-for-4k-iptv. Serve the build with `node scripts/serve.mjs 3102`.
- Banned-words grep (legal / licensed / licence / license / official) over out/ and .next/server/app: zero hits in pages (only minified JS bundles contain such strings).

## Marketing DNA (MARKETING-DNA.md, main session, Dec 18 2026; follow it everywhere: SEO decides WHERE, the DNA decides HOW)
- **Audience:** Sports fans searching just before a big match, often after a seller let them down at kick-off; they want proof before paying
- **Promise:** Test it on your own TV during a real match before you pay (proof: free trial on request via WhatsApp + a ten-test trial checklist with pass marks)
- **Enemy:** Paying up front for a stream that freezes at kick-off
- **Levers:** Risk reversal (test first), commitment (trial, then plan), curiosity (what to test)
- **Framework:** AIDA (match-night energy); objection-first FAQ secondary
- **Voice:** Energetic match-day host: short punchy sentences, match words (kick-off, half-time, match night), no hype words ("insane", "epic"), at most one exclamation mark per page. "Run the trial on a real match, not on a quiet Tuesday." "If the stream holds at kick-off, you will know."
- **Offer framing:** Trial-first, then plans from $5.75 a month (12-month plan)
- **Signature element:** Free-trial checklist: ten tests with a pass mark each, plus the household Mbps calculator
- **CTA style:** Soft first, then direct: "Test it free first", "Run the checklist", then "See the plans"
- **Snippet flavour:** Trial-led and question-led ("Best IPTV Subscription? Test It Free")
- **Visual mood:** Stadium-night energy: dark petrol, coral, Space Grotesk + DM Sans, friends cheering a match

## Dec 21 2026 focus keyword fix
- Owner asked for the focus-keyword and title-uniqueness pass (FOCUS-KEYWORD-RULES.md). Done locally in this folder only; nothing committed or pushed (owner reviews BEFORE-AFTER.md first).
- Title pattern of this site (MARKETING-DNA section 6): "TrendyScreen TV – " + focus keyword + match-day or proof hook, en dash, brand first.
- Guides now carry `kwH2`, `kwP` and `cta` fields (guides.js) rendered by src/app/setup/[device]/page.js; posts carry `cta` (posts.js) rendered by src/app/blog/[slug]/page.js. Keep the focus keyword in them when editing a guide or post.
- Anchor rule kept: at most one anchor per target equals the exact keyword; the others are variants or the keyword inside a longer phrase.
- seo-review.mjs must stay at "no flags", including the cross-site title/H1/meta check; if another site's titles change later, rewrite ours again.
