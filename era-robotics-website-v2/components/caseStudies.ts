/**
 * Deployments shown on /deployments. Each one gets a case study page at
 * /deployments/<slug>. A case study is a draft (built on branch previews only,
 * never on the live site) until `caseStudy` is filled in with facts the
 * client has approved for publication.
 */
export type CaseStudy = {
  /** Client name, only if they approved being named. Otherwise leave undefined. */
  client?: string;
  location: string;
  /** e.g. "2025". */
  since?: string;
  robotsDeployed?: string;
  /** Only verified figures the client is happy to publish. */
  results: { value: string; label: string }[];
  /** Approved quote and who said it (role, not necessarily a name). */
  quote?: { text: string; by: string };
  /** Extra story paragraphs: rollout, training, what changed. Supports [links](/path) and **bold**. */
  story: string[];
};

export type Deployment = {
  number: string;
  slug: string;
  industry: string;
  category: string;
  title: string;
  robot: string;
  /** Anchor on /products for the robot. */
  productId: string;
  image: string;
  description: string;
  challenge: string;
  solution: string;
  applications: string[];
  caseStudy?: CaseStudy;
};

/** Facts still needed from ERA before a case study can go live. */
export const caseStudyQuestions = [
  "Can we name the client, or should it stay anonymous (e.g. \"a Sydney pharmaceutical manufacturer\")?",
  "City or suburb, and when the robot went in",
  "How many robots, and the area or routes they cover",
  "Any measured results the client is happy to publish (hours redeployed, m² per run, runs per week, audit scores)",
  "A short quote from the site or cleaning manager, and their role",
  "Photos from the site we have permission to use",
];

export const deployments: Deployment[] = [
  {
    number: "01",
    slug: "pharmaceutical-manufacturing-cc1",
    industry: "Pharmaceutical Manufacturing",
    category: "Healthcare & Advanced Manufacturing",
    title: "Autonomous cleaning in a highly controlled production environment.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    description:
      "A commercial cleaning robot was deployed within a pharmaceutical manufacturing facility to support scheduled floor cleaning across operational areas, internal corridors and shared spaces.",
    challenge:
      "The site required consistent floor-cleaning performance while maintaining controlled workflows and reducing repetitive manual cleaning tasks.",
    solution:
      "CC1 provides autonomous sweeping, scrubbing, vacuuming and mopping in a single platform, helping the cleaning team maintain repeatable daily routines.",
    applications: [
      "Internal corridors",
      "Operational areas",
      "Shared facility spaces",
    ],
  },
  {
    number: "02",
    slug: "food-manufacturing-mt1",
    industry: "Food Manufacturing",
    category: "Large-scale Industrial Operations",
    title: "Large-area autonomous cleaning for an active production facility.",
    robot: "MT1",
    productId: "mt1",
    image: "/products/mt1.webp",
    description:
      "MT1 was introduced into a major food manufacturing environment to support the cleaning of large internal floor areas surrounding production and logistics operations.",
    challenge:
      "Extensive industrial floor areas require frequent cleaning without unnecessarily interrupting production workflows or redirecting skilled staff from higher-value work.",
    solution:
      "Designed for large commercial and industrial environments, MT1 combines high-capacity cleaning with autonomous navigation and repeatable route execution.",
    applications: [
      "Production halls",
      "Logistics zones",
      "Warehouse connections",
    ],
  },
  {
    number: "03",
    slug: "public-museum-cc1",
    industry: "Public Museum",
    category: "Public Facilities & Culture",
    title: "Consistent cleaning across high-traffic public spaces.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    description:
      "CC1 supports routine cleaning within a major public museum, operating across open visitor areas where pedestrian movement and daily conditions continually change.",
    challenge:
      "Public venues must maintain presentation standards across large spaces while operating safely around visitors, staff and temporary obstacles.",
    solution:
      "Autonomous navigation and multi-function floor care allow CC1 to support scheduled cleaning with minimal disruption to normal public operations.",
    applications: [
      "Exhibition approaches",
      "Public corridors",
      "Common visitor areas",
    ],
  },
  {
    number: "04",
    slug: "university-campus-cc1-pro",
    industry: "University Campus",
    category: "Education",
    title: "Autonomous floor care for a dynamic campus environment.",
    robot: "CC1 Pro",
    productId: "cc1-pro",
    image: "/products/cc1-pro.webp",
    description:
      "CC1 Pro supports cleaning operations at a major Australian university, where classrooms, corridors and common spaces experience changing traffic levels throughout the day.",
    challenge:
      "Campus environments require flexible cleaning across diverse floor areas while accommodating students, staff, furniture and changing daily schedules.",
    solution:
      "CC1 Pro provides intelligent autonomous cleaning with enhanced environmental awareness, helping cleaning teams manage repeatable tasks across complex facilities.",
    applications: [
      "Campus corridors",
      "Learning spaces",
      "Student common areas",
    ],
  },
  {
    number: "05",
    slug: "melbourne-hotel-mt1-vac",
    industry: "Premium Hotel",
    category: "Hospitality",
    title: "Autonomous vacuuming designed around the guest experience.",
    robot: "MT1 Vac",
    productId: "mt1-vac",
    image: "/products/mt1-vac.webp",
    description:
      "MT1 Vac was deployed within a premium Melbourne hotel to support routine vacuuming across large carpeted areas and public-facing hospitality spaces.",
    challenge:
      "Hotels must maintain high presentation standards while minimising noise, disruption and operational impact on guests and front-of-house teams.",
    solution:
      "MT1 Vac combines autonomous navigation with large-area commercial vacuuming, enabling scheduled cleaning across suitable carpeted environments.",
    applications: [
      "Function areas",
      "Public corridors",
      "Large carpeted spaces",
    ],
  },
  {
    number: "06",
    slug: "supermarket-bellabot-pro",
    industry: "Retail Marketing",
    category: "Customer Engagement",
    title: "Interactive robotics supporting in-store marketing activities.",
    robot: "BellaBot Pro",
    productId: "bellabot-pro",
    image: "/products/bellabot-pro.webp",
    description:
      "BellaBot Pro was used within a regional supermarket to support promotional activities, attract customer attention and create a more interactive in-store experience.",
    challenge:
      "Retail teams need engaging ways to promote products and campaigns without creating additional complexity for store employees.",
    solution:
      "BellaBot Pro combines autonomous movement, digital displays and interactive engagement capabilities to support mobile retail marketing activities.",
    applications: [
      "Product promotion",
      "Campaign activations",
      "Customer engagement",
    ],
  },
  {
    number: "07",
    slug: "contract-cleaning-sh1",
    industry: "Professional Cleaning",
    category: "Facility Management",
    title: "Practical cleaning technology for teams operating across Australia.",
    robot: "SH1",
    productId: "sh1",
    image: "/products/sh1.webp",
    description:
      "SH1 is used by facility management providers and professional cleaning companies across Australia to improve daily floor-cleaning productivity across a wide range of commercial environments.",
    challenge:
      "Cleaning contractors need equipment that is easy to deploy, practical for daily use and adaptable across sites with different layouts and operating requirements.",
    solution:
      "SH1 combines powered floor scrubbing with intelligent operational assistance, helping operators complete repetitive cleaning tasks more efficiently.",
    applications: [
      "Commercial facilities",
      "Contract cleaning sites",
      "Multi-site operations",
    ],
  },
];
