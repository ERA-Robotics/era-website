import Image from "next/image";
import Link from "next/link";
import LineArt from "@/components/LineArt";
import SectionHead from "@/components/SectionHead";
import { capabilities, featuredIndustries, featuredProducts } from "@/components/content";

const experience = [
  { value: "AU + NZ", title: "Regional capability", body: "Local deployment and support for enterprise operations across both markets." },
  { value: "Multi-site", title: "Scalable deployment", body: "Structured rollout processes for individual facilities and distributed portfolios." },
  { value: "End-to-end", title: "Lifecycle delivery", body: "Assessment, design, commissioning, training and ongoing operational support." },
  { value: "Cross-sector", title: "Operational experience", body: "Experience across retail, healthcare, manufacturing, hospitality and public environments." },
];

const direction = [
  {
    stage: "01 · Today",
    title: "Practical deployment",
    body: "Commercial robotic systems deployed into real operating environments with local commissioning and support.",
    items: ["Commercial Robotics", "Deployment & Integration"],
  },
  {
    stage: "02 · Now developing",
    title: "Connected operations",
    body: "Building capabilities that allow robotic systems to perceive, process information locally and operate within connected workflows.",
    items: ["Computer Vision", "Edge Intelligence"],
  },
  {
    stage: "03 · Future direction",
    title: "Physical AI",
    body: "A future operating model where perception, intelligence and physical action function as one connected system.",
    items: ["Adaptive Operations", "Connected Workflows", "Continuous Improvement"],
  },
];

const deployments = [
  {
    industry: "Manufacturing",
    title: "Autonomous cleaning for pharmaceutical manufacturing.",
    body: "Configured around controlled production areas, floor conditions, safety requirements and reliable daily operation.",
  },
  {
    industry: "Public Facilities",
    title: "Robotic cleaning in a major public museum.",
    body: "Route planning and operational settings designed for visitor flow, public safety and low-disruption cleaning.",
  },
  {
    industry: "Hospitality",
    title: "Commercial robotics for premium hotel operations.",
    body: "Deployment shaped around presentation standards, staff adoption, guest experience and repeatable workflows.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" aria-hidden="true" />

        <div className="shell hero-content">
          <h1 className="display reveal">
            <span className="muted">Engineering intelligence</span>
            for the physical world.
          </h1>

          <div className="hero-meta reveal reveal-2">
            <span>Commercial Robotics · Deployment · Physical AI</span>
            <span>Australia &amp; New Zealand</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <p className="statement">
            ERA Robotics deploys commercial robotic systems across Australia and
            New Zealand while building toward the future of Physical AI.
          </p>

          <div className="actions">
            <Link href="/contact" className="btn">Talk to ERA</Link>
            <Link href="/solutions" className="arrow-link">
              Explore solutions <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="stats">
            {experience.map((item) => (
              <article className="stat" key={item.title}>
                <strong>{item.value}</strong>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <p className="footnote">
            Selected project details and customer references are available
            privately, subject to confidentiality obligations.
          </p>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="What we deliver" />

          <div className="rows">
            {capabilities.map((capability, index) => (
              <Link href={capability.href} className="row" key={capability.id}>
                <div className="row-copy">
                  <span className="label">{capability.status}</span>
                  <p>{capability.description}</p>
                  <span className="index">/0.{index + 1}</span>
                </div>
                <div className="row-visual">
                  <LineArt type={capability.art} />
                </div>
                <h3 className="row-title">{capability.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Products" href="/products" linkLabel="All products" />

          <div className="tile-grid">
            {featuredProducts.map((product, index) => (
              <Link href={`/products#${product.id}`} className="tile" key={product.id}>
                <div className="tile-top">
                  <span className="label">{product.category}</span>
                  <span className="index">/0.{index + 1}</span>
                </div>
                <div className="tile-media">
                  <Image src={product.image} alt={`${product.name} robot`} width={600} height={600} />
                </div>
                <div className="tile-top">
                  <h3>{product.name}</h3>
                  <span className="arrow" aria-hidden="true">↗</span>
                </div>
                <p>{product.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Industries" href="/industries" linkLabel="All industries" />

          <div className="intro-block">
            <p className="statement">
              Automation shaped around real operating environments.{" "}
              <span className="muted">
                ERA selects and deploys robotic systems around the operation, not
                the other way around.
              </span>
            </p>
          </div>

          <div className="image-grid">
            {featuredIndustries.map((industry, index) => (
              <Link href={industry.href} className="image-card" key={industry.title}>
                <div className="image-card-media">
                  <Image src={industry.image} alt={industry.title} width={800} height={600} />
                </div>
                <div className="image-card-copy">
                  <span className="index">/0.{index + 1}</span>
                  <h3>{industry.title}</h3>
                  <p>{industry.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Our direction" href="/solutions#physical-ai" linkLabel="Physical AI" />

          <div className="intro-block">
            <p className="statement">
              Today&apos;s commercial robotics.{" "}
              <span className="muted">Tomorrow&apos;s connected physical intelligence.</span>
            </p>
          </div>

          <div className="columns">
            {direction.map((stage, index) => (
              <article className={`col${index === 1 ? " is-highlight" : ""}`} key={stage.title}>
                <span className="label">{stage.stage}</span>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
                <ul>
                  {stage.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Proof in the field" href="/deployments" linkLabel="All deployments" />

          <div className="rows">
            {deployments.map((deployment, index) => (
              <Link href="/deployments" className="row" key={deployment.title}>
                <div className="row-copy">
                  <span className="label">{deployment.industry}</span>
                  <p>{deployment.body}</p>
                  <span className="index">/0.{index + 1}</span>
                </div>
                <div className="row-visual" />
                <h3 className="row-title" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)" }}>
                  {deployment.title}
                </h3>
              </Link>
            ))}
          </div>

          <p className="footnote">
            Projects are presented by operating environment rather than customer
            identity. Approved references are available privately.
          </p>
        </div>
      </section>
    </main>
  );
}
