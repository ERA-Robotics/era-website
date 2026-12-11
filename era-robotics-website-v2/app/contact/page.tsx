import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, phone, serviceCities } from "@/components/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Robotics Enquiries in Australia & NZ",
  description:
    "Talk to ERA Robotics about commercial robotics in Sydney, Melbourne, Brisbane, Adelaide, Perth and Auckland. Call 1300 372 268 or email hello@erarobotics.ai.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        label="Contact"
        muted="Let’s build"
        title="intelligent operations."
        description="Tell us about your site, workflow, robotics requirement or technology partnership opportunity."
      />

      <section className="section bordered-top">
        <div className="shell contact-grid">
          <div>
            <h2 className="heading-lg">Talk to ERA Robotics</h2>
            <p className="lead" style={{ marginTop: 24 }}>
              For robotics deployments, edge AI projects, channel partnerships
              and enterprise automation enquiries.
            </p>
            <div className="contact-meta">
              <p>
                <span>Email</span>
                <a href="mailto:hello@erarobotics.ai">hello@erarobotics.ai</a>
              </p>
              <p>
                <span>Phone</span>
                <a href={`tel:${phone.e164}`}>{phone.display}</a>
              </p>
              <p>
                <span>Service areas</span>
                {serviceCities.map((city) => city.name).join(", ")}
              </p>
              <p>
                <span>Company</span>ERA Robotics Pty Ltd
              </p>
            </div>
          </div>

          <form
            className="contact-form"
            action="mailto:hello@erarobotics.ai"
            method="post"
            encType="text/plain"
          >
            <label>
              Name
              <input name="name" required />
            </label>
            <label>
              Work email
              <input name="email" type="email" required />
            </label>
            <label>
              Organisation
              <input name="organisation" />
            </label>
            <label>
              Area of interest
              <select name="interest">
                <option>Commercial Robotics</option>
                <option>Physical AI</option>
                <option>Edge AI / Vision</option>
                <option>Systems Integration</option>
                <option>Technology Partnership</option>
              </select>
            </label>
            <label>
              How can we help?
              <textarea name="message" rows={5} required></textarea>
            </label>
            <button className="btn btn-solid" type="submit">
              Send enquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
