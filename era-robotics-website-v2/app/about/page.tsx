import Image from "next/image";
import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Robotics Integrator for Australia & NZ",
  description:
    "ERA Robotics is an Australia-based robotics integrator delivering commercial robotics, deployment and lifecycle support across Australia and New Zealand.",
  path: "/about",
});

const steps = [
  {
    title: "Assess",
    body: "We start with your site, workflow, people and safety requirements, not the robot catalogue.",
  },
  {
    title: "Design",
    body: "We select the right system and plan routes, schedules and operating procedures around your operation.",
  },
  {
    title: "Deploy",
    body: "We map, configure, commission and test the system on site, then train your team.",
  },
  {
    title: "Support",
    body: "Local technical support and regular performance reviews keep the system working long after go-live.",
  },
];

const direction = [
  {
    stage: "Today",
    title: "Commercial robotics",
    body: "Cleaning, service and industrial robots deployed into real operations with local commissioning and support.",
  },
  {
    stage: "Now developing",
    title: "Edge intelligence & computer vision",
    body: "Robots that perceive their surroundings and process information on site for faster, more reliable decisions.",
  },
  {
    stage: "Future direction",
    title: "Physical AI",
    body: "Perception, intelligence and physical action working as one connected system across your operation.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <PageHero
        label="About ERA"
        muted="Practical robotics"
        title="for real operations."
        description="ERA Robotics is an Australia-based robotics integrator delivering commercial robotic systems, deployment and lifecycle support across Australia and New Zealand."
      />

      <section className="section bordered-top">
        <div className="shell split">
          <div>
            <p className="label">Who we are</p>
            <h2 className="heading-lg" style={{ marginTop: 24 }}>
              We turn robots into working parts of your operation.
            </h2>
            <div className="landing-media" style={{ marginTop: 40 }}>
              <Image
                src="/deployments/pudu-fleet.webp"
                alt="PUDU commercial robot range"
                width={1200}
                height={900}
                sizes="(max-width: 760px) 92vw, 46vw"
              />
            </div>
          </div>
          <div className="body" style={{ fontSize: 17 }}>
            <p>
              ERA Robotics helps organisations adopt automation inside real
              commercial, industrial and public environments.
            </p>
            <p>
              Hardware is only part of the job. We assess sites, design
              workflows, commission systems, train teams and support every
              deployment with a local team across Australia and New Zealand.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="How we work" />
          <div className="columns cols-4">
            {steps.map((step, index) => (
              <article className="col" key={step.title}>
                <span className="label">/0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="direction" className="section" style={{ scrollMarginTop: 80 }}>
        <div className="shell">
          <SectionHead title="Our direction" />
          <div className="intro-block">
            <p className="statement">
              Move intelligence beyond the screen.{" "}
              <span className="muted">
                We are building from reliable commercial robotics toward
                connected physical intelligence.
              </span>
            </p>
          </div>
          <div className="columns">
            {direction.map((item, index) => (
              <article className={`col${index === 1 ? " is-highlight" : ""}`} key={item.title}>
                <span className="label">/0{index + 1} · {item.stage}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
