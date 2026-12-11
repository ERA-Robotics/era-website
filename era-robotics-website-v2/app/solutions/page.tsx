import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Commercial Robotics & Integration Solutions | ERA Robotics",
  description:
    "Explore ERA Robotics solutions for autonomous cleaning, service and item delivery, industrial material movement, deployment integration and emerging Physical AI capabilities across Australia and New Zealand.",
};

const solutions = [
  {
    id: "commercial-robotics",
    number: "01",
    label: "CURRENT CAPABILITY",
    title: "Commercial Robotics",
    body:
      "Autonomous cleaning, service and item delivery, and industrial material-movement systems selected around the operating environment—not a one-size-fits-all catalogue.",
    items: [
      "Autonomous floor cleaning",
      "Food and item delivery",
      "Customer-facing service robotics",
      "Industrial material movement",
      "Robot selection and solution design",
    ],
    linkLabel: "Explore Robotics",
    href: "/products",
  },
  {
    id: "deployment-integration",
    number: "02",
    label: "CURRENT CAPABILITY",
    title: "Deployment & Integration",
    body:
      "ERA turns robotic hardware into an operational system through site assessment, workflow design, mapping, commissioning, training and ongoing local support.",
    items: [
      "Site and workflow assessment",
      "Mapping and route configuration",
      "Commissioning and acceptance testing",
      "Staff training and operational handover",
      "Lifecycle support and optimisation",
    ],
    linkLabel: "View Deployments",
    href: "/deployments",
  },
  {
    id: "physical-ai",
    number: "03",
    label: "DEVELOPING CAPABILITY",
    title: "Physical AI",
    body:
      "ERA is developing toward a future where robotic systems can interpret their surroundings, respond to changing conditions and operate as part of connected enterprise workflows.",
    items: [
      "Environment-aware robotic operation",
      "Context-driven task execution",
      "Connected operational workflows",
      "Human and robot collaboration",
      "Architecture designed for future intelligence",
    ],
    linkLabel: "Discuss the Direction",
    href: "/contact?solution=physical-ai",
  },
  {
    id: "edge-intelligence",
    number: "04",
    label: "DEVELOPING CAPABILITY",
    title: "Edge Intelligence",
    body:
      "Local computing can support faster robotic decision-making, lower dependence on cloud connectivity and more responsive operation where the use case requires it.",
    items: [
      "Local data processing",
      "Reduced cloud dependency",
      "Low-latency operational responses",
      "Site-level system connectivity",
      "Scalable edge architecture",
    ],
    linkLabel: "Discuss Edge Intelligence",
    href: "/contact?solution=edge-intelligence",
  },
  {
    id: "computer-vision",
    number: "05",
    label: "DEVELOPING CAPABILITY",
    title: "Computer Vision",
    body:
      "Computer vision can extend how robotic systems understand spaces, recognise operating conditions and generate useful information from the physical environment.",
    items: [
      "Environmental perception",
      "Object and condition recognition",
      "Operational event detection",
      "Visual workflow support",
      "Future analytics integration",
    ],
    linkLabel: "Discuss Computer Vision",
    href: "/contact?solution=computer-vision",
  },
];

const workflow = [
  {
    number: "01",
    title: "Understand",
    body:
      "Define the operating environment, workflow, constraints and business objective.",
  },
  {
    number: "02",
    title: "Assess",
    body:
      "Evaluate site conditions, traffic, surfaces, access, safety and integration requirements.",
  },
  {
    number: "03",
    title: "Design",
    body:
      "Select the robotic system and define routes, workflows, operating procedures and success criteria.",
  },
  {
    number: "04",
    title: "Deploy",
    body:
      "Configure, map, commission and validate the system within the live operating environment.",
  },
  {
    number: "05",
    title: "Enable",
    body:
      "Train the operating team and establish clear ownership, escalation and support processes.",
  },
  {
    number: "06",
    title: "Optimise",
    body:
      "Review performance, refine workflows and support the system throughout its operational lifecycle.",
  },
];

const approachItems = [
  {
    title: "Environment first",
    body:
      "The site, workflow and operating conditions determine the solution—not the robot catalogue.",
  },
  {
    title: "Operational fit",
    body:
      "Robotics must work safely alongside people, equipment, customers and existing processes.",
  },
  {
    title: "Structured deployment",
    body:
      "Mapping, commissioning, testing, training and handover are treated as part of the solution.",
  },
  {
    title: "Local support",
    body:
      "ERA supports customers across Australia and New Zealand through deployment and ongoing operation.",
  },
];

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        label="Solutions"
        muted="Robotics designed"
        title="around real operations."
        description="ERA Robotics delivers commercial robotics and deployment integration today, while developing the Physical AI, edge intelligence and computer vision capabilities that will shape connected robotic operations tomorrow."
      />

      <nav className="subnav" aria-label="Solutions page navigation">
        <div className="subnav-inner">
          {solutions.map((solution) => (
            <a href={`#${solution.id}`} key={solution.id}>
              {solution.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="section">
        <div className="shell">
          <SectionHead title="An integrated approach" />
          <div className="intro-block">
            <p className="statement">
              Technology matters.{" "}
              <span className="muted">Operational fit matters more.</span>
            </p>
            <p className="lead">
              ERA combines robotic systems, deployment expertise and local
              operational support to create solutions that can work reliably
              inside real commercial and industrial environments.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top" style={{ paddingTop: 0 }}>
        <div className="shell">
          {solutions.map((solution) => (
            <article id={solution.id} className="entry" key={solution.id}>
              <div className="entry-head">
                <span className="index">/0.{Number(solution.number)}</span>
                <span className="label">{solution.label}</span>
                <h2>{solution.title}</h2>
              </div>
              <div className="entry-body">
                <p>{solution.body}</p>
                <div className="entry-lists single">
                  <div>
                    <h3>What this includes</h3>
                    <ul>
                      {solution.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Link href={solution.href} className="arrow-link">
                  {solution.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Deployment workflow" />
          <div className="intro-block">
            <p className="statement">
              From opportunity to operational system.{" "}
              <span className="muted">
                A structured process covering assessment, design, deployment,
                adoption and ongoing optimisation.
              </span>
            </p>
          </div>
          <div className="columns cols-3n">
            {workflow.map((step) => (
              <article className="col" key={step.number}>
                <span className="label">/{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="The ERA approach" />
          <div className="intro-block">
            <p className="statement">
              A robot can automate a task.{" "}
              <span className="muted">An integrated system can improve an operation.</span>
            </p>
            <p className="lead">
              ERA focuses on the full operational pathway, from identifying the
              right use case to commissioning the system, supporting the team
              and preparing the deployment for future intelligence.
            </p>
          </div>
          <div className="columns cols-4">
            {approachItems.map((item, index) => (
              <article className="col" key={item.title}>
                <span className="label">/0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <Link href="/contact" className="btn">Discuss your operation</Link>
            <Link href="/deployments" className="arrow-link">
              Explore deployments <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
