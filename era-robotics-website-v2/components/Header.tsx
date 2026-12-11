"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Locations", href: "/locations" },
  { label: "Deployments", href: "/deployments" },
  { label: "Insights", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // The home hero is a light photo, so no page starts with a dark first screen.
  const hasDarkHero: boolean = false;

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const threshold = hasDarkHero ? window.innerHeight - 90 : 24;
      setIsScrolled(window.scrollY > threshold);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hasDarkHero]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const headerClass = [
    "header",
    isScrolled ? "is-scrolled" : "",
    hasDarkHero && !isScrolled ? "on-dark" : "",
    isMenuOpen ? "menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="header-bar">
          <Logo />

          <div className="header-actions">
            <Link href="/contact" className="btn">
              Talk to ERA
            </Link>

            <button
              type="button"
              className="menu-toggle"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="menu-toggle-lines" aria-hidden="true">
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={`menu-overlay${isMenuOpen ? " is-open" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <div className="menu-overlay-inner">
          <nav className="menu-links" aria-label="Primary navigation">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={isActivePath(pathname, href) ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="menu-aside">
            <a href="mailto:hello@erarobotics.ai" tabIndex={isMenuOpen ? 0 : -1}>
              hello@erarobotics.ai
            </a>
            <a
              href="https://www.linkedin.com/company/erarobotics"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              LinkedIn
            </a>
            <a
              href="https://www.youtube.com/@erarobotics"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              YouTube
            </a>
            <a
              href="https://www.facebook.com/erarobotics"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Facebook
            </a>
            <span>Australia &amp; New Zealand</span>
          </div>
        </div>

        <div className="menu-footer">
          <span>Engineering intelligence for the physical world</span>
          <span>ERA Robotics</span>
        </div>
      </div>
    </>
  );
}
