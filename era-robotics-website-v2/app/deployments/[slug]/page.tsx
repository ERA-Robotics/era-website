import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Inline } from "@/components/RichText";
import { caseStudyQuestions, deployments } from "@/components/caseStudies";
import {
  breadcrumbJsonLd,
  organizationId,
  pageMetadata,
  showDrafts,
  siteUrl,
} from "@/components/seo";

type Params = { slug: string };

const caseStudies = deployments.filter((d) => d.caseStudy || showDrafts);

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  // Static export needs at least one path; "_" is never linked and 404s below when there are no case studies.
  return caseStudies.length ? caseStudies.map(({ slug }) => ({ slug })) : [{ slug: "_" }];
}

function find(slug: string) {
  return caseStudies.find((d) => d.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const deployment = find((await params).slug);
  if (!deployment) return {};
  const where = deployment.caseStudy?.location ? ` in ${deployment.caseStudy.location}` : "";
  return pageMetadata({
    title: deployment.caseStudy?.seoTitle ?? `${deployment.robot} Case Study: ${deployment.industry}${where}`,
    description: deployment.description.slice(0, 158),
    path: `/deployments/${deployment.slug}`,
    image: { url: deployment.image, width: 720, height: 720, alt: `${deployment.robot} robot` },
    noindex: !deployment.caseStudy,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const deployment = find((await params).slug);
  if (!deployment) notFound();
  const cs = deployment.caseStudy;
  const path = `/deployments/${deployment.slug}`;
  const others = caseStudies.filter((d) => d.slug !== deployment.slug).slice(0, 3);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Deployments", path: "/deployments" },
          { name: deployment.industry, path },
        ])}
      />
      {cs && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${deployment.industry}: ${deployment.title}`,
            description: deployment.description,
            image: `${siteUrl}${deployment.image}`,
            url: `${siteUrl}${path}`,
            mainEntityOfPage: `${siteUrl}${path}`,
            author: { "@id": organizationId },
            publisher: { "@id": organizationId },
            about: { "@type": "Product", name: `PUDU ${deployment.robot}`, brand: { "@type": "Brand", name: "PUDU" } },
            ...(cs.location ? { contentLocation: { "@type": "Place", name: cs.location } } : {}),
          }}
        />
      )}

      <PageHero
        label={`Case study · ${deployment.category}`}
        muted={cs?.client ?? deployment.industry}
        title={deployment.title}
        description={deployment.description}
      />

      {!cs && (
        <section style={{ paddingBottom: 48 }}>
          <div className="shell">
            <div className="draft-banner">
              <strong>Draft: only visible on preview builds, never on the live site.</strong>
              <p>
                This page uses the anonymous summary already on the Deployments page. To publish it
                as a full case study, we need:
              </p>
              <ul>
                {caseStudyQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="section bordered-top">
        <div className="shell article-layout">
          <aside className="article-aside">
            <div className="case-media case-photo">
              <Image src={deployment.scene} alt={`PUDU ${deployment.robot} (illustrative product photo)`} width={1200} height={900} sizes="(max-width: 1024px) 92vw, 30vw" priority />
              <span className="index">/{deployment.number}</span>
              <div className="robot-tag">
                Robot
                <strong>PUDU {deployment.robot}</strong>
              </div>
            </div>
            <p className="scene-note">Illustrative PUDU product photo, not the client&apos;s site.</p>
            <dl className="fact-list">
              <div>
                <dt>Robot</dt>
                <dd>
                  <Link href={`/products#${deployment.productId}`}>{deployment.robot}</Link>
                </dd>
              </div>
              <div>
                <dt>Industry</dt>
                <dd>{deployment.industry}</dd>
              </div>
              {cs?.location && (
                <div>
                  <dt>Location</dt>
                  <dd>{cs.location}</dd>
                </div>
              )}
              {cs?.since && (
                <div>
                  <dt>Deployed</dt>
                  <dd>{cs.since}</dd>
                </div>
              )}
              {cs?.robotsDeployed && (
                <div>
                  <dt>Fleet</dt>
                  <dd>{cs.robotsDeployed}</dd>
                </div>
              )}
            </dl>
          </aside>

          <div>
            {cs && cs.results.length > 0 && (
              <div className="stats" style={{ marginTop: 0, marginBottom: 48 }}>
                {cs.results.map((r) => (
                  <div className="stat" key={r.label}>
                    <strong>{r.value}</strong>
                    <p>{r.label}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="prose">
              <h2>The challenge</h2>
              <p>{deployment.challenge}</p>
              <h2>The solution</h2>
              <p>{deployment.solution}</p>
              {cs?.story.map((paragraph) => (
                <p key={paragraph}>
                  <Inline text={paragraph} />
                </p>
              ))}
              {cs?.quote && (
                <blockquote>
                  {cs.quote.text}
                  <cite>{cs.quote.by}</cite>
                </blockquote>
              )}
              <h2>Where it works</h2>
              <ul>
                {deployment.applications.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <Link href="/contact" className="btn btn-solid" style={{ marginTop: 40 }}>
              Talk to ERA about your site
            </Link>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section bg-mist bordered-top">
          <div className="shell">
            <div className="sw-head">
              <h2 className="sw-title">More deployments</h2>
              <Link href="/deployments" className="arrow-link">
                All deployments <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="image-grid">
              {others.map((d) => (
                <Link className="image-card" href={`/deployments/${d.slug}`} key={d.slug}>
                  <div className="image-card-media">
                    <Image src={d.scene} alt={`PUDU ${d.robot} (illustrative)`} width={800} height={600} sizes="(max-width: 760px) 92vw, 30vw" />
                  </div>
                  <div className="image-card-copy">
                    <span className="index">/{d.number}</span>
                    <h3>{d.industry}</h3>
                    <p>{d.robot}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
