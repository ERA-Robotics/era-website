import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import JsonLd from "@/components/JsonLd";
import { CityLinks, FaqSection, IndustryLinks, ProofList, RobotTiles } from "@/components/LandingBlocks";
import { getIndustry, industryPages } from "@/components/landing";
import {
  breadcrumbJsonLd,
  countriesServed,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
} from "@/components/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industryPages.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  return pageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Industries", path: "/industries" },
          { name: industry.name, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `Robotics for ${industry.name}`,
          description: industry.seoDescription,
          path,
          serviceTypes: industry.serviceTypes,
          areaServed: countriesServed,
          audience: industry.name,
        })}
      />
      <JsonLd data={faqJsonLd(industry.faqs)} />

      <PageHero
        label={`Industries · ${industry.name}`}
        muted={industry.heroMuted}
        title={industry.heroTitle}
        description={industry.heroDescription}
      >
        <div className="actions reveal reveal-3">
          <Link href="/contact" className="btn">Book a site assessment</Link>
          <a href="#robots" className="arrow-link">
            Recommended robots <span aria-hidden="true">→</span>
          </a>
        </div>
      </PageHero>

      <section className="section bordered-top">
        <div className="shell split">
          <div>
            <h2 className="heading-lg">{industry.introTitle}</h2>
            <div className="landing-media" style={{ marginTop: 40 }}>
              <Image
                src={industry.image}
                alt={`PUDU robot at work in ${industry.short.toLowerCase()}`}
                width={1200}
                height={900}
                sizes="(max-width: 760px) 92vw, 46vw"
                priority
              />
            </div>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            {industry.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Where robots help" />
          <div className="columns cols-4">
            {industry.useCases.map((useCase, index) => (
              <article className="col" key={useCase.title}>
                <span className="label">/0{index + 1}</span>
                <h3>{useCase.title}</h3>
                <p>{useCase.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div id="robots" style={{ scrollMarginTop: 90 }}>
        <RobotTiles title={`Recommended robots for ${industry.short.toLowerCase()}`} items={industry.recommended} />
      </div>

      <ProofList items={industry.proof} />

      <FaqSection faqs={industry.faqs} mist />

      <section className="section bordered-top">
        <div className="shell">
          <SectionHead title="Explore more" />
          <div className="link-lists">
            <CityLinks title={`${industry.short} robots near you`} />
            <IndustryLinks exclude={industry.slug} title="Other industries" />
          </div>
        </div>
      </section>
    </main>
  );
}
