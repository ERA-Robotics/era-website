import Link from "next/link";

export default function ContactBand() {
  return (
    <section className="contact-band bg-night" aria-labelledby="contact-band-title">
      <div className="shell">
        <div className="sw-head">
          <h2 className="sw-title" id="contact-band-title">Contact</h2>
        </div>
        <p className="statement">
          Ready to explore robotics for your operation?{" "}
          <span className="muted">
            Talk with ERA about commercial robotics, deployment, integration and
            the pathway toward Physical AI.
          </span>
        </p>
        <div className="actions">
          <Link href="/contact" className="btn btn-light">
            Talk to ERA
          </Link>
          <Link href="/solutions" className="arrow-link">
            Explore solutions <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
