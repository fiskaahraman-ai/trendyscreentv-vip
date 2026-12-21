import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Parts';
import { Table } from '@/components/Content';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing/' }];

const perMonthRows = [
  ['3 months', '$11.67', '$21.00', '$35.00'],
  ['6 months', '$8.17', '$14.70', '$24.50'],
  ['12 months', '$5.75', '$10.35', '$17.25'],
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }),
    breadcrumb(crumbs),
    service(),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV subscription cost, worked out for your match-night crowd"
        lead="The IPTV subscription cost at TrendyScreen TV starts at $35 for 3 months on one screen and falls to $5.75 a month on the 12-month plan. Every plan carries the same 40,000+ live channels and 200,000+ movies and series, so you pay for time and screens only. Prices are in US dollars."
      />
      <Section>
        <SectionHead title="Set the screens, then pick the length of your season" intro="The switch changes all three cards at once. Two screens cost twice the one-screen price minus 10%, and three screens cost three times the one-screen price." />
        <PricingCards idPrefix="plans" />
      </Section>
      <Section alt>
        <div className="ts-prose ts-narrow">
          <h2>IPTV subscription cost per month on every plan</h2>
          <p>The same prices divided by the months, so a 3-month plan on three screens and a 12-month plan on one screen can be compared at a glance.</p>
          <Table caption="Monthly equivalent in US dollars" head={['Plan', '1 screen', '2 screens', '3 screens']} rows={perMonthRows} />
          <h2>Choosing without overpaying</h2>
          <ul className="ts-list">
            <li>{rich('Test first. A [free IPTV trial](/free-trial/) on WhatsApp costs nothing, and the [ten-test trial checklist](/blog/iptv-free-trial-checklist/) tells you what to run at kick-off.')}</li>
            <li>{rich('Count screens that play together, not TVs in the house; the IPTV subscription cost follows the screen count. The [speed guide for 4K IPTV](/blog/internet-speed-for-4k-iptv/) shows what two or three busy screens ask of your line.')}</li>
            <li>{rich('Confirm the hardware before paying: the [IPTV compatible devices table](/devices/) names the login each one uses.')}</li>
            <li>{rich('Know what is in the price: [every IPTV feature on all plans](/features/) and the [IPTV channel categories on every plan](/channels/) are the same on all plans.')}</li>
          </ul>
          <h2>Refunds and payment</h2>
          <p>{rich('Every plan has a 5-day refund window for technical faults that stay unresolved; the [refund policy](/refund-policy/) says how to claim it. You order and pay through WhatsApp, where support explains the payment steps. Answers to the usual worries are in the [IPTV refund and price questions](/faq/).')}</p>
          <p>{rich('Selling to your own clients? See the [IPTV reseller credit packages](/reseller/). Back to the [best IPTV subscription](/) test on the home page.')}</p>
        </div>
      </Section>
      <CtaBand
        title="Test it first, order when the stream holds"
        text="Pick the IPTV subscription cost that fits your screens: the order button on each card opens WhatsApp with your plan already typed. A real person answers at any hour."
        waText="Hi TrendyScreen TV, I have a question about the plans: "
        waLabel="Ask before you order"
        href="/free-trial/"
        hrefLabel="test it first"
      />
    </>
  );
}
