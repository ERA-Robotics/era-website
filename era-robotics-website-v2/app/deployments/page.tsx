import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";
import { industryPages } from "@/components/landing";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Robot Deployments & Case Studies in Australia",
  description:
    "See how ERA Robotics deploys cleaning, service and delivery robots in manufacturing, healthcare, education, hospitality, retail and public facilities across Australia.",
  path: "/deployments",
});

const deployments = [
  {
    number: "01",
    industry: "Pharmaceutical Manufacturing",
    category: "Healthcare & Advanced Manufacturing",
    title: "Autonomous cleaning in a highly controlled production environment.",
    robot: "CC1",
    image: "/products/cc1.webp",
    description:
      "A commercial cleaning robot was deployed within a pharmaceutical manufacturing facility to support scheduled floor cleaning across operational areas, internal corridors and shared spaces.",
    challenge:
      "The site required consistent floor-cleaning performance while maintaining controlled workflows and reducing repetitive manual cleaning tasks.",
    solution:
      "CC1 provides autonomous sweeping, scrubbing, vacuuming and mopping in a single platform, helping the cleaning team maintain repeatable daily routines.",
    applications: [
      "Internal corridors",
      "Operational areas",
      "Shared facility spaces",
    ],
  },
  {
    number: "02",
    industry: "Food Manufacturing",
    category: "Large-scale Industrial Operations",
    title: "Large-area autonomous cleaning for an active production facility.",
    robot: "MT1",
    image: "/products/mt1.webp",
    description:
      "MT1 was introduced into a major food manufacturing environment to support the cleaning of large internal floor areas surrounding production and logistics operations.",
    challenge:
      "Extensive industrial floor areas require frequent cleaning without unnecessarily interrupting production workflows or redirecting skilled staff from higher-value work.",
    solution:
      "Designed for large commercial and industrial environments, MT1 combines high-capacity cleaning with autonomous navigation and repeatable route execution.",
    applications: [
      "Production halls",
      "Logistics zones",
      "Warehouse connections",
    ],
  },
  {
    number: "03",
    industry: "Public Museum",
    category: "Public Facilities & Culture",
    title: "Consistent cleaning across high-traffic public spaces.",
    robot: "CC1",
    image: "/products/cc1.webp",
    description:
      "CC1 supports routine cleaning within a major public museum, operating across open visitor areas where pedestrian movement and daily conditions continually change.",
    challenge:
      "Public venues must maintain presentation standards across large spaces while operating safely around visitors, staff and temporary obstacles.",
    solution:
      "Autonomous navigation and multi-function floor care allow CC1 to support scheduled cleaning with minimal disruption to normal public operations.",
    applications: [
      "Exhibition approaches",
      "Public corridors",
      "Common visitor areas",
    ],
  },
  {
    number: "04",
    industry: "University Campus",
    category: "Education",
    title: "Autonomous floor care for a dynamic campus environment.",
    robot: "CC1 Pro",
    image: "/products/cc1-pro.webp",
    description:
      "CC1 Pro supports cleaning operations at a major Australian university, where classrooms, corridors and common spaces experience changing traffic levels throughout the day.",
    challenge:
      "Campus environments require flexible cleaning across diverse floor areas while accommodating students, staff, furniture and changing daily schedules.",
    solution:
      "CC1 Pro provides intelligent autonomous cleaning with enhanced environmental awareness, helping cleaning teams manage repeatable tasks across complex facilities.",
    applications: [
      "Campus corridors",
      "Learning spaces",
      "Student common areas",
    ],
  },
  {
    number: "05",
    industry: "Premium Hotel",
    category: "Hospitality",
    title: "Autonomous vacuuming designed around the guest experience.",
    robot: "MT1 Vac",
    image: "/products/mt1-vac.webp",
    description:
      "MT1 Vac was deployed within a premium Melbourne hotel to support routine vacuuming across large carpeted areas and public-facing hospitality spaces.",
    challenge:
      "Hotels must maintain high presentation standards while minimising noise, disruption and operational impact on guests and front-of-house teams.",
    solution:
      "MT1 Vac combines autonomous navigation with large-area commercial vacuuming, enabling scheduled cleaning across suitable carpeted environments.",
    applications: [
      "Function areas",
      "Public corridors",
      "Large carpeted spaces",
    ],
  },
  {
    number: "06",
    industry: "Retail Marketing",
    category: "Customer Engagement",
    title: "Interactive robotics supporting in-store marketing activities.",
    robot: "BellaBot Pro",
    image: "/products/bellabot-pro.webp",
    description:
      "BellaBot Pro was used within a regional supermarket to support promotional activities, attract customer attention and create a more interactive in-store experience.",
    challenge:
      "Retail teams need engaging ways to promote products and campaigns without creating additional complexity for store employees.",
    solution:
      "BellaBot Pro combines autonomous movement, digital displays and interactive engagement capabilities to support mobile retail marketing activities.",
    applications: [
      "Product promotion",
      "Campaign activations",
      "Customer engagement",
    ],
  },
  {
    number: "07",
    industry: "Professional Cleaning",
    category: "Facility Management",
    title: "Practical cleaning technology for teams operating across Australia.",
    robot: "SH1",
    image: "/products/sh1.webp",
    description:
      "SH1 is used by facility management providers and professional cleaning companies across Australia to improve daily floor-cleaning productivity across a wide range of commercial environments.",
    challenge:
      "Cleaning contractors need equipment that is easy to deploy, practical for daily use and adaptable across sites with different layouts and operating requirements.",
    solution:
      "SH1 combines powered floor scrubbing with intelligent operational assistance, helping operators complete repetitive cleaning tasks more efficiently.",
    applications: [
      "Commercial facilities",
      "Contract cleaning sites",
      "Multi-site operations",
    ],
  },
];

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
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Industries we serve" href="/industries" linkLabel="All industries" />
          <div className="image-grid">
            {industryPages.map((industry, index) => (
              <Link href={`/industries/${industry.slug}`} className="image-card" key={industry.slug}>
                <div className="image-card-media">
                  <Image src={industry.image} alt={industry.name} width={800} height={600} />
                </div>
                <div className="image-card-copy">
                  <span className="index">/0.{index + 1}</span>
                  <h3>{industry.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
