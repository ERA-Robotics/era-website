import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import RichText, { Inline, slugify } from "@/components/RichText";
import { formatDate, readingMinutes, visiblePosts } from "@/components/blog";
import { breadcrumbJsonLd, organizationId, pageMetadata, showDrafts, siteUrl } from "@/components/seo";

type Params = { slug: string };

const posts = visiblePosts(showDrafts);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return posts.map(({ slug }) => ({ slug }));
}

function find(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: { url: post.image, width: 1200, height: 900, alt: post.imageAlt },
    article: { publishedTime: post.published, modifiedTime: post.updated, tags: post.tags },
    noindex: post.draft,
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const post = find((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const headings = post.body.filter((block) => block.type === "h2");
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${siteUrl}${post.image}`,
          url: `${siteUrl}${path}`,
          mainEntityOfPage: `${siteUrl}${path}`,
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          inLanguage: "en-AU",
          keywords: post.tags.join(", "),
          author: { "@id": organizationId, "@type": "Organization", name: "ERA Robotics" },
          publisher: { "@id": organizationId },
          isPartOf: { "@id": `${siteUrl}/blog#blog` },
        }}
      />

      <section className="page-hero">
        <div className="shell article-head">
          <p className="label reveal">
            <Link href="/blog">Insights</Link> · {post.category}
            {post.draft && " · Draft"}
          </p>
          <h1 className="heading-lg reveal reveal-2">{post.title}</h1>
          <p className="lead reveal reveal-3">{post.description}</p>
          <p className="post-meta">
            ERA Robotics team · <time dateTime={post.published}>{formatDate(post.published)}</time> ·{" "}
            {readingMinutes(post)} min read
          </p>
        </div>
      </section>

      <section className="bordered-top">
        <div className="shell">
          <div className="article-cover">
            <Image src={post.image} alt={post.imageAlt} width={1200} height={675} priority />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="shell article-layout">
          <aside className="article-aside">
            {headings.length > 2 && (
              <nav className="article-toc" aria-label="On this page">
                <p className="label">On this page</p>
                {headings.map((h) =>
                  "text" in h ? (
                    <a key={h.text} href={`#${slugify(h.text)}`}>
                      <Inline text={h.text} />
                    </a>
                  ) : null,
                )}
              </nav>
            )}
          </aside>
          <article>
            <RichText blocks={post.body} />
            <div className="actions" style={{ marginTop: 40 }}>
              <Link href="/contact" className="btn btn-solid">
                Book a site assessment
              </Link>
              <Link href="/products" className="btn">
                See the robots
              </Link>
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-mist bordered-top">
          <div className="shell">
            <div className="sw-head">
              <h2 className="sw-title">Keep reading</h2>
              <Link href="/blog" className="arrow-link">
                All insights <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="image-grid">
              {related.map((p) => (
                <Link href={`/blog/${p.slug}`} className="image-card post-card" key={p.slug}>
                  <div className="image-card-media">
                    <Image src={p.image} alt={p.imageAlt} width={800} height={600} />
                  </div>
                  <p className="label" style={{ marginTop: 18 }}>
                    {p.category}
                  </p>
                  <h3>{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
