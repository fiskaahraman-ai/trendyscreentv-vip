import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Parts';
import { Blocks } from '@/components/Content';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.keyword, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, title: p.title, description: p.description }, 'WebPage'),
    breadcrumb(crumbs),
    blogPosting(p, path),
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="ts-pagehead">
        <div className="ts-wrap ts-narrow">
          <nav className="ts-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><span aria-current="page">Tutorial</span></li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="ts-lead">{p.lead}</p>
          <p className="ts-post-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="ts-post-body ts-prose ts-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand
        title="Try it on your own evening"
        text="Request a trial login on WhatsApp and run these checks on your own TV, at the hour you really watch."
        waText="Hi TrendyScreen TV, I want to test it on a real match. Please send me a free trial login. I will watch on: "
        waLabel="Test it free first"
        href="/blog/"
        hrefLabel="more IPTV tutorials"
      />
    </>
  );
}
