import type { Block } from "@/components/RichText";
import { blockWords } from "@/components/RichText";

export type Post = {
  slug: string;
  title: string;
  /** Meta description and listing summary, about 150 characters. */
  description: string;
  category: "Buying guide" | "Operations" | "Product guide";
  /** ISO date, e.g. "2026-12-11". */
  published: string;
  updated?: string;
  image: string;
  imageAlt: string;
  tags: string[];
  /** Drafts appear on branch previews only, never on the live site. */
  draft?: boolean;
  body: Block[];
};

const cta =
  "ERA Robotics supplies, deploys and supports PUDU robots across [Sydney](/locations/sydney), [Melbourne](/locations/melbourne), [Brisbane](/locations/brisbane), [Adelaide](/locations/adelaide), [Perth](/locations/perth) and [Auckland](/locations/auckland). [Book a site assessment](/contact) or call **1300 372 268** to talk through your floors, layout and cleaning schedule.";

export const posts: Post[] = [
  {
    slug: "cleaning-robot-roi-calculator",
    title: "How to work out the ROI of a commercial cleaning robot",
    description:
      "A step-by-step way to estimate payback on a commercial cleaning robot for your Australian site, using your own labour hours, floor area and cleaning schedule.",
    category: "Buying guide",
    published: "2026-12-11",
    image: "/scenes/bg1-supermarket.webp",
    imageAlt: "PUDU BG1 autonomous scrubber cleaning a supermarket produce aisle",
    tags: ["cleaning robots", "ROI", "facility management"],
    body: [
      {
        type: "p",
        text: "Most facility managers ask the same first question about a cleaning robot: will it pay for itself, and how fast? The honest answer is that it depends on your site. A robot that pays back quickly in a 6,000 m² warehouse may make less sense in a small office with a lot of carpet and furniture. This guide gives you a simple way to run the numbers with your own figures, before you talk to a supplier.",
      },
      { type: "h2", text: "Start with the work, not the robot" },
      {
        type: "p",
        text: "A cleaning robot takes over **repetitive floor-care tasks**: scheduled scrubbing, sweeping, vacuuming and mopping of open floor areas. It does not replace your whole cleaning team. Toilets, spills, detailing, edges behind furniture and high-touch surfaces still need people. So the first step is to separate your current cleaning hours into two buckets:",
      },
      {
        type: "ul",
        items: [
          "**Routine open-floor cleaning** that follows the same route every day or night. This is the work a robot can take on.",
          "**Detail and reactive work** that needs judgement, hands or tools. This stays with your team, and usually gets more attention once the floor routine is automated.",
        ],
      },
      {
        type: "p",
        text: "Walk the site with your cleaning supervisor and estimate how many hours a week go into the first bucket. Be conservative: if a corridor is often blocked by pallets or trolleys, count it as partly manual.",
      },
      { type: "h2", text: "The four numbers you need" },
      {
        type: "ol",
        items: [
          "**Hours of routine floor cleaning per week** that a robot could take on (from the walk-through above).",
          "**Your fully loaded labour cost per hour.** Include wages, penalty rates for night or weekend shifts, super, workers' compensation and any contractor margin.",
          "**The robot's total cost over the period you are measuring.** Purchase or finance payments, consumables such as brushes, pads and filters, servicing, and any software subscription.",
          "**The share of that work the robot will actually do.** On a well-mapped site with clear routes this is high; on a cluttered site it is lower. If you are unsure, start with a cautious estimate and refine it after a trial.",
        ],
      },
      { type: "h2", text: "A simple payback formula" },
      {
        type: "p",
        text: "Multiply the weekly hours the robot will cover by your loaded hourly rate to get the weekly labour value. Multiply by the number of operating weeks in a year to get the annual value. Then compare that with the robot's annual cost:",
      },
      {
        type: "table",
        head: ["Step", "Calculation"],
        rows: [
          ["Weekly labour value", "Routine hours per week × share the robot covers × loaded hourly rate"],
          ["Annual labour value", "Weekly labour value × operating weeks per year"],
          ["Annual robot cost", "Purchase or finance cost spread over its working life + consumables + servicing"],
          ["Annual net benefit", "Annual labour value − annual robot cost"],
          ["Payback period", "Up-front cost ÷ (annual labour value − annual running costs)"],
        ],
      },
      {
        type: "note",
        text: "Labour value does not always mean fewer staff. Many sites keep the same team and redeploy the hours to detail cleaning, audits or customer-facing work. That still has value; it just shows up as better results rather than a smaller payroll.",
      },
      { type: "h2", text: "Benefits that are harder to put in a spreadsheet" },
      {
        type: "ul",
        items: [
          "**Consistency.** A robot follows the same route at the same time every day, so floor standards stop depending on who is rostered on.",
          "**Reporting.** Models such as the [CC1](/products#cc1) produce cleaning reports, which helps with audits and client reporting for contract cleaners.",
          "**Out-of-hours cleaning.** Robots can run overnight or before opening without penalty rates.",
          "**Staff retention.** Taking the most repetitive work off the roster can make cleaning roles easier to fill and keep.",
        ],
      },
      { type: "h2", text: "When the numbers usually work" },
      {
        type: "p",
        text: "In our experience the strongest cases share three things: **large open floor areas**, **cleaning every day or night**, and **routes that are mostly clear** at the time the robot runs. [Warehouses](/industries/warehousing-logistics), [manufacturing floors](/industries/manufacturing), [supermarkets and shopping centres](/industries/retail-shopping-centres), [hospitals](/industries/healthcare-aged-care), universities and transport hubs tend to fit. Smaller, cluttered or mostly carpeted spaces can still work, but the model choice matters more. Our guide to [choosing a PUDU cleaning robot](/blog/choosing-a-pudu-cleaning-robot) covers which model suits which floor.",
      },
      { type: "h2", text: "Test the assumptions on your own floor" },
      {
        type: "p",
        text: "The weakest number in any ROI estimate is the share of work the robot will cover. The best way to firm it up is a site assessment: we map the floor, check doors, lifts and charging points, and run the robot on your real routes. Before that, it is worth working through our [site readiness checklist](/blog/cleaning-robot-site-readiness-checklist).",
      },
      { type: "p", text: cta },
    ],
  },
  {
    slug: "choosing-a-pudu-cleaning-robot",
    title: "CC1, CC1 Pro, MT1, BG1 or SH1? How to choose a PUDU cleaning robot",
    description:
      "A plain-English comparison of PUDU's commercial cleaning robots, from the compact ET1 to the BG1 Series, and which floors and sites each one suits.",
    category: "Product guide",
    published: "2026-12-11",
    image: "/scenes/bg1-warehouse.webp",
    imageAlt: "PUDU BG1 autonomous scrubber cleaning a warehouse aisle",
    tags: ["cleaning robots", "PUDU", "product comparison"],
    body: [
      {
        type: "p",
        text: "PUDU makes several commercial cleaning robots, and the names can be confusing at first. The right choice comes down to three questions: **how big is the area**, **what is the floor made of**, and **what kind of dirt are you dealing with**. This guide walks through the range we supply across Australia and New Zealand.",
      },
      { type: "h2", text: "Quick comparison" },
      {
        type: "table",
        head: ["Model", "Best for", "Cleaning type"],
        rows: [
          ["[ET1](/products#et1)", "Smaller sites, tight aisles", "Scrub, sweep, vacuum, dust mop"],
          ["[CC1](/products#cc1)", "Mixed hard floor and carpet", "Scrub, sweep, vacuum, dust mop"],
          ["[CC1 Pro](/products#cc1-pro)", "Busy sites with spot stains", "4-in-1 plus AI spot scrubbing"],
          ["[MT1](/products#mt1)", "Large dusty or debris-heavy areas", "Sweeping, 35 L debris capacity"],
          ["[MT1 Vac](/products#mt1-vac)", "Large carpeted areas", "Vacuuming, 55 cm path"],
          ["[MT1 Max](/products#mt1-max)", "High-demand industrial sites", "Heavy-duty sweeping"],
          ["[BG1 Series](/products#bg1-series)", "2,500 to 10,000+ m² hard floors", "Large-area scrubbing"],
          ["[SH1](/products#sh1)", "Deep cleaning with an operator", "Upright scrubber dryer"],
        ],
      },
      { type: "h2", text: "Compact sites: ET1" },
      {
        type: "p",
        text: "The ET1 brings four cleaning modes (scrubbing, sweeping, vacuuming and dust mopping) into a compact body that fits through 50 cm aisles and under 60 cm tables. It scrubs with 85°C hot water and dries in one pass. It suits convenience and grocery stores, restaurants and cafés, hotel corridors and lobbies, and offices.",
      },
      { type: "h2", text: "All-rounders: CC1 and CC1 Pro" },
      {
        type: "p",
        text: "The **CC1** is the most flexible choice for mixed sites. It handles hard floors and carpets, charges and manages its own water, and produces cleaning reports. It is a common fit for retail, education, commercial buildings and public facilities, and it is the robot behind several of our [deployments](/deployments), including a pharmaceutical manufacturer and a major public museum.",
      },
      {
        type: "p",
        text: "The **CC1 Pro** adds AI perception on top: it recognises floor types and stains, spot-scrubs where needed, and monitors its own cleaning performance and components in real time. Choose it where floors get unpredictable spills and traffic, such as supermarkets, healthcare and busy campuses.",
      },
      { type: "h2", text: "Large areas: the MT1 family" },
      {
        type: "ul",
        items: [
          "**MT1** is a robotic sweeper with AI trash recognition and a 35-litre debris bin. It is built for warehouses, manufacturing floors, transport facilities and large public venues, where dust and debris matter more than wet scrubbing.",
          "**MT1 Vac** is the vacuuming version for carpets and hard floors, with a dual-fan system and a 55 cm path. Hotels, offices and education buildings with large carpeted areas are the typical fit.",
          "**MT1 Max** is the heavy-duty model for intensive cleaning across very large operational sites, such as industrial facilities, transport hubs and large-format retail.",
        ],
      },
      { type: "h2", text: "The biggest floors: BG1 Series" },
      {
        type: "p",
        text: "If you are scrubbing between 2,500 and 10,000+ m² of hard floor, the BG1 Series is built for it. The **BG1 Pro** adds extra scrubbing power for car parks and heavily soiled floors. It suits shopping centres, warehouses and factories, car parks and transport hubs, and can be deployed as a fleet.",
      },
      { type: "h2", text: "When you still want a person on the machine: SH1" },
      {
        type: "p",
        text: "The SH1 is not autonomous in the same way. It is a smart upright scrubber dryer that a cleaner operates, with high brush pressure for stubborn stains, edges and low-profile areas. It is a good partner for an autonomous robot: the robot covers open floors on a schedule while staff use the SH1 for kitchens, edges and detail work. Facility managers and contract cleaners across Australia use it this way.",
      },
      { type: "h2", text: "Still not sure?" },
      {
        type: "p",
        text: "Many sites end up with a mix, for example an MT1 for the warehouse floor and a CC1 for offices and amenities. The fastest way to decide is to see the robot on your own floor. If you are weighing up the business case, our [ROI guide](/blog/cleaning-robot-roi-calculator) shows how to run the numbers.",
      },
      { type: "p", text: cta },
    ],
  },
  {
    slug: "cleaning-robot-site-readiness-checklist",
    title: "Is your site ready for a cleaning robot? A 10-point checklist",
    description:
      "Ten things to check before deploying an autonomous cleaning robot: floors, Wi-Fi, charging, water, doors, lifts, schedules, safety and staff training.",
    category: "Operations",
    published: "2026-12-11",
    image: "/scenes/bg1-factory.webp",
    imageAlt: "PUDU BG1 autonomous scrubber working on a factory floor",
    tags: ["cleaning robots", "deployment", "facility management"],
    body: [
      {
        type: "p",
        text: "Autonomous cleaning robots work best when the site is set up for them. Most of the checks below take an hour with your facilities or cleaning supervisor, and they make the difference between a robot that runs every night and one that keeps stopping for help.",
      },
      { type: "h2", text: "1. Floor types and condition" },
      {
        type: "p",
        text: "List the floor surfaces on the route: sealed concrete, vinyl, tiles, timber, carpet. Note thresholds, ramps, expansion joints and drains. Most commercial robots handle small transitions well, but large steps or loose mats need a plan.",
      },
      { type: "h2", text: "2. How much open floor there is" },
      {
        type: "p",
        text: "Robots are most productive on open, repeatable routes. Mark the areas that are usually clear when the robot will run, and the areas that are cluttered with stock, trolleys or furniture. The clear areas are your starting map.",
      },
      { type: "h2", text: "3. When it will run" },
      {
        type: "p",
        text: "Decide whether the robot will clean during trading hours, overnight or before opening. Robots are designed to work safely around people, but fewer obstacles mean faster, more complete cleaning.",
      },
      { type: "h2", text: "4. Charging location" },
      {
        type: "p",
        text: "The robot needs a standard power point in a spot that is out of the way, reachable on its route, and not blocked overnight. If you are using a self-cleaning or water station, allow space for it too.",
      },
      { type: "h2", text: "5. Water fill and drain" },
      {
        type: "p",
        text: "Scrubbing robots need clean water in and dirty water out. A nearby tap and floor drain or cleaner's sink keeps refills quick. Some models and stations automate this; others rely on staff.",
      },
      { type: "h2", text: "6. Wi-Fi coverage" },
      {
        type: "p",
        text: "Robots use the network for scheduling, maps, alerts and cleaning reports. Check coverage along the whole route, including back-of-house areas and car parks, and ask your IT team about any device-approval rules.",
      },
      { type: "h2", text: "7. Doors, lifts and access control" },
      {
        type: "p",
        text: "Note every door on the route and whether it is automatic, held open or access-controlled. Multi-floor cleaning or delivery may need lift integration, which is worth raising early with your building manager.",
      },
      { type: "h2", text: "8. Safety and no-go zones" },
      {
        type: "p",
        text: "Identify areas the robot should never enter, such as loading docks, wet areas, escalators and stairwells. These are set as virtual walls when the site is mapped. Include the robot in your site safety induction and risk register.",
      },
      { type: "h2", text: "9. Who looks after it" },
      {
        type: "p",
        text: "Name a day-to-day owner, usually a cleaning supervisor, who empties bins, changes pads and responds to alerts. Training takes a short session, but someone has to own it.",
      },
      { type: "h2", text: "10. How you will measure success" },
      {
        type: "p",
        text: "Agree before go-live what good looks like: area cleaned per run, runs completed per week, fewer complaints, hours redeployed. Robots such as the [CC1](/products#cc1) produce cleaning reports, so you can track this from day one. Our [ROI guide](/blog/cleaning-robot-roi-calculator) helps turn it into a business case.",
      },
      { type: "h2", text: "What a site assessment covers" },
      {
        type: "p",
        text: "When ERA assesses a site, we walk the routes with you, check the items above, recommend a model (see [choosing a PUDU cleaning robot](/blog/choosing-a-pudu-cleaning-robot)), and map the floor so the robot is ready to run on a schedule.",
      },
      { type: "p", text: cta },
    ],
  },
  {
    slug: "choosing-a-delivery-robot-for-hospitality",
    title: "BellaBot Pro, KettyBot Pro or FlashBot? Choosing a delivery robot for hospitality",
    description:
      "How restaurants, hotels and hospitals choose between PUDU's BellaBot Pro, KettyBot Pro and FlashBot delivery robots, and what to plan before deployment.",
    category: "Product guide",
    published: "2026-12-11",
    image: "/scenes/flashbot-lobby.webp",
    imageAlt: "PUDU FlashBot delivery robots in a building lift lobby",
    tags: ["delivery robots", "hospitality", "PUDU"],
    body: [
      {
        type: "p",
        text: "Delivery robots take the walking out of service work. In a restaurant that means carrying plates and clearing tables; in a hotel or hospital it means taking items between floors. PUDU's three main service robots overlap a little, so here is how to tell them apart.",
      },
      { type: "h2", text: "BellaBot Pro: dining room delivery with personality" },
      {
        type: "p",
        text: "[BellaBot Pro](/products#bellabot-pro) carries multiple trays steadily through busy dining rooms, with advanced obstacle perception and several delivery and greeting modes. It also has a digital advertising display, which makes it a marketing tool as well as a runner. One of our [deployments](/deployments) used BellaBot Pro for in-store promotions in a regional supermarket.",
      },
      {
        type: "p",
        text: "**Choose it for:** restaurants, cafés, hotel dining, food courts and retail activations where guests will see and interact with the robot.",
      },
      { type: "h2", text: "KettyBot Pro: compact delivery and advertising" },
      {
        type: "p",
        text: "[KettyBot Pro](/products#kettybot-pro) is smaller, which helps in tighter venues, and puts more emphasis on its promotional display. It delivers, greets and promotes, so it suits venues that want a visible brand presence on the floor.",
      },
      {
        type: "p",
        text: "**Choose it for:** smaller restaurants, retail stores, showrooms and public venues.",
      },
      { type: "h2", text: "FlashBot: secure delivery across floors" },
      {
        type: "p",
        text: "[FlashBot](/products#flashbot) is built for buildings rather than dining rooms. It rides lifts on its own, has secure adjustable compartments, and can integrate with doors, turnstiles and phones. That makes it suitable for room-service deliveries, medication and specimen runs, and mailroom-to-desk deliveries.",
      },
      {
        type: "p",
        text: "**Choose it for:** [hotels](/industries/hospitality), [hospitals](/industries/healthcare-aged-care), [commercial office buildings](/industries/commercial-public-buildings) and residential towers.",
      },
      { type: "h2", text: "What to plan before go-live" },
      {
        type: "ul",
        items: [
          "**Routes and stations.** Where the robot loads (kitchen pass, concierge, pharmacy) and where it delivers (tables, rooms, wards).",
          "**Floor and thresholds.** Smooth paths, ramps instead of steps, and enough width between tables.",
          "**Lift and door integration** for FlashBot, agreed early with the building manager.",
          "**Wi-Fi coverage** across the whole route.",
          "**Staff workflow.** Who loads the robot, who unloads it, and how tables or rooms are assigned.",
        ],
      },
      {
        type: "p",
        text: "For more on preparing a site, our [site readiness checklist](/blog/cleaning-robot-site-readiness-checklist) was written for cleaning robots, but most of it applies to delivery robots too.",
      },
      { type: "p", text: cta },
    ],
  },
];

/** Posts that should be built: everything on previews, only non-drafts on the live site. */
export function visiblePosts(showDrafts: boolean) {
  return posts
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.published.localeCompare(a.published));
}

export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(blockWords(post.body) / 220));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
