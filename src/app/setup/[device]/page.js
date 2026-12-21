import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Parts';
import { Steps, Table } from '@/components/Content';
import JsonLd from '@/components/JsonLd';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { site, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-${g.key}` }));

const keyOf = (device) => device.replace(/^iptv-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/setup/iptv-${g.key}/`, ...guideMeta[g.key] });
}

const dateLabel = new Date(site.updated + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/setup/iptv-${g.key}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, ...guideMeta[g.key] }),
    breadcrumb(crumbs),
    howTo({
      name: g.h1,
      description: plain(g.lead),
      steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })),
    }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: site.updated, label: dateLabel }} />
      <Section narrow>
        <h2>{g.kwH2}</h2>
        <p>{g.kwP}</p>
        <h2>What to have ready</h2>
        <ul className="ts-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Section>
      <Section alt narrow>
        <h2>Steps with the menu names</h2>
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>When a step fails</h2>
        <p>{rich('Find the step where you are stuck. Each row gives the symptom and the fix that works most often. A message that says the login was rejected is covered by the [IPTV login failed check](/blog/iptv-login-failed/).')}</p>
        <Table head={['Step', 'What you see', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>What to read next</h2>
        <p>{rich(g.related)}</p>
      </Section>
      <CtaBand
        title={`Still stuck on ${g.device}?`}
        text={g.cta}
        waText={`Hi TrendyScreen TV, I need help setting up on ${g.device}. I am stuck at: `}
        waLabel="Ask for help"
      />
    </>
  );
}
