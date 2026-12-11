import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";
import { industries } from "@/components/content";
import { deployments } from "@/components/caseStudies";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, showDrafts } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Robot Deployments & Case Studies in Australia",
  description:
    "See how ERA Robotics deploys cleaning, service and delivery robots in manufacturing, healthcare, education, hospitality, retail and public facilities across Australia.",
  path: "/deployments",
});


export default function DeploymentsPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Deployments", path: "/deployments" }])} />
      <PageHero
        label="Deployments"
        muted="Robotics at work"
        title="in real environments."
        description="Selected ERA deployments across manufacturing, education, hospitality, retail and public facilities. Customer names are shared privately where approved."
      />

      <section className="section bg-mist bordered-top" style={{ paddingTop: 0 }}>
        <div className="shell">
          {deployments.map((deployment) => (
            <article className="case" key={`${deployment.industry}-${deployment.robot}`}>
              <div className="case-media" style={{ background: "var(--paper)" }}>
                <span className="index">/{deployment.number}</span>
                <Image
                  src={deployment.image}
                  alt={`${deployment.robot} deployment in ${deployment.industry}`}
                  width={720}
                  height={720}
                />
                <div className="robot-tag">
                  Robot
                  <strong>{deployment.robot}</strong>
                </div>
              </div>
              <div className="case-body">
                <span className="label">{deployment.category}</span>
                <h2>{deployment.industry}</h2>
                <h3>{deployment.title}</h3>
                <div className="case-detail" style={{ marginTop: 28 }}>
                  <h4>Challenge</h4>
                  <p>{deployment.challenge}</p>
                </div>
                <div className="case-detail">
                  <h4>Solution</h4>
                  <p>{deployment.solution}</p>
                </div>
                <div className="case-detail">
                  <h4>Where it works</h4>
                  <div className="chips">
                    {deployment.applications.map((application) => (
                      <span key={application}>{application}</span>
                    ))}
                  </div>
                </div>
                {(deployment.caseStudy || showDrafts) && (
                  <Link href={`/deployments/${deployment.slug}`} className="arrow-link" style={{ marginTop: 28 }}>
                    Read the case study{!deployment.caseStudy && " (draft)"} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Industries we serve" />
          <div className="image-grid">
            {industries.map((industry, index) => (
              <div className="image-card" key={industry.title}>
                <div className="image-card-media">
                  <Image src={industry.image} alt={industry.title} width={800} height={600} />
                </div>
                <div className="image-card-copy">
                  <span className="index">/0.{index + 1}</span>
                  <h3>{industry.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
