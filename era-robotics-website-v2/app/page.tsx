import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { productLines } from "@/components/content";
import { pageMetadata } from "@/components/seo";

export const metadata = {
  ...pageMetadata({
    title: "Commercial Robotics in Australia & New Zealand",
    description:
      "ERA Robotics deploys commercial cleaning, service, delivery, industrial and outdoor robots across Australia and New Zealand, with local deployment and support.",
    path: "/",
  }),
  title: { absolute: "ERA Robotics | Commercial Robotics in Australia & New Zealand" },
};

const deployments = [
  {
    industry: "Pharmaceutical manufacturing",
    title: "Autonomous cleaning in a controlled production environment.",
    robot: "CC1",
    scene: "/deployments/cc1-water-station.webp",
  },
  {
    industry: "Public museum",
    title: "Consistent cleaning across high-traffic visitor spaces.",
    robot: "CC1",
    scene: "/deployments/cc1-pair-store.webp",
  },
  {
    industry: "Premium hotel",
    title: "Autonomous vacuuming designed around the guest experience.",
    robot: "MT1 Vac",
    scene: "/deployments/mt1-vac-carpet.webp",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero hero-light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero-video"
          src="/hero-d7.webp"
          alt="PUDU D7 robot working at a counter"
          fetchPriority="high"
        />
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
            ERA Robotics deploys commercial robots across Australia and New
            Zealand.{" "}
            <span className="muted">
              We select the right system, set it up on site, train your team and
              support it for the long run.
            </span>
          </p>

          <div className="actions">
            <Link href="/contact" className="btn">Talk to ERA</Link>
            <Link href="/products" className="arrow-link">
              Explore products <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="What we deploy" href="/products" linkLabel="All products" />

          <div className="rows">
            {productLines.map((line, index) => (
              <Link href={`/products#${line.id}`} className="row" key={line.id}>
                <div className="row-copy">
                  <span className="label">{line.label}</span>
                  <p>{line.body}</p>
                  <span className="index">/0.{index + 1} · {line.models}</span>
                </div>
                <div className="row-visual">
                  <Image src={line.image} alt={line.title} width={400} height={400} />
                </div>
                <h3 className="row-title">{line.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Proof in the field" href="/deployments" linkLabel="All deployments" />

          <div className="rows">
            {deployments.map((deployment, index) => (
              <Link href="/deployments" className="row row-compact" key={deployment.industry}>
                {/* Small screens only: illustrative PUDU photo of the same model, never the client's site. */}
                <div className="row-photo" aria-hidden="true">
                  <Image src={deployment.scene} alt="" width={800} height={600} sizes="92vw" />
                </div>
                <div className="row-copy">
                  <span className="label">{deployment.industry}</span>
                  <span className="index">/0.{index + 1} · {deployment.robot}</span>
                </div>
                <h3 className="row-title">{deployment.title}</h3>
              </Link>
            ))}
          </div>
          <p className="scene-note row-photo-note">Illustrative PUDU product photos, not the clients&apos; sites.</p>
        </div>
      </section>

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Our direction" />
          <div className="intro-block">
            <p className="statement">
              Today&apos;s commercial robotics.{" "}
              <span className="muted">Tomorrow&apos;s connected physical intelligence.</span>
            </p>
            <div className="actions">
              <Link href="/about#direction" className="arrow-link">
                Read about Physical AI at ERA <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
