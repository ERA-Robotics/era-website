import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";

const cases = [
  {
    sector: "RETAIL",
    title: "Autonomous Cleaning for Large-Format Retail",
    challenge: "Maintain consistent presentation standards across busy floor areas while reducing repetitive manual workload.",
    solution: "Site assessment, autonomous cleaning deployment, workflow design, commissioning and local support.",
    outcome: "A repeatable operating model for scalable cleaning performance across enterprise environments."
  },
  {
    sector: "LOGISTICS",
    title: "Intelligent Material Movement",
    challenge: "Reduce non-value-adding transport tasks and improve visibility across warehouse workflows.",
    solution: "AMR workflow design integrated around site movement, safety and operational requirements.",
    outcome: "A foundation for safer, more efficient and more connected logistics operations."
  },
  {
    sector: "HOSPITALITY",
    title: "Service Robotics in Guest Environments",
    challenge: "Increase service capacity without compromising the guest experience.",
    solution: "Service robot deployment, route configuration, team training and operational integration.",
    outcome: "More consistent service workflows and reduced repetitive movement for staff."
  }
];

export default function CasesPage() {
  return (
    <main>
      <PageHero
        label="Case studies"
        title="Proof in the field."
        description="ERA focuses on commercially useful deployments, combining technology, site operations, integration and support."
      />

      <section className="section bg-mist bordered-top">
        <div className="shell">
          <SectionHead title="Selected programmes" />
          {cases.map((item, index) => (
            <article className="entry" key={item.title}>
              <div className="entry-head">
                <span className="index">/0.{index + 1}</span>
                <span className="label">{item.sector}</span>
                <h2>{item.title}</h2>
              </div>
              <div className="entry-body">
                <div className="case-detail" style={{ borderTop: 0, paddingTop: 0 }}>
                  <h4>Challenge</h4>
                  <p>{item.challenge}</p>
                </div>
                <div className="case-detail">
                  <h4>Solution</h4>
                  <p>{item.solution}</p>
                </div>
                <div className="case-detail">
                  <h4>Outcome</h4>
                  <p>{item.outcome}</p>
                </div>
              </div>
            </article>
          ))}
          <p className="footnote">
            Customer names, photography and verified metrics should be added only after written publication approval.
          </p>
        </div>
      </section>
    </main>
  );
}
