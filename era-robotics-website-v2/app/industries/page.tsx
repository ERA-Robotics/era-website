import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Robotics Solutions by Industry | ERA Robotics",
  description:
    "Explore autonomous cleaning, service and item delivery, and industrial material-movement robotics for retail, education, healthcare, aged care, hospitality, manufacturing, warehousing, commercial property, public facilities and transport environments.",
};

const industries = [
  {
    id: "retail",
    number: "01",
    title: "Retail & Supermarkets",
    body:
      "Autonomous cleaning and service robotics for supermarkets, shopping centres and large-format retail environments.",
    priorities: [
      "High daily foot traffic",
      "Consistent floor presentation",
      "Safe operation around customers",
      "Multi-site service standards",
    ],
    capabilities: [
      "Autonomous floor cleaning",
      "Customer-facing service robotics",
      "Site mapping and route design",
      "Deployment, training and support",
    ],
  },
  {
    id: "education",
    number: "02",
    title: "Education",
    body:
      "Autonomous cleaning and internal delivery robotics for universities, secondary schools and large education campuses.",
    priorities: [
      "Large and distributed facilities",
      "Changing daily schedules",
      "High-use common areas",
      "Reliable cleaning and delivery coverage",
    ],
    capabilities: [
      "Autonomous corridor and hall cleaning",
      "Internal item delivery",
      "Site-specific route planning",
      "Staff training and lifecycle support",
    ],
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare & Aged Care",
    body:
      "Autonomous cleaning robotics for private hospitals and aged care facilities where safety, consistency and low-disruption operation are essential.",
    priorities: [
      "Safety-conscious operation around patients, residents and staff",
      "Consistent floor-cleaning standards",
      "Reliable coverage across corridors and shared areas",
      "Low-disruption operation in occupied environments",
    ],
    capabilities: [
      "Autonomous corridor and public-area cleaning",
      "Scrubbing and floor-care workflows",
      "Site-specific mapping and route configuration",
      "Deployment, staff training and lifecycle support",
    ],
  },
  {
    id: "warehousing",
    number: "04",
    title: "Warehousing & Storage",
    body:
      "Autonomous cleaning and material-movement systems for warehouses, storage facilities and operational sites with large floor areas.",
    priorities: [
      "Large operational footprints",
      "Dust and debris management",
      "Vehicle and pedestrian traffic",
      "Repeatable internal movement",
    ],
    capabilities: [
      "Autonomous sweeping and scrubbing",
      "Industrial material movement",
      "Route planning around site traffic",
      "Deployment and performance optimisation",
    ],
  },
  {
    id: "manufacturing",
    number: "05",
    title: "Manufacturing",
    body:
      "Cleaning and material-movement robotics for factories and industrial facilities where safety, continuity and repeatability are critical.",
    priorities: [
      "Production continuity",
      "Safe movement around workers",
      "Industrial floor conditions",
      "Consistent internal movement",
    ],
    capabilities: [
      "Autonomous industrial floor cleaning",
      "Material delivery between work areas",
      "Route design around equipment",
      "Commissioning and ongoing support",
    ],
  },
  {
    id: "hospitality",
    number: "06",
    title: "Hotels & Hospitality",
    body:
      "Cleaning, food delivery and service robotics that support hotel operations, guest experience and back-of-house productivity.",
    priorities: [
      "Guest experience",
      "Quiet and unobtrusive operation",
      "Reliable food and item delivery",
      "High presentation standards",
    ],
    capabilities: [
      "Autonomous public-area cleaning",
      "Food and room-service delivery",
      "Guest-facing service robotics",
      "Deployment and staff training",
    ],
  },
  {
    id: "commercial-property",
    number: "07",
    title: "Commercial Property",
    body:
      "Autonomous cleaning and internal service robotics for office buildings, corporate campuses and managed commercial properties.",
    priorities: [
      "Consistent service quality",
      "Large shared floor areas",
      "After-hours operation",
      "Internal item movement",
    ],
    capabilities: [
      "Autonomous office floor cleaning",
      "Internal delivery robotics",
      "Multi-floor deployment planning",
      "Maintenance and local support",
    ],
  },
  {
    id: "public-facilities",
    number: "08",
    title: "Public Facilities",
    body:
      "Cleaning and service robotics for museums, civic venues and public buildings with demanding visitor and presentation requirements.",
    priorities: [
      "Public safety",
      "High visitor traffic",
      "Sensitive operating environments",
      "Consistent presentation",
    ],
    capabilities: [
      "Autonomous public-area cleaning",
      "Visitor-facing service robotics",
      "Low-disruption route configuration",
      "Local technical support",
    ],
  },
  {
    id: "transport",
    number: "09",
    title: "Transport Facilities",
    body:
      "Autonomous cleaning and internal delivery systems for stations and transport environments with long operating hours and heavy public traffic.",
    priorities: [
      "Extended operating hours",
      "Heavy pedestrian traffic",
      "Public safety",
      "Reliable cleaning and internal movement",
    ],
    capabilities: [
      "Autonomous concourse cleaning",
      "Internal item delivery",
      "Route configuration around passenger traffic",
      "Deployment and operational support",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        label="Industries"
        muted="Automation shaped"
        title="around the environment."
        description="ERA Robotics deploys autonomous cleaning, service and item delivery, and industrial material-movement systems across complex operating environments."
      />

      <nav className="subnav" aria-label="Industries page navigation">
        <div className="subnav-inner">
          {industries.map((industry) => (
            <a href={`#${industry.id}`} key={industry.id}>
              {industry.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="section">
        <div className="shell">
          <SectionHead title="Robotics for real operations" />
          <div className="intro-block">
            <p className="statement">
              Different environments require different robotic systems.{" "}
              <span className="muted">
                ERA evaluates site conditions, traffic, workflows, safety
                requirements and operational objectives before selecting and
                deploying the right solution.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top" style={{ paddingTop: 0 }}>
        <div className="shell">
          {industries.map((industry) => (
            <article id={industry.id} className="entry" key={industry.id}>
              <div className="entry-head">
                <span className="index">/{industry.number}</span>
                <span className="label">Industry</span>
                <h2>{industry.title}</h2>
              </div>
              <div className="entry-body">
                <p>{industry.body}</p>
                <div className="entry-lists">
                  <div>
                    <h3>Operational priorities</h3>
                    <ul>
                      {industry.priorities.map((priority) => (
                        <li key={priority}>{priority}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>ERA capabilities</h3>
                    <ul>
                      {industry.capabilities.map((capability) => (
                        <li key={capability}>{capability}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Link href={`/contact?industry=${industry.id}`} className="arrow-link">
                  Discuss {industry.title} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Not sure where to start?" />
          <div className="intro-block">
            <p className="statement">
              Start with the workflow, not the machine.{" "}
              <span className="muted">
                ERA can assess your site, identify suitable automation
                opportunities and define a practical deployment pathway.
              </span>
            </p>
          </div>
          <div className="actions">
            <Link href="/contact" className="btn">Talk to ERA</Link>
            <Link href="/solutions" className="arrow-link">
              Explore solutions <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
