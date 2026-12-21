// Content pages served by app/[slug]/page.js. Every block uses the inline markup of src/lib/rich.jsx.
// Facts: only the confirmed ones (playbook section 4). No channel names, no rights claims, no ratings.
import { guides } from './guides.js';

const deviceRows = [
  ['Fire TV Stick, Fire TV Cube, Fire TV sets', 'Player app from the Amazon Appstore or loaded with Downloader', 'Xtream Codes or M3U', 'firestick', 'Yes'],
  ['Android TV, Google TV, Nvidia Shield, TV boxes', 'Player app from Google Play', 'Xtream Codes or M3U', 'android-tv', 'Yes'],
  ['Samsung Smart TV (Tizen)', 'Player app from the Apps panel, depends on model year', 'Xtream Codes or M3U', 'samsung-tv', 'Check the model'],
  ['LG Smart TV (webOS)', 'Player app from the LG Content Store, depends on model year', 'Xtream Codes or M3U', 'lg-tv', 'Check the model'],
  ['Apple TV 4K and HD', 'Player app from the App Store', 'Xtream Codes', 'apple-tv', 'Yes'],
  ['MAG box', 'Built-in portal, no app to install', 'Portal URL and MAC address', 'mag-box', 'Yes'],
  ['iPhone and iPad', 'Player app from the App Store', 'Xtream Codes or M3U', 'iphone', 'Yes'],
  ['Android phone and tablet', 'Player app from Google Play', 'Xtream Codes or M3U', 'android-phone', 'Yes'],
  ['Windows PC', 'VLC or a desktop player', 'M3U link or Xtream Codes', 'windows-pc', 'Yes'],
  ['Mac', 'VLC or a macOS player', 'M3U link or Xtream Codes', 'mac', 'Yes'],
];

const g = (key) => guides.find((x) => x.key === key);

export const pages = {
  channels: {
    meta: 'channels',
    h1: 'IPTV channel categories: what the 40,000+ live channels cover',
    lead: 'TrendyScreen TV carries more than 40,000 live channels, and the quickest way to understand them is by IPTV channel categories rather than a name list that would be out of date in a month. This page maps six groups to what you actually watch, shows where to find each one in the player and what to test first. Live TV sits beside 200,000+ movies and series on demand.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Channels', href: '/channels/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Six IPTV channel categories, one lineup' },
          { t: 'p', x: 'The 40,000+ figure counts every language and region, so most households will only ever browse a few hundred of them. The player sorts the list into the groups below, and that is where you start. The IPTV channel categories stay put while single channels come and go.' },
          {
            t: 'cards', cols: 3,
            items: [
              { icon: 'ball', title: 'Sports', body: 'Live sport from North America and Europe, including match-day feeds. Open this group first on a game night.' },
              { icon: 'film', title: 'Movies', body: 'Channels that run films all day, next to the on-demand film shelf.' },
              { icon: 'tv', title: 'Series', body: 'Drama, comedy and reality channels, plus series you can start from episode one.' },
              { icon: 'kids', title: 'Kids', body: 'Children\'s channels kept in their own group, so a young viewer stays in one list.' },
              { icon: 'news', title: 'News', body: 'Local and world news for the morning round and the evening bulletin.' },
              { icon: 'globe', title: 'International', body: 'Channels in many languages, for homes that follow more than one country.' },
            ],
          },
        ],
      },
      {
        alt: true, narrow: true,
        blocks: [
          { t: 'h2', x: 'Where to look, and what to test first' },
          { t: 'p', x: 'Live channels run to the clock and follow the TV guide, while the on-demand library waits until you press play. A plan includes both. Picture quality reaches 4K and Full HD when the source sends it, and 4K asks more of your line than HD does, as the [internet speed guide for 4K IPTV](/blog/internet-speed-for-4k-iptv/) shows in Mbps.' },
          {
            t: 'table',
            caption: 'A test list for the first evening',
            head: ['You want', 'Open in the player', 'Test this'],
            rows: [
              ['A game tonight', 'Live TV, Sports group', 'Start the channel ten minutes early and watch the first minutes on your usual TV.'],
              ['Something for the children', 'Live TV, Kids group', 'Scroll the group yourself before the child uses it.'],
              ['A film for the evening', 'Movies, then on demand', 'Search for one older and one recent title and start both.'],
              ['News in another language', 'International group', 'Check that your language is in the list, because coverage differs by language.'],
              ['A show you missed', 'TV guide (EPG)', 'Scroll back in the guide on a channel you know. If the grid stays blank after ten minutes, refresh the playlist in the player settings and then [message support](wa:help).'],
            ],
          },
        ],
      },
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'No channel names on purpose' },
          { t: 'p', x: 'Names change, move between groups and drop out. We would rather you judge the lineup on your own TV, so [ask for a free trial](/free-trial/) and look for the channels you care about before you pay. Once you are happy, the [plans and prices](/pricing/) page shows what each length costs.' },
          { t: 'p', x: 'Not sure your TV will run the player? The [IPTV compatible devices table](/devices/) answers that in one look.' },
        ],
      },
    ],
    cta: { title: 'See the lineup on your own TV', text: 'Ask for a trial login and check your favourite IPTV channel categories before you choose a plan.', waText: 'Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: ', waLabel: 'Test it free first', href: '/pricing/', hrefLabel: 'compare the plans' },
  },

  features: {
    meta: 'features',
    h1: 'IPTV features worth checking before you pay',
    lead: 'Every TrendyScreen TV plan has the same IPTV features, whatever the length or the number of screens: live channels, on-demand films, a TV guide, two login types and help on WhatsApp. The table lists each feature as a fact you can check, and the section after it says plainly what we do not promise.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Features', href: '/features/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The IPTV features list, as facts' },
          {
            t: 'table',
            caption: 'Included on every plan',
            head: ['Feature', 'What it means for you', 'Where to check it'],
            rows: [
              ['40,000+ live channels', 'Sport, movies, series, kids, news and international groups', '[channel categories of the IPTV lineup](/channels/)'],
              ['200,000+ VOD titles', 'Movies and series you start whenever you like', 'The Movies and Series tabs in the player'],
              ['4K and Full HD', 'The best quality each source provides; 4K needs a fast connection', '[speed needed for 4K IPTV](/blog/internet-speed-for-4k-iptv/)'],
              ['TV guide (EPG)', 'A programme grid for live channels', 'The Guide tab after the first load'],
              ['Xtream Codes and M3U', 'Two login types, so most players work', '[Xtream or M3U, which login suits your app](/setup/)'],
              ['99.9% server uptime', 'The servers are built to stay on', 'Support can check a fault against the server'],
              ['Help on WhatsApp', 'A person replies, day and night', '[the support fix table](/support/)'],
              ['Free trial on request', 'Test before you pay', '[how to ask for the trial](/free-trial/)'],
              ['5-day refund window', 'For technical faults we cannot solve', '[the refund policy](/refund-policy/)'],
            ],
          },
          { t: 'h2', x: 'What we do not promise' },
          { t: 'ul', items: [
            'Every channel in 4K: many are Full HD or lower, because that is what the source sends.',
            'A fixed channel list: channels move, so we describe groups instead.',
            'The same app on every TV: a few Samsung and LG models limit which players you can install, and the [list of IPTV compatible devices](/devices/) says so.',
          ] },
          { t: 'h2', x: 'Features that do not change with the plan' },
          { t: 'p', x: 'All IPTV features stay the same across the 3, 6 and 12-month plans, which differ only in length and price, and the screen switch sets how many devices stream together. Nothing is held back from the cheaper plans. The [IPTV prices](/pricing/) page shows the cost of each combination.' },
        ],
      },
    ],
    cta: { title: 'Check the features yourself', text: 'A trial login shows the lineup, the guide and the IPTV features on your own TV.', waText: 'Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: ', waLabel: 'Test it free first', href: '/pricing/', hrefLabel: 'see the prices' },
  },

  devices: {
    meta: 'devices',
    h1: 'IPTV compatible devices: check your TV or box before you order',
    lead: 'TrendyScreen TV works on IPTV compatible devices from every big platform: Fire TV, Android TV, Samsung, LG, Apple TV, MAG boxes, phones, tablets, Windows and Mac. The table shows the app type and the login each one uses, and links to the guide with the real menu names.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Devices', href: '/devices/' }],
    sections: [
      {
        alt: false,
        blocks: [
          { t: 'h2', x: 'IPTV compatible devices, with app and login' },
          {
            t: 'table',
            caption: 'Device, app and login',
            head: ['Device', 'How it plays', 'Login', 'Steps', 'Works with a player'],
            rows: deviceRows.map((r) => [r[0], r[1], r[2], `[${g(r[3]).device} IPTV guide](/setup/iptv-${r[3]}/)`, r[4]]),
          },
          { t: 'p', x: '"Check the model" means that the player apps allowed on the TV depend on its model year and region. Open the TV\'s app store and search before you order, or [message support with the model number](wa:general) and we tell you.' },
        ],
      },
      {
        alt: true, narrow: true,
        blocks: [
          { t: 'h2', x: 'How to pick the right screen count' },
          { t: 'p', x: 'A plan with two screens plays two devices at the same moment, for example the living-room TV and a phone. Devices you own but do not play together do not count. The [IPTV prices](/pricing/) page lets you switch between one, two and three screens and see the new price.' },
          { t: 'h2', x: 'Not on the list?' },
          { t: 'p', x: 'Any player that accepts Xtream Codes or an M3U link will work, including some set-top boxes and game consoles. That is the whole test for IPTV compatible devices. If yours is not above, ask for a [free IPTV trial on WhatsApp](/free-trial/) and test it first.' },
        ],
      },
    ],
    cta: { title: 'Test your own device', text: 'Tell us the model and we say whether it is among the IPTV compatible devices, then send a trial login in the right format.', waText: 'Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: ', waLabel: 'Test it free first', href: '/setup/', hrefLabel: 'open the setup hub' },
  },

  setup: {
    meta: 'setup',
    h1: 'How to set up IPTV on any device: pick yours and follow the steps',
    lead: 'Learning how to set up IPTV takes about fifteen minutes per TV once you have the login. Pick your device below for the steps with menu names, or read the short checklist first so that nothing is missing when you start.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How to set up IPTV: three things to have first' },
          { t: 'ol', items: [
            'Your login. It arrives as a server URL, username and password (Xtream Codes), as an M3U link, or as a portal address for a MAG box. No login yet? [Ask for a free IPTV trial](/free-trial/).',
            'A working connection on the device, ideally wired or on 5 GHz Wi-Fi for 4K.',
            'The device\'s own app store signed in, so you can install a player.',
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Choose your device' },
          { t: 'p', x: 'Not sure how to set up IPTV on a device that is not listed? Any player that takes Xtream Codes or an M3U link will do, and a message on WhatsApp gets you the right login.' },
          { t: 'cards', cols: 2, items: guides.map((x) => ({ title: x.device, body: `${x.login}, on ${x.short.charAt(0).toLowerCase()}${x.short.slice(1)}.`, href: `/setup/iptv-${x.key}/`, linkText: `${x.device} IPTV steps` })) },
        ],
      },
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Xtream Codes or M3U: which login to use' },
          { t: 'p', x: 'Both logins open the same channels. Use the one your player asks for. If it offers both, pick Xtream Codes, because the player then builds the sections and the TV guide for you.' },
          {
            t: 'table',
            caption: 'Which login fits which player',
            head: ['Your player asks for', 'Enter', 'Good to know'],
            rows: [
              ['Server URL, username, password', 'The three Xtream Codes fields exactly as sent', 'Includes the guide and the movie shelves'],
              ['A playlist link or URL', 'The M3U link, pasted whole', 'Paste it rather than typing; the guide may be a separate address'],
              ['A portal URL and a MAC address', 'The portal address, and send us the MAC', 'MAG boxes only; see [the portal setup for a MAG box](/setup/iptv-mag-box/)'],
            ],
          },
          { t: 'p', x: 'After setup, the [support fix table](/support/) covers black screens and login errors, and the [IPTV features list](/features/) tells you what to expect from the guide.' },
        ],
      },
    ],
    cta: { title: 'Stuck on a step?', text: 'Send the device model and the step you reached, and a person on WhatsApp helps with how to set up IPTV on that screen.', waText: 'Hi TrendyScreen TV, I need help with setup. My device is: ', waLabel: 'Ask for setup help', href: '/devices/', hrefLabel: 'check device compatibility' },
  },

  support: {
    meta: 'support',
    h1: 'IPTV problems and fixes: find your symptom, then the solution',
    lead: 'IPTV problems and fixes are easiest to sort by symptom. Find what you see in the first column, try the fix in the third, and message support if it persists. Most faults are a typo in the login, a full storage, or a weak connection, and each has a quick check.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Support', href: '/support/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The fault matrix: IPTV problems and fixes by symptom' },
          {
            t: 'table',
            caption: 'The fault matrix',
            head: ['What you see', 'Usual cause', 'Do this'],
            rows: [
              ['Login failed or invalid details', 'A typo, a trailing space, or the wrong login type', 'Retype the server URL, username and password, then follow the [IPTV login failed check, field by field](/blog/iptv-login-failed/).'],
              ['Black screen with sound', 'Player decoding setting', 'Switch the player\'s decoder from hardware to software, or the reverse, in its settings.'],
              ['Channels load but one group is empty', 'The list did not finish loading', 'Refresh the playlist in the player\'s settings and wait a few minutes.'],
              ['Picture freezes every few seconds', 'Weak connection or Wi-Fi congestion', 'Use a cable, or move to 5 GHz Wi-Fi, then compare with [the speed needed for 4K IPTV](/blog/internet-speed-for-4k-iptv/).'],
              ['TV guide is blank', 'Guide not loaded yet or the wrong guide link', 'Wait ten minutes after the first login, then refresh the playlist in the player settings. Check the clock and time zone on the device as well.'],
              ['App says too many connections', 'More screens playing than the plan allows', 'Stop the stream on the other device, or check [which plan covers your screens](/pricing/).'],
              ['App will not install on the TV', 'Not enough storage or the TV blocks the player', 'Free storage and retry, or check the [IPTV compatible devices table](/devices/).'],
              ['Nothing plays on one TV only', 'That TV\'s network or app', 'Restart the TV, then compare with a phone on the same Wi-Fi.'],
            ],
          },
          { t: 'h2', x: 'What to send us when it does not clear' },
          { t: 'ul', items: [
            'The device and model, and the player app you use.',
            'What you see, with a photo of the screen if you can.',
            'The time it happened and one channel name that failed.',
          ] },
          { t: 'p', x: 'A fault that stays unresolved after we have checked it falls under the 5-day refund window described in the [refund policy](/refund-policy/). Most of the IPTV problems and fixes above need only a restart, a cable or a retyped field. The [setup guides](/setup/) cover installation problems step by step.' },
        ],
      },
    ],
    cta: { title: 'Message support', text: 'A person reads it, at any hour. Put the symptom and the device in the first line; if the IPTV problems and fixes table did not clear it, we take it from there.', waText: 'Hi TrendyScreen TV, my subscription has a problem. What happens is: ', waLabel: 'Report a problem', href: '/faq/', hrefLabel: 'read the common questions' },
  },

  'free-trial': {
    meta: 'freeTrial',
    h1: 'Free IPTV trial: ask on WhatsApp, then test it on a live match',
    lead: 'A free IPTV trial is available from TrendyScreen TV on request. Message us on WhatsApp with your device and country and we send a login. The checklist below tells you what to test in the first hour, so the trial answers the question you actually have before you pay.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Free trial', href: '/free-trial/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How to ask for a free IPTV trial' },
          { t: 'ol', items: [
            'Open WhatsApp with the button on this page. The message is written for you.',
            'Add your device (for example "Samsung TV, 2021") and your country.',
            'We reply with the login in the format that device needs.',
            'Install a player using [how to set up IPTV on your device](/setup/) and enter the login.',
          ] },
          { t: 'h2', x: 'The checklist for your trial hour' },
          {
            t: 'table',
            caption: 'What to test, and what a pass looks like',
            head: ['Test', 'How', 'Pass'],
            rows: [
              ['Your must-have channels', 'Search the groups you care about in the [IPTV channel groups and categories](/channels/)', 'They are there and start within a few seconds.'],
              ['Busy-hour streaming', 'Watch a live channel in the evening, not at noon', 'No repeated freezing for ten minutes.'],
              ['Picture quality', 'Pick a channel that lists 4K or Full HD', 'Sharp picture, no constant blocks.'],
              ['The TV guide', 'Open the Guide tab and scroll forward', 'Programmes show times and titles.'],
              ['A film from the library', 'Search for a title and start it', 'It starts, and fast-forward works.'],
              ['Your second screen', 'Play a phone and a TV together if you plan two screens', 'Both keep playing.'],
            ],
          },
          { t: 'p', x: 'Our longer [IPTV free trial checklist](/blog/iptv-free-trial-checklist/) adds the questions to ask any provider, including us. When you are happy, the [price of each plan](/pricing/) is on one page.' },
          { t: 'h2', x: 'What a trial does not change' },
          { t: 'p', x: 'A free IPTV trial runs on the same servers and lineup as a paid plan. If you buy afterwards, the 5-day refund window for unresolved technical faults applies to the paid plan, as set out in the [refund policy](/refund-policy/).' },
        ],
      },
    ],
    cta: { title: 'Ask for your trial login', text: 'Send your device and country, and we reply with the login for your free IPTV trial.', waText: 'Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: ', waLabel: 'Test it free first', href: '/devices/', hrefLabel: 'check your device first' },
  },

  reseller: {
    meta: 'reseller',
    h1: 'IPTV reseller credits: how the packages and margins work',
    lead: 'IPTV reseller credits at TrendyScreen TV are sold in packages between 120 and 600 credits, from $399 to $1,999, and each credit pays for one month on one connection. Use this page to count credits for a client and to see your margin beside our retail prices.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Reseller', href: '/reseller/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How IPTV reseller credits are counted' },
          { t: 'p', x: 'A client on one screen for a year costs you 12 credits; on two screens it is 24. Buy credits as a package, then charge your clients whatever price you decide.' },
          {
            t: 'table',
            caption: 'Packages at both ends of the range',
            head: ['Package', 'Price', 'Cost per credit'],
            rows: [
              ['120 credits', '$399', 'about $3.33'],
              ['600 credits', '$1,999', 'about $3.33'],
            ],
          },
          { t: 'p', x: 'Ask on WhatsApp for sizes between the two. The cost per credit is the same at both ends, so the package size mostly decides the cash you spend up front on IPTV reseller credits.' },
          { t: 'h2', x: 'A margin worksheet to fill in' },
          {
            t: 'table',
            caption: 'Margin per client, one example',
            head: ['Line', 'Formula', 'Example: 12 months, 1 screen'],
            rows: [
              ['Credits used', 'Months times screens', '12'],
              ['Your cost', 'Credits times $3.33', 'about $39.96'],
              ['Your price', 'What you charge', 'Your figure'],
              ['Margin', 'Price minus cost', 'Your figure minus $39.96'],
            ],
          },
          { t: 'p', x: 'Our own retail price for that plan is $69, listed on the [IPTV subscription cost per plan](/pricing/), so your clients can compare. Set your price knowing that.' },
          { t: 'h2', x: 'What your clients will need from you' },
          { t: 'ul', items: [
            'Setup help: send them [how to set up IPTV on their device](/setup/).',
            'A trial first: point them to [how the free IPTV trial works](/free-trial/) and the [free IPTV trial checklist with ten tests](/blog/iptv-free-trial-checklist/).',
            'A first answer on faults: the [IPTV problems and fixes matrix](/support/) solves most of them, and we back you up on WhatsApp.',
          ] },
        ],
      },
    ],
    cta: { title: 'Talk credit packages', text: 'Give us the number of clients you expect and we recommend a package of IPTV reseller credits. New here? Read [who runs TrendyScreen TV](/about/).', waText: 'Hi TrendyScreen TV, please send me the reseller credit packages: ', waLabel: 'Ask about credits', href: '/features/', hrefLabel: 'see what clients get' },
  },

  faq: {
    meta: 'faq',
    h1: 'Common IPTV questions: plans, trial, screens, devices and refunds',
    lead: 'These common IPTV questions cover what people ask before and after they order from TrendyScreen TV. Every answer is short and links to the page with the detail. If yours is not here, ask on WhatsApp.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'FAQ', href: '/faq/' }],
    faq: true,
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Common IPTV questions on buying and plans' },
          {
            t: 'faq',
            items: [
              { q: 'How much does it cost?', a: 'Three, six and twelve months cost $35, $49 and $69 on one screen, which brings the year plan to $5.75 a month. Two and three screens are priced on the [pricing page](/pricing/).' },
              { q: 'What is the difference between the plans?', a: 'Only the length and the price. Every plan has the same channels, films, guide and support.' },
              { q: 'How do I pay?', a: 'You order on WhatsApp and we explain the payment steps there. The site itself does not take card details.' },
              { q: 'Is the name TrendyScreen TV, TrendyScreen IPTV or Trendy Screen TV?', a: 'We write [TrendyScreen TV](/). People also type TrendyScreen IPTV, Trendy Screen TV and TrendyScreenTV, and all of them end up at trendyscreentv.vip.' },
            ],
          },
          { t: 'h2', x: 'Trial, screens and quality' },
          {
            t: 'faq',
            items: [
              { q: 'Can I try it first?', a: 'Yes. Ask on WhatsApp and we send a trial login. The [free IPTV trial page](/free-trial/) has a checklist for it.' },
              { q: 'How many screens can play at once?', a: 'One, two or three, depending on the plan. Count the devices that play at the same time, not the ones you own.' },
              { q: 'Is it really 4K?', a: 'Pictures reach 4K or Full HD when the source supplies that quality. Many channels are lower, and a 4K stream wants a fast line; the [internet speed needed for 4K](/blog/internet-speed-for-4k-iptv/) gives numbers.' },
              { q: 'Which countries is it for?', a: 'The service is aimed at the USA, Canada and Europe.' },
            ],
          },
          { t: 'h2', x: 'Devices and logins' },
          {
            t: 'faq',
            items: [
              { q: 'Will it work on my TV?', a: 'Most TVs and boxes work with a player app. The [IPTV compatible devices table](/devices/) lists each one with its login type.' },
              { q: 'What is Xtream Codes and what is M3U?', a: 'Two ways to log in to a player. Xtream Codes uses a server URL, username and password; M3U is one playlist link. The [setup hub](/setup/) says which one each player wants and shows how to set up IPTV on each screen.' },
              { q: 'Where do I get the app?', a: 'From your device\'s app store. We send the login, you choose the player. The [guide for your device](/setup/iptv-firestick/) shows an example.' },
            ],
          },
          { t: 'h2', x: 'Problems and refunds' },
          { t: 'p', x: 'Most common IPTV questions about faults come down to a typed login or a weak connection.' },
          {
            t: 'faq',
            items: [
              { q: 'What if it stops working?', a: 'Start with the [IPTV problems and fixes table](/support/). If it is still broken, message us with the device and the time.' },
              { q: 'Do you offer refunds?', a: 'We refund technical faults we cannot resolve when you report them within 5 days. The [refund policy](/refund-policy/) lists the steps.' },
              { q: 'The TV guide is empty. Is that a fault?', a: 'Usually it has not finished loading. Give it ten minutes, then refresh the playlist in the player settings and check the time zone on the device.' },
              { q: 'Can I resell it?', a: 'Yes, through credit packages. Read about the [IPTV reseller credits](/reseller/) or how to [resell IPTV with credit packages](/reseller/).' },
            ],
          },
        ],
      },
    ],
    cta: { title: 'Question not answered?', text: 'If your question is not among the common IPTV questions above, ask on WhatsApp and a person replies. You can also read [about TrendyScreen TV](/about/) or the [contact page](/contact/).', waText: 'Hi TrendyScreen TV, I have a question before I order: ', waLabel: 'Ask your question', href: '/blog/', hrefLabel: 'more tutorials' },
  },

  about: {
    meta: 'about',
    h1: 'Who runs TrendyScreen TV, and how help reaches you',
    lead: 'TrendyScreen TV sells IPTV subscriptions to viewers in the USA, Canada and Europe. This page says what we sell, how orders and help work, and how the name is written, so you know who you are dealing with before you message us.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we sell' },
          { t: 'p', x: 'IPTV subscriptions of 3, 6 or 12 months for one, two or three screens. Each includes 40,000+ live channels, 200,000+ movies and series, a TV guide and two login types. The [full list of IPTV features](/features/) and the [IPTV prices](/pricing/) are public.' },
          { t: 'h2', x: 'How orders and help work' },
          { t: 'p', x: 'You reach us on WhatsApp for every step: a question, a trial, an order or a fault. There is no number to call and no ticket system. A person writes back whatever the hour, and the [contact page](/contact/) says what to put in your first message.' },
          { t: 'h2', x: 'How the name is written' },
          { t: 'p', x: 'The name is [TrendyScreen TV](/). You will also see TrendyScreen, Trendy Screen TV, TrendyScreenTV and TrendyScreen IPTV used for the same service at trendyscreentv.vip. Other websites may use similar names for their own businesses; we have no link with them.' },
          { t: 'h2', x: 'Who writes the guides' },
          { t: 'p', x: 'The support team writes the setup and troubleshooting guides after working through the same steps on real devices. The articles in the [blog](/blog/) carry a "Support team" byline for that reason, and each shows the date it was written and updated.' },
        ],
      },
    ],
    cta: { title: 'Say hello on WhatsApp', text: 'Ask anything about plans or devices. A person answers.', waText: 'Hi TrendyScreen TV, I have a question before I order: ', waLabel: 'Message us', href: '/free-trial/', hrefLabel: 'start with a free trial' },
  },

  contact: {
    meta: 'contact',
    h1: 'Reach TrendyScreen TV on WhatsApp whenever the match starts',
    lead: 'The fastest way to reach TrendyScreen TV is WhatsApp, day or night. There is no phone line or ticket form. The table below shows what to write in the first message for each kind of question, so the first reply is the useful one.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to put in your first message' },
          {
            t: 'table',
            caption: 'First message, by topic',
            head: ['Topic', 'Send us', 'Why'],
            rows: [
              ['Free trial', 'Device, model and country', 'We choose the login type for it'],
              ['Choosing a plan', 'Screens that play together and the plan length', 'We confirm the right screen count'],
              ['A fault', 'Device, app, what you see, the time', 'We can check it against the server'],
              ['A refund', 'The problem and what you tried', 'The 5-day window covers unresolved technical faults'],
              ['Reseller credits', 'Package size and expected clients', 'We confirm price and delivery'],
            ],
          },
          { t: 'p', x: 'Installation questions are usually faster to answer from [how to set up IPTV](/setup/), and faults from the [IPTV problems and quick fixes](/support/).' },
          { t: 'p', x: 'Quick answers on price, trial and screens sit in the [common IPTV questions on price and trial](/faq/) too.' },
          { t: 'h2', x: 'Hours' },
          { t: 'p', x: 'Support is open around the clock. A reply at 3 am may take a little longer than one at noon, but a person reads every message.' },
        ],
      },
    ],
    cta: { title: 'Open WhatsApp', text: 'Your message is written for you. Add the device and press send.', waText: 'Hi TrendyScreen TV, I have a question before I order: ', waLabel: 'Open the chat', href: '/faq/', hrefLabel: 'check the common questions' },
  },

  terms: {
    meta: 'terms',
    h1: 'Terms of service',
    lead: 'This page sets out what your TrendyScreen TV subscription includes and what we expect in return. Placing an order means you agree to it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Terms of service', href: '/terms/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The subscription' },
          { t: 'p', x: 'A subscription gives you access to the live channels and on-demand library for the length you paid for, on the number of screens in your plan. The [plans and prices](/pricing/) page lists them. Access starts when we send your login.' },
          { t: 'h2', x: 'Screens and sharing' },
          { t: 'p', x: 'Your login may play on as many screens at the same moment as your plan allows. Sharing it outside your household, or reselling it without a reseller arrangement, can lead us to suspend it.' },
          { t: 'h2', x: 'Acceptable use' },
          { t: 'p', x: 'Use the service for personal viewing. Do not copy, record for redistribution, or rebroadcast what you watch. Do not try to disrupt our servers.' },
          { t: 'h2', x: 'Availability' },
          { t: 'p', x: 'We aim for 99.9% server uptime but cannot guarantee that every channel is available at every moment. Channels can change. If a fault stays unresolved, the [refund policy](/refund-policy/) applies.' },
          { t: 'h2', x: 'Changes and contact' },
          { t: 'p', x: 'We may update these terms and will change the date on this page when we do. Questions go to us on WhatsApp through the [contact page](/contact/).' },
        ],
      },
    ],
  },

  'privacy-policy': {
    meta: 'privacy',
    h1: 'Privacy policy',
    lead: 'This policy says what TrendyScreen TV receives when you use this website or message us on WhatsApp, and what we do with it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Privacy policy', href: '/privacy-policy/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we receive' },
          { t: 'p', x: 'When you message us on WhatsApp we see your number, your name as you set it in WhatsApp, and whatever you write. This website has no account system and no checkout form.' },
          { t: 'h2', x: 'What we use it for' },
          { t: 'p', x: 'We use it to answer you, send a trial or subscription login, and help with a fault. We do not sell it and we do not send marketing you did not ask for.' },
          { t: 'h2', x: 'Cookies and measurement' },
          { t: 'p', x: 'The site stores a small setting in your browser session to remember that you closed the WhatsApp tip. It does not set advertising cookies.' },
          { t: 'h2', x: 'How long we keep it' },
          { t: 'p', x: 'Conversations are kept while your subscription is active and for a reasonable time afterwards, so we can handle refunds and repeat faults.' },
          { t: 'h2', x: 'Your choices' },
          { t: 'p', x: 'You can ask us to delete your conversation or correct something by writing to us through the [contact page](/contact/). WhatsApp has its own privacy policy for what it handles.' },
        ],
      },
    ],
  },

  'refund-policy': {
    meta: 'refund',
    h1: 'Refund policy',
    lead: 'TrendyScreen TV offers a 5-day refund window for technical problems we cannot resolve. This page says how to claim it and what it does not cover.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Refund policy', href: '/refund-policy/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What is covered' },
          { t: 'p', x: 'If the service does not work on your device because of a fault on our side, and we cannot fix it after you have contacted support, you can ask for a refund within 5 days of the order.' },
          { t: 'h2', x: 'How to claim' },
          { t: 'ol', items: [
            'Message support on WhatsApp with the device, what you see and the time.',
            'Try the fixes we suggest. Most are on the [troubleshooting table](/support/).',
            'If the fault remains, say so inside the 5 days and we start the refund.',
          ] },
          { t: 'h2', x: 'What is not covered' },
          { t: 'ul', items: [
            'A change of mind or a device that cannot run any IPTV player. Check the [compatible devices](/devices/) before you order, or ask for a [free trial](/free-trial/).',
            'Problems caused by your own internet connection.',
            'Plans that were shared outside the household.',
          ] },
        ],
      },
    ],
  },

  dmca: {
    meta: 'dmca',
    h1: 'DMCA and copyright notices',
    lead: 'If you hold rights in a work and believe something linked from this website infringes them, this page explains how to send us a notice and what happens next.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'DMCA', href: '/dmca/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What a notice needs' },
          { t: 'ul', items: [
            'Your name and a way to reach you.',
            'A description of the work and where you say it is used.',
            'A statement that you are the rights holder or act for one, and that your notice is accurate.',
          ] },
          { t: 'h2', x: 'How to send it' },
          { t: 'p', x: 'Send the notice through the [contact page](/contact/) on WhatsApp. We read each one and reply to say what we found.' },
          { t: 'h2', x: 'What we do next' },
          { t: 'p', x: 'We review the notice, remove or disable access to what it identifies when it is valid, and tell you what we did. A counter-notice can be sent the same way.' },
        ],
      },
    ],
  },
};
