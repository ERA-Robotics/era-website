import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { cityPages, industryPages, robots, type Faq } from "@/components/landing";

export function RobotTiles({
  title,
  items,
  mist = false,
}: {
  title: string;
  items: { robot: string; why: string }[];
  mist?: boolean;
}) {
  return (
    <section className={`section${mist ? " bg-mist" : ""} bordered-top`}>
      <div className="shell">
        <SectionHead title={title} href="/products" linkLabel="All products" />
        <div className="tile-grid cols-4">
          {items.map(({ robot: id, why }) => {
            const robot = robots[id];
            return (
              <Link href={`/products#${robot.id}`} className="tile" key={robot.id}>
                <span className="label">{robot.kind}</span>
                <div className="tile-media">
                  <Image
                    src={robot.image}
                    alt={`PUDU ${robot.name} ${robot.kind.toLowerCase()}`}
                    width={600}
                    height={600}
                    sizes="(max-width: 760px) 86vw, 22vw"
                  />
                </div>
                <h3>{robot.name}</h3>
                <p>{why}</p>
                <span className="arrow-link" style={{ marginTop: 20 }}>
                  View {robot.name} <span aria-hidden="true">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProofList({ items }: { items: { label: string; robot: string; body: string }[] }) {
  return (
    <section className="section bordered-top">
      <div className="shell">
        <SectionHead title="Proof in the field" href="/deployments" linkLabel="All deployments" />
        <div className="rows">
          {items.map((item, index) => (
            <Link href="/deployments" className="row row-compact" key={item.label}>
              <div className="row-copy">
                <span className="label">{item.label}</span>
                <span className="index">/0.{index + 1} · {item.robot}</span>
              </div>
              <h3 className="row-title">{item.body}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs, mist = false }: { faqs: Faq[]; mist?: boolean }) {
  return (
    <section className={`section${mist ? " bg-mist" : ""} bordered-top`}>
      <div className="shell">
        <SectionHead title="Common questions" />
        <div className="faq">
          {faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustryLinks({ exclude, title = "Industries we serve" }: { exclude?: string; title?: string }) {
  return (
    <div className="link-list">
      <h3>{title}</h3>
      {industryPages
        .filter((industry) => industry.slug !== exclude)
        .map((industry) => (
          <Link href={`/industries/${industry.slug}`} key={industry.slug}>
            {industry.name}
          </Link>
        ))}
    </div>
  );
}

export function CityLinks({
  exclude,
  title = "Where we work",
  suffix = "",
}: {
  exclude?: string;
  title?: string;
  suffix?: string;
}) {
  return (
    <div className="link-list">
      <h3>{title}</h3>
      {cityPages
        .filter((city) => city.slug !== exclude)
        .map((city) => (
          <Link href={`/locations/${city.slug}`} key={city.slug}>
            {suffix ? `${suffix} ${city.name}` : city.name}
          </Link>
        ))}
    </div>
  );
}
