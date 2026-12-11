import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Robotics Deployment Resources | ERA Robotics",
  description:
    "Explore practical insights on commercial robotics, site readiness, enterprise deployment, operational integration and the evolution toward Physical AI across Australia and New Zealand.",
};

const items = [
  {
    tag: "DEPLOYMENT GUIDE",
    title: "Preparing Facilities for Autonomous Robotics",
    body:
      "A practical overview of site readiness, floor conditions, access, traffic, infrastructure, safety and operational ownership before deployment.",
  },
  {
    tag: "ROBOT SELECTION",
    title: "Choosing the Right Robotic System",
    body:
      "Why workflow, environment, service requirements and lifecycle support matter more than hardware specifications alone.",
  },
  {
    tag: "PHYSICAL AI",
    title: "From Commercial Robotics to Physical AI",
    body:
      "How robotics may evolve through computer vision, edge intelligence, environmental context and more connected enterprise workflows.",
  },
  {
    tag: "OPERATIONAL ADOPTION",
    title: "Robotics Beyond the Pilot",
    body:
      "The deployment, training, ownership and support disciplines required to turn a successful demonstration into reliable daily operation.",
  },
  {
    tag: "WORKFLOW INTEGRATION",
    title: "Integrating Robotics into Real Operations",
    body:
      "How route design, operating procedures, staff responsibilities and existing workflows influence long-term deployment performance.",
  },
  {
    tag: "AUSTRALIA & NEW ZEALAND",
    title: "Building Local Robotics Capability",
    body:
      "The importance of regional assessment, commissioning, staff training, technical support and lifecycle services when scaling automation.",
  },
];

export default function ResourcesPage() {
  return (
    <main>
      <PageHero
        label="Resources"
        muted="Practical thinking"
        title="for real-world robotics."
        description="Insights on commercial robotics, site readiness, deployment, operational adoption and the evolution toward Physical AI."
      />

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Resource library" />
          <div className="intro-block">
            <p className="statement">
              From automation opportunity to operational deployment.{" "}
              <span className="muted">
                The practical questions that determine whether robotics can
                operate safely, reliably and productively.
              </span>
            </p>
          </div>

          <div className="tile-grid">
            {items.map((item, index) => (
              <article className="tile" key={item.title} style={{ minHeight: 320 }}>
                <div className="tile-top">
                  <span className="label">{item.tag}</span>
                  <span className="index">/0.{index + 1}</span>
                </div>
                <h3 style={{ marginTop: 72 }}>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
