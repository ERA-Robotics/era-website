/* eslint-disable @next/next/no-img-element */

export type ClientLogo = {
  name: string;
  /** Path under /public, e.g. "/clients/acme.svg". Leave empty to show a placeholder. */
  src?: string;
};

// Only list clients who have given written approval to be shown on the website.
// Placeholders are shown until real logos are added.
export const clientLogos: ClientLogo[] = [
  { name: "Client logo 1" },
  { name: "Client logo 2" },
  { name: "Client logo 3" },
  { name: "Client logo 4" },
  { name: "Client logo 5" },
  { name: "Client logo 6" },
  { name: "Client logo 7" },
  { name: "Client logo 8" },
];

export default function LogoMarquee({
  label = "Trusted by teams across Australia & New Zealand",
  logos = clientLogos,
}: {
  label?: string;
  logos?: ClientLogo[];
}) {
  if (logos.length === 0) return null;

  const renderSet = (hidden: boolean) => (
    <ul className="marquee-set" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <li className="marquee-item" key={logo.name}>
          {logo.src ? (
            <img src={logo.src} alt={hidden ? "" : logo.name} loading="lazy" />
          ) : (
            <span className="marquee-placeholder">{logo.name}</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="logo-marquee" aria-label={label}>
      <div className="shell">
        <p className="marquee-label">{label}</p>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {renderSet(false)}
          {renderSet(true)}
        </div>
      </div>
    </section>
  );
}
