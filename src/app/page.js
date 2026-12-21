import Link from '@/components/Link';
import HeroPicture from '@/components/HeroPicture';
import HeroLayer from '@/components/HeroLayer';
import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand, Reel } from '@/components/Parts';
import { Cards, Faq, Steps, Table } from '@/components/Content';
import { IconChat, IconCheck } from '@/components/Icons';
import { imageAlt } from '@/data/images';
import { guides } from '@/data/guides';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'What does TrendyScreen TV cost, and what is the lowest monthly price?', a: 'Three months cost $35, six months $49 and twelve months $69 on one screen, so a year works out to $5.75 monthly. The [pricing page](/pricing/) shows two and three screens.' },
  { q: 'Can I test it before I pay?', a: 'Yes. Message us on WhatsApp with your device and country and we send a trial login. The [free trial checklist](/blog/iptv-free-trial-checklist/) lists ten tests to run in it.' },
  { q: 'Is it TrendyScreen TV, TrendyScreen IPTV or Trendy Screen TV?', a: 'We write TrendyScreen TV. People also type TrendyScreen IPTV, Trendy Screen TV and TrendyScreenTV, and every spelling leads to trendyscreentv.vip.' },
  { q: 'How many screens can play at the same time?', a: 'One, two or three, depending on the plan. Count the screens that play together on your busiest evening, then check the [speed that 4K IPTV needs](/blog/internet-speed-for-4k-iptv/).' },
  { q: 'What if it stops working on my device?', a: 'Write to support on WhatsApp, day or night. The [fix table](/support/) covers the usual symptoms, and a 5-day refund window protects you from faults we cannot solve.' },
];

const steps = [
  { title: 'Ask for a trial', body: 'Message us your device and country on WhatsApp. We reply with a login in the format that device needs.' },
  { title: 'Install a player', body: 'Use the store on your TV or phone. The [steps for each device](/setup/) name the menus you will tap.' },
  { title: 'Run the checks', body: 'Open your favourite groups, watch one channel in the evening and scroll the TV guide.' },
  { title: 'Choose a plan', body: 'If it passes, pick 3, 6 or 12 months and the number of screens, and order on WhatsApp.' },
];

const postCards = {
  'iptv-free-trial-checklist': { title: 'Ten tests for a trial hour', link: 'Run the free trial checklist' },
  'iptv-login-failed': { title: 'Login failed, field by field', link: 'Fix an IPTV login error' },
  'internet-speed-for-4k-iptv': { title: 'How many Mbps per screen', link: 'Calculate your 4K speed' },
};

const households = [
  ['One person, one TV', '1 screen', '$69', '$5.75'],
  ['A couple: living room and bedroom', '2 screens', '$124.20', '$10.35'],
  ['A family: two TVs and a phone', '3 screens', '$207', '$17.25'],
];

export default function Home() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description }),
    service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="ts-hero">
        <HeroLayer>
          <HeroPicture alt={imageAlt['match-night']} />
        </HeroLayer>
        <div className="ts-wrap ts-hero-inner">
          <div className="ts-hero-copy">
            <h1>TrendyScreen TV: the best IPTV subscription for match night</h1>
            <p className="ts-hero-lead">
              Run the trial on a real match, not on a quiet Tuesday. TrendyScreen TV sends a trial login on WhatsApp, because the best IPTV subscription
              is the one that holds at kick-off. Then 40,000+ live channels and 200,000+ films and series in 4K, from $35 for three
              months or $5.75 a month on the 12-month plan. Start with the <Link href="/channels/">channel categories</Link>.
            </p>
            <div className="ts-hero-actions">
              <a className="ts-btn" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">
                <IconChat width={20} height={20} /> Test it free first
              </a>
              <Link className="ts-btn ts-btn--light" href="/pricing/">See the plans from $35</Link>
            </div>
            <ul className="ts-facts">
              <li>4K and Full HD</li>
              <li>1, 2 or 3 screens</li>
              <li>WhatsApp help day and night</li>
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead
          title="TrendyScreen IPTV plans: pick your screens, keep the whole lineup"
          intro="Every plan has the same channels, films and features. You choose the length and how many screens play together. Prices are in US dollars."
        />
        <PricingCards idPrefix="home-plans" />
        <p className="ts-plan-foot">
          {rich('A 5-day refund window covers technical faults that stay unresolved. [What every plan includes](/features/) lists the rest, and the [full IPTV subscription cost](/pricing/) shows each price per month.')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="Six channel groups behind the 40,000+ count"
          intro="You will browse a few hundred channels, not forty thousand. The groups below are where you start."
        />
        <Cards
          cols={3}
          items={[
            { icon: 'ball', title: 'Sports', body: 'Game-day coverage from North America and Europe, in Full HD and, where available, 4K.' },
            { icon: 'film', title: 'Movies', body: 'Film channels all day, plus an on-demand library of 200,000+ titles with series.' },
            { icon: 'tv', title: 'Series', body: 'Drama, comedy and reality channels, and shows you can start from episode one.' },
            { icon: 'kids', title: 'Kids', body: 'One group of its own, so a child stays in a single list.' },
            { icon: 'news', title: 'News', body: 'Local and world news for the morning and the evening.' },
            { icon: 'globe', title: 'International', body: 'Channels in many languages for homes that follow more than one country.' },
          ]}
        />
        <p className="ts-after-cards">
          {rich('Each group is described in the [IPTV channel categories](/channels/) page, with a test list for your first evening.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="The match on the big screen, movie night on your phone"
          intro="Film on the living-room TV, the match on a tablet at the stove, a series on your phone during the commute. The same login runs on each device until you reach the screens your plan allows."
        />
        <Reel />
      </Section>

      <Section alt>
        <SectionHead title="Test it before kick-off, then pick a plan" intro="Four steps from the first message to your first channel, in about a quarter of an hour." />
        <Steps items={steps} />
        <p className="ts-after-cards">
          {rich('Not sure your TV will run it? The [IPTV compatible devices table](/devices/) answers that, and you can [ask for a trial on WhatsApp](wa:trial) in the same minute. Then run the [ten-test trial checklist](/blog/iptv-free-trial-checklist/) on a live match.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="Which plan makes the best IPTV subscription for your crowd?"
          intro="Count only the screens that play at the same moment. Here are three common households with their 12-month price."
        />
        <Table
          caption="Household, screens and the 12-month price"
          head={['Household', 'Screens', '12 months', 'Per month']}
          rows={households}
        />
        <p>{rich('Choosing the best IPTV subscription is mostly counting screens. A fuller breakdown of speed per screen is in the [internet speed guide](/blog/internet-speed-for-4k-iptv/).')}</p>
      </Section>

      <Section alt>
        <SectionHead title="Pick your device for the steps" intro="Ten guides with the real menu names, each ending in a table of fixes." />
        <div className="ts-devrow">
          {guides.map((x) => (
            <Link key={x.key} className="ts-dev" href={`/setup/iptv-${x.key}/`}>
              <strong>IPTV on {x.device}</strong>
              <span>{x.login}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="ts-split">
          <div>
            <h2>Why people test TrendyScreen TV first</h2>
            <ul className="ts-checks">
              {[
                'A trial login on request, so the proof comes before the payment.',
                'Prices per screen: a household of one pays for one.',
                'Xtream Codes and M3U logins, so almost any player works.',
                'A person answers on WhatsApp at any hour.',
                'A 5-day refund window for technical faults we cannot fix.',
              ].map((t) => (
                <li key={t}><IconCheck width={20} height={20} />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Quick answers</h2>
            <Faq items={faq} />
            <p className="ts-after-cards">{rich('The [common IPTV questions](/faq/) page has the rest.')}</p>
          </div>
        </div>
      </Section>

      <Section alt>
        <SectionHead title="Three tutorials from the support team" intro="Practical, each with a table you can fill in." />
        <div className="ts-cards ts-cards--3">
          <div className="ts-cards-grid">
            {posts.map((p) => (
              <article key={p.slug} className="ts-card">
                <h3>{postCards[p.slug].title}</h3>
                <p>{p.teaser}</p>
                <Link className="ts-card-link" href={`/blog/${p.slug}/`}>{postCards[p.slug].link}</Link>
              </article>
            ))}
          </div>
        </div>
        <p className="ts-after-cards">{rich('More in the [IPTV tutorials and test guides](/blog/).')}</p>
      </Section>

      <CtaBand
        title="See it on your own screen"
        text="Ask for a trial login on WhatsApp: the best IPTV subscription is the one that still plays at the final whistle. Curious who runs it? Read [about TrendyScreen TV](/about/) or how to [resell IPTV with credit packages](/reseller/). Something broken? See [IPTV problems and fixes table](/support/)."
        waText={wa.trial}
        waLabel="Test it free first"
      />
    </>
  );
}
