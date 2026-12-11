import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import JsonLd from "@/components/JsonLd";
import { IndustryLinks } from "@/components/LandingBlocks";
import { cityPages } from "@/components/landing";
import { breadcrumbJsonLd, pageMetadata, siteUrl } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Robot Cleaners & Delivery Robots Near You",
  description:
    "ERA Robotics deploys and supports cleaning, delivery and warehouse robots in Sydney, Melbourne, Brisbane, Adelaide, Perth and Auckland.",
  path: "/locations",
});

const cityListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ERA Robotics locations",
  itemListElement: cityPages.map((city, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `Robots in ${city.name}`,
    url: `${siteUrl}/locations/${city.slug}`,
  })),
};

export default function LocationsPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Locations", path: "/locations" }])} />
      <JsonLd data={cityListJsonLd} />
      <PageHero
        label="Locations"
        muted="Robots deployed"
        title="across Australia and New Zealand."
        description="ERA assesses your site, sets up the robot, trains your team and supports it after go-live. Choose your city."
      />

      <section className="section bordered-top" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="rows">
            {cityPages.map((city, index) => (
              <Link href={`/locations/${city.slug}`} className="row row-compact" key={city.slug}>
                <div className="row-copy">
                  <span className="label">{city.region}{city.country === "NZ" ? ", New Zealand" : ""}</span>
                  <span className="index">/0.{index + 1}</span>
                </div>
                <h3 className="row-title">{city.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Robots by industry" href="/industries" linkLabel="All industries" />
          <div className="link-lists">
            <IndustryLinks title="Choose your industry" />
          </div>
        </div>
      </section>
    </main>
  );
}
