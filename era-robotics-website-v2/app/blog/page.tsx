import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { formatDate, readingMinutes, visiblePosts } from "@/components/blog";
import { breadcrumbJsonLd, organizationId, pageMetadata, showDrafts, siteUrl } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Robotics Insights: Cleaning & Delivery Robot Guides",
  description:
    "Practical guides on commercial cleaning robots, delivery robots and automation for Australian and New Zealand businesses, from the ERA Robotics team.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = visiblePosts(showDrafts);
  const [featured, ...rest] = posts;

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Insights", path: "/blog" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${siteUrl}/blog#blog`,
          name: "ERA Robotics Insights",
          url: `${siteUrl}/blog`,
          inLanguage: "en-AU",
          publisher: { "@id": organizationId },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${siteUrl}/blog/${post.slug}`,
            datePublished: post.published,
          })),
        }}
      />
      <PageHero
        label="Insights"
        muted="Guides for"
        title="putting robots to work."
        description="Practical advice on choosing, deploying and measuring commercial cleaning and delivery robots across Australia and New Zealand."
      />

      {featured && (
        <section className="section bordered-top" style={{ paddingTop: 0 }}>
          <div className="shell">
            <Link href={`/blog/${featured.slug}`} className="post-featured">
              <div className="post-featured-media">
                <Image src={featured.image} alt={featured.imageAlt} width={900} height={675} priority />
              </div>
              <div className="post-featured-copy">
                <p className="label">
                  {featured.category}
                  {featured.draft && " · Draft"}
                </p>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="post-meta">
                  {formatDate(featured.published)} · {readingMinutes(featured)} min read
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="section bg-mist bordered-top">
          <div className="shell">
            <div className="image-grid">
              {rest.map((post) => (
                <Link href={`/blog/${post.slug}`} className="image-card post-card" key={post.slug}>
                  <div className="image-card-media">
                    <Image src={post.image} alt={post.imageAlt} width={800} height={600} />
                  </div>
                  <p className="label" style={{ marginTop: 18 }}>
                    {post.category}
                    {post.draft && " · Draft"}
                  </p>
                  <h3>{post.title}</h3>
                  <span className="post-meta">
                    {formatDate(post.published)} · {readingMinutes(post)} min read
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
