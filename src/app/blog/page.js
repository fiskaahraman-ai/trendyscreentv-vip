import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Parts';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const cta = {
  'iptv-free-trial-checklist': 'Run the ten trial tests',
  'iptv-login-failed': 'Fix a failed login',
  'internet-speed-for-4k-iptv': 'Work out your Mbps needs',
};

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV tutorials for match night: test, fix and measure"
        lead="These IPTV tutorials cover three jobs we help with every week: testing a service before you pay, fixing a failed login, and knowing how much internet speed a 4K stream really uses. Each one has a table you can fill in with your own numbers."
      />
      <Section>
        <div className="ts-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="ts-card">
              <h2 className="ts-post-title">{p.h1}</h2>
              <p>{p.teaser}</p>
              <p className="ts-post-meta">
                <span>By the Support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="ts-card-link" href={`/blog/${p.slug}/`}>{cta[p.slug]}</Link>
            </article>
          ))}
        </div>
      </Section>
      <Section alt>
        <div className="ts-prose ts-narrow">
          <h2>How we write our IPTV tutorials</h2>
          <p>Every one of these IPTV tutorials starts from a question the support team gets on WhatsApp, is worked through on a real device, and ends in a table you can fill in. The first checks a service before you pay, the second fixes a login, and the third sizes your internet line.</p>
        </div>
      </Section>
      <CtaBand
        title="A question the tutorials skip?"
        text="Ask on WhatsApp, or open the setup hub for the steps on your device. We turn the questions we see most into the next of our IPTV tutorials."
        waText="Hi TrendyScreen TV, I have a question: "
        waLabel="Ask the support team"
        href="/setup/"
        hrefLabel="open the setup hub"
      />
    </>
  );
}
