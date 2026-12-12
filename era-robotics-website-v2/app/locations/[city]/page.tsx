import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import JsonLd from "@/components/JsonLd";
import { CityLinks, FaqSection, IndustryLinks, ProofList, RobotTiles } from "@/components/LandingBlocks";
import { cityPages, getCity, getIndustry } from "@/components/landing";
import {
  breadcrumbJsonLd,
  email,
  faqJsonLd,
  pageMetadata,
  phone,
  serviceJsonLd,
} from "@/components/seo";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cityPages.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  return pageMetadata({
    title: city.seoTitle,
    description: city.seoDescription,
    path: `/locations/${city.slug}`,
  });
}

export default async function CityPage({ params }: Props) {
  const city = getCity((await params).city);
  if (!city) notFound();

  const path = `/locations/${city.slug}`;
  const isAustralia = city.country === "AU";
  const countryName = isAustralia ? "Australia" : "New Zealand";
  const leadIndustry = getIndustry(city.sectors[0].industry)!;

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Locations", path: "/locations" },
          { name: city.name, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `Commercial cleaning and delivery robots in ${city.name}`,
          description: city.seoDescription,
          path,
          serviceTypes: ["Commercial cleaning robots", "Delivery robots", "Autonomous mobile robots"],
          areaServed: {
            "@type": "City",
            name: city.name,
            containedInPlace: isAustralia
              ? {
                  "@type": "State",
                  name: city.region,
                  containedInPlace: { "@type": "Country", name: countryName },
                }
              : { "@type": "Country", name: countryName },
          },
        })}
      />
      <JsonLd data={faqJsonLd(city.faqs)} />

      <PageHero
        label={`Locations · ${city.name}, ${isAustralia ? city.regionCode : countryName}`}
        muted="Commercial robots"
        title={`in ${city.name}.`}
        description={city.heroDescription}
      >
        <div className="actions reveal reveal-3">
          <Link href="/contact" className="btn">Book a site assessment</Link>
          {isAustralia ? (
            <a href={`tel:${phone.e164}`} className="arrow-link">
              Call {phone.display} <span aria-hidden="true">→</span>
            </a>
          ) : (
            <a href={`mailto:${email}`} className="arrow-link">
              {email} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </PageHero>

      <section className="section bordered-top">
        <div className="shell split">
          <div>
            <p className="label">{city.name} · {isAustralia ? city.region : countryName}</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>{city.localTitle}</h2>
            <div className="landing-media" style={{ marginTop: 40 }}>
              <Image
                src={leadIndustry.image}
                alt={`PUDU robot at work in ${leadIndustry.short.toLowerCase()}`}
                width={1200}
                height={900}
                sizes="(max-width: 760px) 92vw, 46vw"
                priority
              />
            </div>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            {city.local.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title={`Who uses robots in ${city.name}`} href="/industries" linkLabel="All industries" />
          <div className="columns">
            {city.sectors.map((sector, index) => {
              const industry = getIndustry(sector.industry)!;
              return (
                <article className="col" key={sector.industry}>
                  <span className="label">/0{index + 1}</span>
                  <h3>{industry.name}</h3>
                  <p>{sector.body}</p>
                  <Link href={`/industries/${industry.slug}`} className="arrow-link">
                    {industry.short} robots <span aria-hidden="true">→</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <RobotTiles title={`Popular robots in ${city.name}`} items={city.robots} />

      {city.proof && <ProofList items={[city.proof]} />}

      <section className="section bg-mist bordered-top">
        <div className="shell split">
          <div>
            <p className="label">Service area</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>
              Across {city.name} and surrounds.
            </h2>
          </div>
          <div>
            <p className="body" style={{ fontSize: 17 }}>{city.areasNote}</p>
            <div className="chips" style={{ marginTop: 24 }}>
              {city.areas.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
            <div className="contact-meta">
              {isAustralia && (
                <p>
                  <span>Phone</span>
                  <a href={`tel:${phone.e164}`}>{phone.display}</a>
                </p>
              )}
              <p>
                <span>Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={city.faqs} />

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Explore more" />
          <div className="link-lists">
            <IndustryLinks title={`Robots by industry`} />
            <CityLinks exclude={city.slug} title="Other locations" suffix="Robots in" />
          </div>
        </div>
      </section>
    </main>
  );
}
