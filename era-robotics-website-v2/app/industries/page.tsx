import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import JsonLd from "@/components/JsonLd";
import { CityLinks } from "@/components/LandingBlocks";
import { industryPages } from "@/components/landing";
import { breadcrumbJsonLd, pageMetadata, siteUrl } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Commercial Robots by Industry in Australia & NZ",
  description:
    "Cleaning, delivery and industrial robots for hospitality, healthcare and aged care, retail, manufacturing, warehousing and public buildings across Australia and NZ.",
  path: "/industries",
});

const industryListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries served by ERA Robotics",
  itemListElement: industryPages.map((industry, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: industry.name,
    url: `${siteUrl}/industries/${industry.slug}`,
  })),
};

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries", path: "/industries" }])} />
      <JsonLd data={industryListJsonLd} />
      <PageHero
        label="Industries"
        muted="The right robot"
        title="for your operation."
        description="Every industry has different floors, workflows and people. Choose yours to see where robots help and which ones we recommend."
      />

      <section className="section bordered-top" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="image-grid">
            {industryPages.map((industry, index) => (
              <Link href={`/industries/${industry.slug}`} className="image-card" key={industry.slug}>
                <div className="image-card-media">
                  <Image
                    src={industry.image}
                    alt={`Robots for ${industry.short}`}
                    width={800}
                    height={600}
                    sizes="(max-width: 760px) 92vw, (max-width: 1080px) 46vw, 30vw"
                  />
                </div>
                <div className="image-card-copy">
                  <span className="index">/0.{index + 1}</span>
                  <h3>{industry.name}</h3>
                  <p>{industry.heroDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Find ERA near you" href="/locations" linkLabel="All locations" />
          <div className="link-lists">
            <CityLinks title="Australia & New Zealand" suffix="Robots in" />
          </div>
        </div>
      </section>
    </main>
  );
}
