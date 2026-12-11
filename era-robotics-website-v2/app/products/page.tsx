import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Commercial Robotics Products | ERA Robotics Australia",
  description:
    "Explore ERA Robotics commercial cleaning robots, service and delivery robots, industrial and pallet robots, robotic mowers, quadruped robots and the ERA Intelligence Platform.",
};

type Product = {
  id: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  applications: string[];
  tone?: "violet" | "blue" | "cyan" | "green" | "amber";
  imageClassName?: string;
};

const cleaningProducts: Product[] = [
  {
    id: "et1",
    name: "ET1",
    eyebrow: "Compact AI scrubber-dryer",
    title: "Big-robot cleaning in a compact footprint.",
    description:
      "A compact 4-in-1 cleaning robot for smaller sites, with hot-water scrubbing and a fully automated self-cleaning station.",
    image: "/products/et1.webp",
    imageAlt: "PUDU ET1 compact autonomous scrubber-dryer robot",
    features: [
      "Scrubbing, sweeping, vacuuming and dust mopping",
      "Fits through 50 cm aisles and under 60 cm tables",
      "85°C hot-water scrubbing, dry in one pass",
      "8-in-1 self-cleaning station (optional)",
    ],
    applications: [
      "Convenience and grocery stores",
      "Restaurants and cafés",
      "Hotel corridors and lobbies",
      "Offices and residential buildings",
    ],
    tone: "blue",
  },
  {
    id: "cc1",
    name: "CC1",
    eyebrow: "Autonomous floor cleaning",
    title: "Four cleaning modes. One intelligent platform.",
    description:
      "An autonomous commercial cleaning robot combining scrubbing, sweeping, vacuuming and dust mopping for hard floors and carpets.",
    image: "/products/cc1.png",
    imageAlt: "PUDU CC1 autonomous commercial cleaning robot",
    features: [
      "Scrubbing, sweeping, vacuuming and dust mopping",
      "Automatic charging and water management",
      "Dynamic environmental perception",
      "Measurable cleaning reports",
    ],
    applications: [
      "Retail",
      "Education",
      "Commercial buildings",
      "Public facilities",
    ],
    tone: "blue",
  },
  {
    id: "cc1-pro",
    name: "CC1 Pro",
    eyebrow: "AI-powered autonomous cleaning",
    title: "Cleaning intelligence that responds in real time.",
    description:
      "An advanced autonomous cleaning robot combining AI perception, adaptive cleaning strategies and real-time performance monitoring.",
    image: "/products/cc1-pro.png",
    imageAlt: "PUDU CC1 Pro AI-powered commercial cleaning robot",
    features: [
      "AI spot scrubbing",
      "Real-time cleaning performance detection",
      "Adaptive floor and stain recognition",
      "Cleaning component self-monitoring",
    ],
    applications: [
      "Supermarkets",
      "Healthcare",
      "Education",
      "Large commercial sites",
    ],
    tone: "violet",
  },
  {
    id: "sh1",
    name: "SH1",
    eyebrow: "Smart upright scrubber dryer",
    title: "Professional deep cleaning with intelligent control.",
    description:
      "A compact professional scrubber dryer engineered for difficult stains, edges, vertical surfaces and low-profile areas.",
    image: "/products/sh1.png",
    imageAlt: "PUDU SH1 smart upright commercial scrubber dryer",
    features: [
      "High brush pressure",
      "Air, liquid and debris separation",
      "Multi-dimensional cleaning",
      "Real-time component monitoring",
    ],
    applications: [
      "Hospitality",
      "Retail",
      "Commercial kitchens",
      "Facility maintenance",
    ],
    tone: "cyan",
    imageClassName: "product-image-sh1",
  },
];

const mtSeries: Product[] = [
  {
    id: "mt1",
    name: "MT1",
    eyebrow: "AI-powered robotic sweeper",
    title: "Large-scale autonomous sweeping for demanding venues.",
    description:
      "A professional robotic sweeper designed for large and complex environments, combining AI trash recognition with high-capacity debris collection.",
    image: "/products/mt1.png",
    imageAlt: "PUDU MT1 AI-powered robotic sweeper",
    features: [
      "AI trash recognition",
      "AI spot cleaning",
      "35-litre debris capacity",
      "Continuous autonomous operation",
    ],
    applications: [
      "Warehouses",
      "Manufacturing",
      "Transport facilities",
      "Large public venues",
    ],
    tone: "green",
  },
  {
    id: "mt1-vac",
    name: "MT1 Vac",
    eyebrow: "Robotic sweeper and vacuum",
    title: "Powerful autonomous vacuuming across mixed floor types.",
    description:
      "A robotic vacuuming platform for carpets and hard floors, featuring adaptive floor recognition and a wide cleaning path.",
    image: "/products/mt1-vac.png",
    imageAlt: "PUDU MT1 Vac autonomous commercial vacuum robot",
    features: [
      "Dual-fan vacuum system",
      "Carpet and hard-floor recognition",
      "Wide 55 cm vacuuming path",
      "Dust and waste separation",
    ],
    applications: [
      "Hotels",
      "Commercial buildings",
      "Education",
      "Carpeted facilities",
    ],
    tone: "blue",
  },
  {
    id: "mt1-max",
    name: "MT1 Max",
    eyebrow: "Heavy-duty autonomous cleaning",
    title: "Expanded capability for high-demand facilities.",
    description:
      "The most capable platform in the MT1 family, designed for intensive autonomous cleaning across expansive operational environments.",
    image: "/products/mt1-max.png",
    imageAlt: "PUDU MT1 Max autonomous commercial cleaning robot",
    features: [
      "High-capacity cleaning platform",
      "AI-assisted environmental perception",
      "Large-site autonomous navigation",
      "Continuous fleet-ready operation",
    ],
    applications: [
      "Warehouses",
      "Industrial facilities",
      "Transport hubs",
      "Large-format retail",
    ],
    tone: "violet",
  },
];

const bg1Product: Product = {
  id: "bg1-series",
  name: "BG1 Series",
  eyebrow: "Large-area autonomous scrubbing",
  title: "Heavy-duty scrubbing for the biggest floors.",
  description:
    "An AI-native large scrubbing robot for 2,500 to 10,000+ m² sites. BG1 Pro adds extra scrubbing power for spaces such as car parks.",
  image: "/products/bg1-series.png",
  imageAlt: "PUDU BG1 Series large-area autonomous scrubbing robot",
  features: [
    "Built for 2,500 to 10,000+ m²",
    "Stubborn stain scrubbing",
    "BG1 Pro for car parks and heavy soiling",
    "Fleet-ready deployment",
  ],
  applications: [
    "Car parks",
    "Warehouses and factories",
    "Shopping centres",
    "Transport hubs",
  ],
  tone: "green",
};

const serviceProducts: Product[] = [
  {
    id: "bellabot-pro",
    name: "BellaBot Pro",
    eyebrow: "Premium delivery and engagement",
    title: "Service delivery designed around the customer experience.",
    description:
      "A premium service robot combining stable delivery, intelligent navigation and digital engagement for customer-facing environments.",
    image: "/products/bellabot-pro.png",
    imageAlt: "PUDU BellaBot Pro premium service and delivery robot",
    features: [
      "Stable multi-tray delivery",
      "Advanced obstacle perception",
      "Digital advertising display",
      "Multiple delivery and greeting modes",
    ],
    applications: [
      "Hospitality",
      "Restaurants",
      "Retail",
      "Healthcare",
    ],
    tone: "violet",
    imageClassName: "product-image-tall",
  },
  {
    id: "kettybot-pro",
    name: "KettyBot Pro",
    eyebrow: "Delivery and mobile engagement",
    title: "Compact delivery with a visible brand presence.",
    description:
      "A customer-facing delivery platform combining autonomous movement, promotional content and interactive service workflows.",
    image: "/products/kettybot-pro.png",
    imageAlt: "PUDU KettyBot Pro service and advertising robot",
    features: [
      "Autonomous delivery",
      "Mobile promotional display",
      "Compact navigation footprint",
      "Interactive customer engagement",
    ],
    applications: [
      "Retail",
      "Restaurants",
      "Showrooms",
      "Public venues",
    ],
    tone: "amber",
    imageClassName: "product-image-tall",
  },
  {
    id: "flashbot",
    name: "FlashBot",
    eyebrow: "Secure building delivery",
    title: "Autonomous delivery across floors, doors and destinations.",
    description:
      "A secure building-delivery robot designed to navigate elevators, access-controlled areas and multi-floor facilities.",
    image: "/products/flashbot.png",
    imageAlt: "PUDU FlashBot secure multi-floor building delivery robot",
    features: [
      "Autonomous elevator integration",
      "Secure adjustable compartments",
      "Multi-floor map deployment",
      "Door, turnstile and phone integration",
    ],
    applications: [
      "Hotels",
      "Hospitals",
      "Commercial buildings",
      "Residential facilities",
    ],
    tone: "blue",
    imageClassName: "product-image-tall",
  },
];

const industrialProducts: Product[] = [
  {
    id: "t300",
    name: "T300",
    eyebrow: "Industrial delivery robot",
    title: "Flexible material movement for changing operations.",
    description:
      "A 300 kg industrial delivery platform supporting multiple transport configurations and rapid deployment across factories and warehouses.",
    image: "/products/t300.png",
    imageAlt: "PUDU T300 industrial autonomous delivery robot",
    features: [
      "Up to 300 kg payload",
      "Multiple delivery configurations",
      "VSLAM and LiDAR positioning",
      "IoT and production workflow integration",
    ],
    applications: [
      "Manufacturing",
      "Warehouses",
      "Production lines",
      "Industrial logistics",
    ],
    tone: "amber",
  },
  {
    id: "t600-series",
    name: "T600 Series",
    eyebrow: "Heavy-payload industrial delivery",
    title: "Autonomous transport built for heavier workloads.",
    description:
      "A heavy-payload industrial robot family designed for rack transport, production logistics and high-capacity material movement.",
    image: "/products/t600-series.png",
    imageAlt: "PUDU T600 Series heavy-payload industrial delivery robot",
    features: [
      "Up to 600 kg payload",
      "Standard and underride configurations",
      "Rack recognition and autonomous handling",
      "VDA5050-compatible fleet integration",
    ],
    applications: [
      "Manufacturing",
      "Warehousing",
      "Distribution centres",
      "Heavy material transport",
    ],
    tone: "cyan",
  },
  {
    id: "mp2000",
    name: "MP2000",
    eyebrow: "Autonomous pallet handling",
    title: "Two-tonne pallet moves, without the forklift driver.",
    description:
      "An AI-native floor-to-floor pallet robot that maps a site in minutes and needs no reflectors, floor markers or site retrofit.",
    image: "/products/mp2000.webp",
    imageAlt: "Two PUDU MP2000 autonomous pallet handling robots in a warehouse",
    imageClassName: "product-photo",
    features: [
      "Up to 2,000 kg payload",
      "Fork entry in about 20 seconds",
      "Works in 2.0 m right-angle stacking aisles",
      "Up to 12 hours of operation",
    ],
    applications: [
      "Warehousing and e-commerce",
      "Manufacturing",
      "Loading docks",
      "Express logistics",
    ],
    tone: "amber",
  },
];

const outdoorProducts: Product[] = [
  {
    id: "gt-series",
    name: "GT Series",
    eyebrow: "Autonomous commercial mowing",
    title: "Robotic mowers for campuses, parks and sports turf.",
    description:
      "Three electric robotic mowers, from the compact GT3 to the GT7 precision reel mower for golf courses and sports fields.",
    image: "/products/gt-series.webp",
    imageAlt: "PUDU GT Series autonomous robotic mower on a lawn",
    imageClassName: "product-photo",
    features: [
      "GT3, GT5 and GT7 models",
      "±2.5 cm RTK, LiDAR and vision positioning",
      "Mows, collects clippings and auto-dumps",
      "IP66 all-metal chassis, remote fleet management",
    ],
    applications: [
      "Corporate and education campuses",
      "Parks and resorts",
      "Golf courses",
      "Sports fields",
    ],
    tone: "green",
  },
];

const generalProducts: Product[] = [
  {
    id: "d5",
    name: "D5 Series",
    eyebrow: "Industrial quadruped robot",
    title: "A four-legged robot for places wheels can't go.",
    description:
      "An industry-grade autonomous quadruped for inspection, security and logistics, with voice and gesture control.",
    image: "/products/d5.webp",
    imageAlt: "PUDU D5 industrial autonomous quadruped robot",
    features: [
      "360° perception with dual 3D LiDAR",
      "Climbs 25 cm steps and 30° slopes",
      "IP67, operates from -20°C to 55°C",
      "Add-ons for inspection and delivery",
    ],
    applications: [
      "Security patrols",
      "Site inspection",
      "Logistics",
      "Research",
    ],
    tone: "violet",
  },
];

function ProductShowcase({
  product,
  index,
  reverse = false,
}: {
  product: Product;
  index: number;
  reverse?: boolean;
}) {
  return (
    <article id={product.id} className={`product${reverse ? " reverse" : ""}`}>
      <div>
        <div className="product-head">
          <span className="index">/0.{index + 1}</span>
          <h3>{product.name}</h3>
        </div>
        <span className="label">{product.eyebrow}</span>
        <h4>{product.title}</h4>
        <div className="entry-lists">
          <div>
            <h3>Key capabilities</h3>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Applications</h3>
            <ul>
              {product.applications.map((application) => (
                <li key={application}>{application}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/contact" className="arrow-link">
          Discuss this product <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="product-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          className={product.imageClassName}
          width={1200}
          height={1200}
          sizes="(max-width: 760px) 92vw, 48vw"
        />
      </div>
    </article>
  );
}

function ProductLine({
  id,
  title,
  statement,
  muted,
  mist = false,
  children,
}: {
  id: string;
  title: string;
  statement: string;
  muted: string;
  mist?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`section${mist ? " bg-mist" : ""} bordered-top`} style={{ scrollMarginTop: 140 }}>
      <div className="shell">
        <SectionHead title={title} />
        <div className="intro-block" style={{ paddingBottom: 64 }}>
          <p className="statement">
            {statement} <span className="muted">{muted}</span>
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        label="ERA Robotics product portfolio"
        muted="Robotics built"
        title="for real operations."
        description="From autonomous commercial cleaning to secure building delivery, industrial logistics and AI-powered fleet intelligence."
      />

      <nav className="subnav" aria-label="Product categories">
        <div className="subnav-inner">
          <a href="#commercial-cleaning">Cleaning</a>
          <a href="#service-delivery">Service</a>
          <a href="#industrial-delivery">Industrial</a>
          <a href="#outdoor">Outdoor</a>
          <a href="#general-robotics">Quadruped</a>
          <a href="#intelligence-platform">Platform</a>
        </div>
      </nav>

      <ProductLine
        id="commercial-cleaning"
        title="01 · Commercial cleaning robotics"
        statement="Autonomous cleaning for real-world facilities."
        muted="From the compact ET1 to large-area scrubbing and sweeping. Also available: CC1 Pro Disc, CC1 self-cleaning station and the SH1 upright scrubber."
        mist
      >
        {cleaningProducts.map((product, index) => (
          <ProductShowcase key={product.id} product={product} index={index} reverse={index % 2 === 1} />
        ))}

        <div style={{ paddingTop: 64, borderTop: "1px solid var(--line)" }}>
          <p className="label">MT1 Series</p>
          <h3 className="heading-lg" style={{ marginTop: 20, maxWidth: 900 }}>
            One autonomous platform. Three specialised configurations.
          </h3>
          <p className="lead" style={{ marginTop: 20 }}>
            Select the cleaning architecture that matches the floor type, debris
            profile and operating environment.
          </p>
          <div className="tile-grid">
            {mtSeries.map((product) => (
              <article id={product.id} key={product.id} className="tile" style={{ scrollMarginTop: 150 }}>
                <span className="label">{product.eyebrow}</span>
                <div className="tile-media">
                  <Image src={product.image} alt={product.imageAlt} width={900} height={900} sizes="(max-width: 760px) 86vw, 30vw" />
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ul className="entry-lists single" style={{ marginTop: 20 }}>
                  {product.features.slice(0, 3).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link href="/contact" className="arrow-link" style={{ marginTop: 24 }}>
                  Enquire about {product.name} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 64 }}>
          <ProductShowcase product={bg1Product} index={4} reverse />
        </div>
      </ProductLine>

      <ProductLine
        id="service-delivery"
        title="02 · Service and delivery robotics"
        statement="Autonomous delivery with a human-facing experience."
        muted="For hospitality, retail, healthcare and multi-floor buildings. Also available: BellaBot, PuduBot 2, HolaBot and FlashBot Max."
      >
        {serviceProducts.map((product, index) => (
          <ProductShowcase key={product.id} product={product} index={index} reverse={index % 2 === 1} />
        ))}
      </ProductLine>

      <ProductLine
        id="industrial-delivery"
        title="03 · Industrial delivery robotics"
        statement="Material movement designed around production."
        muted="Autonomous transport and pallet handling for factories, warehouses and distribution centres."
        mist
      >
        {industrialProducts.map((product, index) => (
          <ProductShowcase key={product.id} product={product} index={index} reverse={index % 2 === 1} />
        ))}
      </ProductLine>

      <ProductLine
        id="outdoor"
        title="04 · Outdoor robotics"
        statement="Grounds care that runs itself."
        muted="Electric robotic mowers that map the site, cut, collect and move between zones on their own."
      >
        {outdoorProducts.map((product, index) => (
          <ProductShowcase key={product.id} product={product} index={index} />
        ))}
      </ProductLine>

      <ProductLine
        id="general-robotics"
        title="05 · General-purpose robotics"
        statement="Legged robots for rough terrain."
        muted="Quadruped platforms for inspection, security and logistics in all weather."
        mist
      >
        {generalProducts.map((product, index) => (
          <ProductShowcase key={product.id} product={product} index={index} reverse />
        ))}
      </ProductLine>

      <section id="intelligence-platform" className="section bg-night" style={{ scrollMarginTop: 140 }}>
        <div className="shell">
          <SectionHead title="06 · ERA Intelligence Platform" />
          <div className="intro-block">
            <h2 className="display">
              <span className="muted" style={{ color: "rgba(255,255,255,0.45)" }}>Monitor. Analyse.</span>
              Optimise.
            </h2>
            <p className="lead">
              A unified operational layer designed to provide fleet visibility,
              task intelligence and multi-site performance oversight.
            </p>
          </div>
          <div className="dashboard-frame">
            <div className="dashboard-frame-bar">
              <span>ERA Intelligence Platform</span>
              <span>Platform online</span>
            </div>
            <Image
              src="/era-intelligence-dashboard.png"
              alt="Conceptual ERA Intelligence Platform multi-site fleet operations dashboard"
              width={1664}
              height={928}
              sizes="(max-width: 1200px) 94vw, 1440px"
            />
          </div>
          <p className="caption">Conceptual product visual · Interface subject to development</p>
        </div>
      </section>

    </main>
  );
}
