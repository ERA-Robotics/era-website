import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About ERA Robotics | Commercial Robotics & Physical AI",
  description:
    "ERA Robotics is an Australia-based robotics integrator delivering commercial robotics, deployment and lifecycle support across Australia and New Zealand.",
};

const capabilities = [
  {
    title: "Commercial Robotics",
    body:
      "Robotic systems for autonomous cleaning, service and item delivery, and industrial material movement.",
  },
  {
    title: "Deployment & Integration",
    body:
      "Site assessment, workflow design, configuration, commissioning, staff training and operational integration.",
  },
  {
    title: "Lifecycle Support",
    body:
      "Local technical support, performance review and ongoing assistance throughout the deployment lifecycle.",
  },
];

const principles = [
  {
    number: "01",
    title: "Start with the operation",
    body:
      "We begin with the workflow, environment, people, constraints and desired operational outcome.",
  },
  {
    number: "02",
    title: "Select technology with purpose",
    body:
      "Robotic systems are chosen around the use case rather than forcing the operation around the machine.",
  },
  {
    number: "03",
    title: "Deploy for daily use",
    body:
      "Configuration, training and support are designed to move the system beyond demonstration and into reliable operation.",
  },
  {
    number: "04",
    title: "Build toward connected intelligence",
    body:
      "We are developing toward more connected robotics through Edge Intelligence, Computer Vision and Physical AI.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="About ERA"
        muted="Building practical robotics"
        title="for real operations."
        description="ERA Robotics is an Australia-based robotics integrator delivering commercial robotic systems, deployment and lifecycle support across Australia and New Zealand."
      />

      <section className="section bordered-top">
        <div className="shell split">
          <div>
            <p className="label">Who we are</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>
              Commercial robotics today. Physical AI as the next direction.
            </h2>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            <p>
              ERA Robotics helps organisations adopt automation inside real
              commercial, industrial and public operating environments.
            </p>
            <p>
              Our current work focuses on commercial robotics and deployment
              integration. We assess sites, design operating workflows,
              configure and commission systems, train teams and support
              deployments throughout their lifecycle.
            </p>
            <p>
              Alongside this operational capability, ERA is developing toward
              the next generation of connected robotic systems through Physical
              AI, Edge Intelligence and Computer Vision.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="What we do" />
          <div className="intro-block">
            <p className="statement">
              Local deployment capability from evaluation to ongoing operation.
            </p>
            <p className="lead">
              ERA works across the full deployment lifecycle, helping
              organisations turn robotic technology into practical, repeatable
              operational capability.
            </p>
          </div>
          <div className="columns">
            {capabilities.map((capability, index) => (
              <article className="col" key={capability.title}>
                <span className="label">/0{index + 1}</span>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Our approach" />
          <div className="intro-block">
            <p className="statement">
              Technology must fit the operation.{" "}
              <span className="muted">
                Robotics succeeds when it is designed around the site, workflow
                and people, not treated as a standalone piece of hardware.
              </span>
            </p>
            <p className="lead">
              ERA combines technology selection, workflow design, commissioning,
              training and lifecycle support so that automation becomes part of
              normal daily operation.
            </p>
          </div>
          <div className="columns cols-4">
            {principles.map((principle) => (
              <article className="col" key={principle.number}>
                <span className="label">/{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell split">
          <div>
            <p className="label">Australia &amp; New Zealand</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>
              Regional understanding backed by local deployment support.
            </h2>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            <p>
              ERA supports organisations across Australia and New Zealand with
              site assessment, deployment planning, commissioning, staff
              training and lifecycle services.
            </p>
            <p>
              Local capability matters because every site operates differently.
              Successful deployment requires practical knowledge of the
              environment, direct engagement with staff and continued support
              after the robot goes live.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div>
            <p className="label">Our direction</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>
              Move intelligence beyond the screen.
            </h2>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            <p>
              The next generation of enterprise AI will not only generate
              information. It will increasingly perceive environments, interpret
              conditions and support action in the physical world.
            </p>
            <p>
              ERA is building toward that future responsibly, starting with
              reliable commercial robotics and developing toward connected
              systems that combine robotics, Edge Intelligence, Computer Vision
              and enterprise workflows.
            </p>
            <div className="actions" style={{ marginTop: 36 }}>
              <Link href="/solutions#physical-ai" className="arrow-link">
                Explore our Physical AI direction <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
