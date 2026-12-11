"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import ContactBand from "@/components/ContactBand";
import { phone } from "@/components/seo";
import { cityPages, industryPages } from "@/components/landing";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Cleaning robotics", href: "/products#commercial-cleaning" },
      { label: "Service & delivery", href: "/products#service-delivery" },
      { label: "Industrial transport", href: "/products#industrial-delivery" },
      { label: "Robotic mowing", href: "/products#outdoor" },
      { label: "Quadruped robots", href: "/products#general-robotics" },
    ],
  },
  {
    title: "Industries",
    links: industryPages.map((industry) => ({
      label: industry.short.charAt(0).toUpperCase() + industry.short.slice(1),
      href: `/industries/${industry.slug}`,
    })),
  },
  {
    title: "Locations",
    links: cityPages.map((city) => ({ label: city.name, href: `/locations/${city.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "Deployments", href: "/deployments" },
      { label: "Insights", href: "/blog" },
      { label: "About ERA", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

const hideContactBandOn = ["/contact", "/privacy", "/terms"];

export default function Footer() {
  const pathname = usePathname().replace(/\.html$/, "");
  const showContactBand = !hideContactBandOn.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return (
    <>
      {showContactBand && <ContactBand />}

      <footer className="footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              ERA Robotics deploys commercial robotic systems across Australia
              and New Zealand while building toward the future of Physical AI.
            </p>
            <p className="footer-contact">
              <a href={`tel:${phone.e164}`}>{phone.display}</a>
              <a href="mailto:hello@erarobotics.ai">hello@erarobotics.ai</a>
            </p>
            <div className="footer-social">
              <a
                href="https://www.linkedin.com/company/erarobotics"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ERA Robotics on LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.02h4.56V23H.22V8.02zM8.34 8.02h4.37v2.05h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 6.99V23h-4.56v-7.33c0-1.75-.03-4-2.44-4-2.44 0-2.81 1.9-2.81 3.87V23H8.34V8.02z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@erarobotics"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ERA Robotics on YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/erarobotics"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ERA Robotics on Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 24V13.1h3.7l.6-4.3h-4.3V6.1c0-1.2.4-2.1 2.1-2.1H18V.2C17.6.1 16.3 0 14.8 0 11.6 0 9.4 2 9.4 5.6v3.2H5.8v4.3h3.6V24h4.1z" />
                </svg>
              </a>
              <a href="mailto:hello@erarobotics.ai" aria-label="Email ERA Robotics">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" />
                  <path d="M3 6l9 7 9-7" />
                </svg>
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <nav className="footer-col" aria-label={column.title} key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="shell">
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ERA Robotics Pty Ltd.</span>
            <span>Australia &amp; New Zealand</span>
          </div>
        </div>
      </footer>
    </>
  );
}
