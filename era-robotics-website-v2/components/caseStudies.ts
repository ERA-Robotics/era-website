/**
 * Deployments shown on /deployments. Each one gets a case study page at
 * /deployments/<slug>. A case study is a draft (built on branch previews only,
 * never on the live site) until `caseStudy` is filled in with facts the
 * client has approved for publication.
 */
export type CaseStudy = {
  /** Page title override (the root layout appends "| ERA Robotics"). */
  seoTitle?: string;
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
  /** Robot product cut-out, used for the robot fact and link. */
  image: string;
  /**
   * Generic environment photo for cards. Never a photo of the client's site:
   * deployments stay anonymous, so this only shows the type of space.
   */
  scene: string;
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
    slug: "perth-hotel-cc1",
    industry: "Hotel",
    category: "Hospitality",
    title: "One robot, one cleaner and three hours back every day.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    scene: "/industries/hospitality.webp",
    description:
      "A city hotel in Perth uses a PUDU CC1 to keep its lobby, restaurant and corridor floors clean, cutting the public-area floor routine from two staff to one.",
    challenge:
      "Keeping lobby, restaurant and corridor floors presentable took two staff, and the hard floors still often looked dull and discoloured between cleans.",
    solution:
      "The hotel's cleaning contractor deployed a CC1 to scrub, sweep, vacuum and mop the public areas on a schedule, with one staff member supervising it and handling detail work.",
    applications: ["Lobby", "Restaurant", "Guest corridors"],
    caseStudy: {
      seoTitle: "Hotel Cleaning Robot Case Study, Perth: CC1",
      location: "Perth, WA",
      since: "Late 2025",
      robotsDeployed: "1 × CC1",
      results: [
        { value: "2 → 1", label: "Staff needed for public-area floor cleaning" },
        { value: "~3 hrs", label: "Floor-cleaning time saved each day" },
      ],
      story: [
        "The contractor mapped the floors and runs the robot as part of the daily routine. Instead of two people working the public areas, one staff member now looks after the [CC1](/products#cc1) and spends the time it frees on edges, spills and guest-facing detail.",
        "The hotel reports that guests have noticed the change, describing lobby, restaurant and corridor floors as spotless. Management has said it would recommend the robot to other hotels in its group.",
      ],
    },
  },
  {
    number: "02",
    slug: "adelaide-warehouse-mt1",
    industry: "Transport & Logistics Warehouse",
    category: "Warehousing & Logistics",
    title: "Autonomous sweeping for a working transport warehouse.",
    robot: "MT1",
    productId: "mt1",
    image: "/products/mt1.webp",
    scene: "/industries/warehousing-logistics.webp",
    description:
      "A transport and logistics company in Adelaide's north-west uses a PUDU MT1 robotic sweeper to keep its warehouse floor clear of dust and debris between shifts.",
    challenge:
      "A busy warehouse floor collects dust, packaging and debris from forklifts and freight all day. Sweeping it by hand takes staff away from loading and dispatch.",
    solution:
      "ERA deployed an MT1 robotic sweeper with AI trash recognition and a 35-litre debris bin, mapped to the warehouse aisles and run on a regular schedule.",
    applications: ["Warehouse aisles", "Loading areas", "Freight staging zones"],
    caseStudy: {
      seoTitle: "Warehouse Sweeping Robot Case Study, Adelaide: MT1",
      location: "Adelaide, SA",
      since: "September 2026",
      robotsDeployed: "1 × MT1",
      results: [],
      story: [
        "ERA mapped the warehouse and trained the team on site in late September 2026. After the first weeks of operation, the warehouse and distribution manager told us the [MT1](/products#mt1) had been performing well, with no major issues, and that the team was happy with how it was running.",
        "Warehouses like this one are a strong fit for autonomous sweeping: large open floors, repeatable routes and debris that never stops arriving. See our [warehousing and logistics](/industries/warehousing-logistics) page for more.",
      ],
    },
  },
  {
    number: "03",
    slug: "adelaide-hotel-cc1-trial",
    industry: "City Hotel",
    category: "Hospitality",
    title: "From a one-month trial to a permanent part of the team.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    scene: "/industries/hospitality.webp",
    description:
      "An international-brand hotel in Adelaide trialled a PUDU CC1 for about a month before buying it, and its general manager now champions the robot across the group.",
    challenge:
      "The hotel wanted to see a cleaning robot work on its own floors, around its own guests and staff, before committing to buy one.",
    solution:
      "ERA set up a CC1 for an on-site trial of about a month, so the housekeeping team could run it on real routes and judge the results for themselves.",
    applications: ["Lobby and reception", "Public corridors", "Function areas"],
    caseStudy: {
      seoTitle: "Hotel Cleaning Robot Trial Case Study, Adelaide: CC1",
      location: "Adelaide, SA",
      since: "First half of 2026",
      robotsDeployed: "1 × CC1",
      results: [{ value: "~1 month", label: "Trial on the hotel's own floors before purchase" }],
      story: [
        "After about a month of running the [CC1](/products#cc1) day to day, the hotel decided to buy it. The general manager became a strong supporter of the robot and shared ERA's case study with senior operations leaders, who passed it on to regional leaders across the hotel group.",
        "A trial like this is the most reliable way to test the numbers in our [ROI guide](/blog/cleaning-robot-roi-calculator) on your own site. [Talk to us](/contact) about trial options.",
      ],
    },
  },
  {
    number: "04",
    slug: "sydney-university-sh1-fleet",
    industry: "University Campus",
    category: "Education",
    title: "A mixed cleaning fleet for a Sydney university.",
    robot: "SH1, MT1 Vac & ET1",
    productId: "sh1",
    image: "/products/sh1.webp",
    scene: "/industries/corporate-public-sector.webp",
    description:
      "A Sydney university deployed eight PUDU cleaning machines in November 2026: six SH1 scrubber dryers, an MT1 Vac and an ET1, matched to different spaces across campus.",
    challenge:
      "A university campus mixes lecture theatres, corridors, carpeted study spaces, kitchens and amenities. No single machine suits every floor.",
    solution:
      "ERA recommended a mix: SH1 smart scrubber dryers for cleaners to use on hard floors and detail work, an MT1 Vac for large carpeted areas, and a compact ET1 for tighter spaces.",
    applications: ["Corridors and foyers", "Carpeted study spaces", "Kitchens and amenities"],
    caseStudy: {
      seoTitle: "University Cleaning Robots Case Study, Sydney",
      location: "Sydney, NSW",
      since: "November 2026",
      robotsDeployed: "6 × SH1, 1 × MT1 Vac, 1 × ET1",
      results: [
        { value: "8", label: "Cleaning machines deployed in one rollout" },
        { value: "3", label: "Models matched to different floor types" },
      ],
      story: [
        "The six [SH1](/products#sh1) units were supplied with spare batteries so cleaners can swap and keep working through a shift. The [MT1 Vac](/products#mt1-vac) runs autonomously over large carpeted areas, and the compact [ET1](/products#et1) handles smaller spaces where a larger robot would not fit.",
        "Mixing operator-driven and autonomous machines is common on campuses. Our guide to [choosing a PUDU cleaning robot](/blog/choosing-a-pudu-cleaning-robot) explains how we match models to spaces.",
      ],
    },
  },
  {
    number: "05",
    slug: "national-facility-services-multi-site",
    industry: "National Facility Services Provider",
    category: "Facility Services",
    title: "Nine robots across seven sites, from mine camps to airport lounges.",
    robot: "Mixed fleet",
    productId: "bellabot-pro",
    image: "/products/bellabot-pro.webp",
    scene: "/industries/corporate-public-sector.webp",
    description:
      "A national facility services provider rolled out nine PUDU service and cleaning robots across seven sites in five states and territories, including remote mining camps.",
    challenge:
      "The provider runs catering and cleaning at very different sites: remote mining accommodation, aged care and airport lounges. Each needed robots suited to its work, delivered and set up wherever the site happened to be.",
    solution:
      "ERA supplied a mixed fleet of delivery and cleaning robots, matched site by site, and handled freight to remote locations as well as on-site setup.",
    applications: ["Mining camp dining", "Aged care", "Airport lounges"],
    caseStudy: {
      seoTitle: "Multi-Site Service & Cleaning Robot Fleet Case Study",
      location: "QLD, SA, VIC, WA & NT",
      since: "November 2026",
      robotsDeployed: "3 × BellaBot Pro, 2 × KettyBot Pro, 2 × ET1, 1 × MT1 Vac, 1 × BG1 Pro",
      results: [
        { value: "9", label: "Robots deployed" },
        { value: "7", label: "Sites" },
        { value: "5", label: "States and territories" },
      ],
      story: [
        "The first order covered eight robots: [BellaBot Pro](/products#bellabot-pro) and [KettyBot Pro](/products#kettybot-pro) delivery robots for dining and lounge service, plus [ET1](/products#et1), [MT1 Vac](/products#mt1-vac) and [BG1 Pro](/products#bg1-series) cleaning robots. A second ET1 followed in December.",
        "Several sites are hours from the nearest city. ERA's warehouses in Sydney and Melbourne and its national freight partners mean robots, spare parts and consumables reach remote sites as well as metro ones.",
      ],
    },
  },
  {
    number: "06",
    slug: "victorian-food-manufacturer-bg1-pro",
    industry: "Food Manufacturer",
    category: "Manufacturing",
    title: "A third robot, and a new job: safer walkways.",
    robot: "BG1 Pro",
    productId: "bg1-series",
    image: "/products/bg1-series.webp",
    scene: "/industries/manufacturing.webp",
    description:
      "A food manufacturer in regional Victoria added a PUDU BG1 Pro, its third PUDU robot in Australia, to clear processing residue from walkways as part of a safety program.",
    challenge:
      "Production leaves a film of processing residue on walkways, which is a slip risk. Cleaning it thoroughly by hand is slow and has to fit around production.",
    solution:
      "After on-site tests of the MT1 and CC1 went well, the site chose a BG1 Pro large-area scrubbing robot, scheduled to clean walkways during production shutdowns.",
    applications: ["Production walkways", "Processing areas", "Shutdown cleaning"],
    caseStudy: {
      seoTitle: "Food Factory Scrubbing Robot Case Study, Victoria: BG1 Pro",
      location: "Regional Victoria",
      since: "October 2026",
      robotsDeployed: "1 × BG1 Pro (the group's 3rd PUDU robot in Australia)",
      results: [{ value: "3rd", label: "PUDU robot for the manufacturer in Australia" }],
      story: [
        "The manufacturer already ran a [CC1](/products#cc1) in one of its production areas. In March 2026 ERA ran an on-site demonstration of the [MT1](/products#mt1) and CC1, which went well, and the site went on to order a [BG1 Pro](/products#bg1-series) for heavier scrubbing.",
        "The robot is part of a safety program: it runs during production shutdowns to remove residue from walkways, so the floors are clean and safer when the shift starts. More on robots in production environments on our [manufacturing](/industries/manufacturing) page.",
      ],
    },
  },
  {
    number: "07",
    slug: "pharmaceutical-manufacturing-cc1",
    industry: "Pharmaceutical Manufacturing",
    category: "Healthcare & Advanced Manufacturing",
    title: "Autonomous cleaning in a highly controlled production environment.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    scene: "/industries/manufacturing.webp",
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
    number: "08",
    slug: "food-manufacturing-mt1",
    industry: "Food Manufacturing",
    category: "Large-scale Industrial Operations",
    title: "Large-area autonomous cleaning for an active production facility.",
    robot: "MT1",
    productId: "mt1",
    image: "/products/mt1.webp",
    scene: "/industries/manufacturing.webp",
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
    number: "09",
    slug: "public-museum-cc1",
    industry: "Public Museum",
    category: "Public Facilities & Culture",
    title: "Consistent cleaning across high-traffic public spaces.",
    robot: "CC1",
    productId: "cc1",
    image: "/products/cc1.webp",
    scene: "/industries/corporate-public-sector.webp",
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
    number: "10",
    slug: "university-campus-cc1-pro",
    industry: "University Campus",
    category: "Education",
    title: "Autonomous floor care for a dynamic campus environment.",
    robot: "CC1 Pro",
    productId: "cc1-pro",
    image: "/products/cc1-pro.webp",
    scene: "/industries/corporate-public-sector.webp",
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
    number: "11",
    slug: "melbourne-hotel-mt1-vac",
    industry: "Premium Hotel",
    category: "Hospitality",
    title: "Autonomous vacuuming designed around the guest experience.",
    robot: "MT1 Vac",
    productId: "mt1-vac",
    image: "/products/mt1-vac.webp",
    scene: "/industries/hospitality.webp",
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
    number: "12",
    slug: "supermarket-bellabot-pro",
    industry: "Retail Marketing",
    category: "Customer Engagement",
    title: "Interactive robotics supporting in-store marketing activities.",
    robot: "BellaBot Pro",
    productId: "bellabot-pro",
    image: "/products/bellabot-pro.webp",
    scene: "/industries/retail-shopping-centres.webp",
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
    number: "13",
    slug: "contract-cleaning-sh1",
    industry: "Professional Cleaning",
    category: "Facility Management",
    title: "Practical cleaning technology for teams operating across Australia.",
    robot: "SH1",
    productId: "sh1",
    image: "/products/sh1.webp",
    scene: "/industries/corporate-public-sector.webp",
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
