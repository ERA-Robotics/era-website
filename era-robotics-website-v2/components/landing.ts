/**
 * Content for the industry and city landing pages.
 *
 * Every deployment referenced here is one already published on /deployments.
 * No client names or street addresses are used.
 */

export type RobotRef = {
  id: string;
  name: string;
  image: string;
  kind: string;
};

/** Robots that the landing pages link to, keyed by their /products anchor. */
export const robots: Record<string, RobotRef> = {
  et1: { id: "et1", name: "ET1", image: "/products/et1.webp", kind: "Compact cleaning robot" },
  cc1: { id: "cc1", name: "CC1", image: "/products/cc1.webp", kind: "4-in-1 cleaning robot" },
  "cc1-pro": { id: "cc1-pro", name: "CC1 Pro", image: "/products/cc1-pro.webp", kind: "AI cleaning robot" },
  sh1: { id: "sh1", name: "SH1", image: "/products/sh1.webp", kind: "Smart upright scrubber" },
  mt1: { id: "mt1", name: "MT1", image: "/products/mt1.webp", kind: "Robotic sweeper" },
  "mt1-vac": { id: "mt1-vac", name: "MT1 Vac", image: "/products/mt1-vac.webp", kind: "Robotic vacuum" },
  "mt1-max": { id: "mt1-max", name: "MT1 Max", image: "/products/mt1-max.webp", kind: "Heavy-duty sweeper" },
  "bg1-series": { id: "bg1-series", name: "BG1 Series", image: "/products/bg1-series.webp", kind: "Large-area scrubber" },
  "bellabot-pro": { id: "bellabot-pro", name: "BellaBot Pro", image: "/products/bellabot-pro.webp", kind: "Service delivery robot" },
  "kettybot-pro": { id: "kettybot-pro", name: "KettyBot Pro", image: "/products/kettybot-pro.webp", kind: "Delivery and promotion robot" },
  flashbot: { id: "flashbot", name: "FlashBot", image: "/products/flashbot.webp", kind: "Secure multi-floor delivery" },
  t300: { id: "t300", name: "T300", image: "/products/t300.webp", kind: "300 kg industrial AMR" },
  "t600-series": { id: "t600-series", name: "T600 Series", image: "/products/t600-series.webp", kind: "600 kg industrial AMR" },
  mp2000: { id: "mp2000", name: "MP2000", image: "/products/mp2000.webp", kind: "Autonomous pallet robot" },
  "gt-series": { id: "gt-series", name: "GT Series", image: "/products/gt-series.webp", kind: "Robotic mower" },
  d5: { id: "d5", name: "D5 Series", image: "/products/d5.webp", kind: "Quadruped robot" },
};

export type Faq = { q: string; a: string };

export type IndustryPage = {
  slug: string;
  name: string;
  /** Short name used in links and breadcrumbs. */
  short: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  heroMuted: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  intro: string[];
  useCases: { title: string; body: string }[];
  recommended: { robot: string; why: string }[];
  /** Deployments from /deployments that fit this industry. */
  proof: { label: string; robot: string; body: string }[];
  faqs: Faq[];
  serviceTypes: string[];
};

export const industryPages: IndustryPage[] = [
  {
    slug: "hospitality",
    name: "Hotels & Hospitality",
    short: "Hospitality",
    image: "/industries/hospitality.webp",
    seoTitle: "Hotel & Restaurant Robots: Delivery & Cleaning",
    seoDescription:
      "Delivery robots and robot vacuums for hotels, restaurants, clubs and venues in Australia and NZ. BellaBot Pro, FlashBot and MT1 Vac, deployed and supported by ERA.",
    heroMuted: "Robots for hotels,",
    heroTitle: "restaurants and venues.",
    heroDescription:
      "Food-running, room-delivery and overnight cleaning robots that give front-of-house teams more time with guests.",
    introTitle: "Free your team for the guest, not the trolley.",
    intro: [
      "Hospitality runs on repetitive walking: plates from the pass to the table, dirty dishes back, amenities from housekeeping to the fourth floor, and vacuuming function rooms after midnight. These are the tasks staff find hardest to cover on a short roster, and the ones guests notice least when they are done well.",
      "ERA fits delivery and cleaning robots around how your venue already works. We map the floor, set up routes to tables, lifts and rooms, schedule cleaning for quiet hours and train your team, so the robot becomes part of service rather than a novelty.",
    ],
    useCases: [
      { title: "Food running and bussing", body: "Delivery robots carry meals out and empty plates back, so waiting staff stay on the floor taking orders and looking after guests." },
      { title: "Room and amenity delivery", body: "FlashBot rides the lift on its own and delivers towels, amenities and room-service items to the guest's door in a locked compartment." },
      { title: "Corridor and function-room vacuuming", body: "Robot vacuums clean large carpeted areas on a schedule, overnight or between events, with consistent coverage every time." },
      { title: "Lobby and back-of-house floors", body: "Compact scrubbers keep lobbies, kitchens and service corridors clean without taking a team member off other duties." },
    ],
    recommended: [
      { robot: "bellabot-pro", why: "Multi-tray food running and bussing with a friendly face and a screen for promotions." },
      { robot: "flashbot", why: "Lift-integrated room delivery with secure compartments for guest orders and amenities." },
      { robot: "mt1-vac", why: "Wide-path vacuuming for corridors, ballrooms and function spaces." },
      { robot: "et1", why: "Small enough for restaurants, cafés and lobbies, with hot-water scrubbing." },
    ],
    proof: [
      { label: "Premium hotel, Melbourne", robot: "MT1 Vac", body: "Routine autonomous vacuuming across large carpeted function areas and public corridors, planned around guests and front-of-house teams." },
    ],
    faqs: [
      { q: "Will a delivery robot work in a busy restaurant?", a: "Yes. Service robots like BellaBot Pro slow down, stop and steer around guests and staff, and we map routes during setup so they avoid tight spots and steps. Most venues start with one robot running between the pass and the busiest section." },
      { q: "Can a robot use the hotel lift?", a: "FlashBot is designed to integrate with lifts, doors and turnstiles so it can deliver to guest floors. Lift integration depends on your lift system, so we check it during the site assessment." },
      { q: "When does the cleaning happen?", a: "Usually in quiet hours. Robot vacuums and scrubbers run on schedules you set, such as overnight in corridors or straight after a function, and report what they cleaned." },
    ],
    serviceTypes: ["Hotel delivery robots", "Restaurant service robots", "Commercial robot vacuums"],
  },
  {
    slug: "healthcare-aged-care",
    name: "Healthcare & Aged Care",
    short: "Healthcare & aged care",
    image: "/industries/healthcare.webp",
    seoTitle: "Delivery & Cleaning Robots for Hospitals & Aged Care",
    seoDescription:
      "Secure delivery robots and autonomous floor cleaners for hospitals, aged care homes and clinics in Australia and NZ. FlashBot, BellaBot Pro, CC1 Pro and SH1.",
    heroMuted: "Robots for hospitals,",
    heroTitle: "aged care and clinics.",
    heroDescription:
      "Secure delivery and consistent floor cleaning that give nurses, carers and cleaners more time for the work only people can do.",
    introTitle: "More time at the bedside.",
    intro: [
      "Nurses, carers and support staff spend a surprising share of every shift walking: fetching linen, carrying meals, running specimens and supplies between wards. Cleaning teams face long corridors that must be cleaned to the same standard every day, often with fewer people than the roster needs.",
      "ERA deploys delivery robots that move items securely between floors and wards, and cleaning robots that handle routine floor care on a schedule. We plan routes around clinical areas, lifts and access control, and work with your infection-control and facilities teams before anything goes live.",
    ],
    useCases: [
      { title: "Ward and pharmacy deliveries", body: "Secure, lockable compartments move medication, specimens and supplies between floors, with lift and door integration." },
      { title: "Meal and linen runs in aged care", body: "Delivery robots carry meal trays and linen along long corridors so carers can stay with residents." },
      { title: "Corridor and common-area cleaning", body: "Autonomous scrubbers clean hard floors on a schedule and report exactly what was covered." },
      { title: "Detailed cleaning by staff", body: "Upright smart scrubbers help cleaning teams with edges, bathrooms and stains that need a person." },
    ],
    recommended: [
      { robot: "flashbot", why: "Lockable compartments, lift integration and multi-floor maps for secure deliveries." },
      { robot: "bellabot-pro", why: "Stable multi-tray delivery for dining rooms and resident meal runs." },
      { robot: "cc1-pro", why: "AI spot scrubbing and real-time cleaning reports for hard-floor corridors." },
      { robot: "sh1", why: "A staff-operated scrubber for wet areas, edges and difficult stains." },
    ],
    proof: [
      { label: "Pharmaceutical manufacturing", robot: "CC1", body: "Scheduled autonomous cleaning across corridors, operational areas and shared spaces in a highly controlled production environment." },
    ],
    faqs: [
      { q: "Are delivery robots secure enough for medication?", a: "FlashBot uses lockable compartments that open only for the right recipient, and can be set to require a PIN. We configure access rules with your team during setup." },
      { q: "Can robots work around patients and residents?", a: "Yes. They move at walking pace or slower, detect people and obstacles, and stop when needed. We map no-go zones such as treatment rooms and plan routes away from busy areas at busy times." },
      { q: "Do cleaning robots replace our cleaners?", a: "No. They take on repeatable floor cleaning in corridors and common areas so your team can focus on rooms, touch points and detailed work." },
    ],
    serviceTypes: ["Hospital delivery robots", "Aged care service robots", "Healthcare cleaning robots"],
  },
  {
    slug: "retail-shopping-centres",
    name: "Retail & Shopping Centres",
    short: "Retail & shopping centres",
    image: "/industries/retail-shopping-centres.webp",
    seoTitle: "Supermarket & Shopping Centre Cleaning Robots",
    seoDescription:
      "Autonomous floor scrubbers for supermarkets, shopping centres and car parks, plus promotional robots for stores. CC1 Pro, BG1 and KettyBot Pro across Australia and NZ.",
    heroMuted: "Robots for supermarkets,",
    heroTitle: "stores and shopping centres.",
    heroDescription:
      "Autonomous scrubbers that keep aisles, malls and car parks clean on schedule, and mobile robots that bring promotions to the shopper.",
    introTitle: "Clean floors during trading, not just after it.",
    intro: [
      "Supermarkets and shopping centres have huge hard-floor areas, long trading hours and spills that can't wait. Cleaning contracts are under constant cost pressure, and slip risk is a liability that never closes.",
      "ERA deploys cleaning robots sized to the site, from compact scrubbers for store aisles to large-area machines for mall concourses and car parks. For marketing teams, mobile robots carry offers and samples through the store and attract attention without adding work for staff.",
    ],
    useCases: [
      { title: "Aisle and checkout scrubbing", body: "AI scrubbers detect stains and spills and clean them during trading, then report coverage to the store manager." },
      { title: "Mall concourses and food courts", body: "Large-area scrubbers and sweepers cover thousands of square metres a night without an operator." },
      { title: "Car park cleaning", body: "BG1 Pro adds the scrubbing power needed for oil, tyre marks and heavy soiling in car parks." },
      { title: "In-store promotion", body: "Mobile robots with screens carry campaigns and samples to shoppers, and draw attention at the entrance." },
    ],
    recommended: [
      { robot: "cc1-pro", why: "AI spot scrubbing and real-time stain detection for supermarket aisles." },
      { robot: "bg1-series", why: "Built for 2,500 to 10,000+ m² floors, with a Pro model for car parks." },
      { robot: "mt1-max", why: "Heavy-duty sweeping for large-format retail and loading areas." },
      { robot: "kettybot-pro", why: "A moving screen for campaigns, product launches and in-store engagement." },
    ],
    proof: [
      { label: "Regional supermarket", robot: "BellaBot Pro", body: "Supported promotional activities and in-store campaigns, attracting shopper attention without adding work for store staff." },
      { label: "Contract cleaning", robot: "SH1", body: "Used by facility management and professional cleaning companies across Australia to lift daily floor-cleaning productivity." },
    ],
    faqs: [
      { q: "Can a cleaning robot run while the store is open?", a: "Yes. Robots like CC1 Pro detect shoppers, trolleys and stock, and slow down or stop around them. Many stores run them during quieter trading hours and again after close." },
      { q: "Which robot suits a shopping centre?", a: "It depends on floor area and surface. Concourses and food courts often suit the BG1 Series or MT1 family, while individual stores suit CC1 or ET1. We recommend a model after a site assessment." },
      { q: "Do you work with our cleaning contractor?", a: "Yes. Many deployments are run by the cleaning contractor, with ERA handling setup, training and support." },
    ],
    serviceTypes: ["Supermarket cleaning robots", "Shopping centre floor scrubbers", "Retail promotional robots"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    short: "Manufacturing",
    image: "/industries/manufacturing.webp",
    seoTitle: "Manufacturing Robots: AMRs & Floor Cleaning",
    seoDescription:
      "Autonomous mobile robots for material movement and robot sweepers for factory floors in Australia and NZ. T300, T600, MP2000 and MT1, deployed by ERA Robotics.",
    heroMuted: "Robots for",
    heroTitle: "manufacturing sites.",
    heroDescription:
      "Autonomous material transport between lines and stores, and robot sweepers and scrubbers that keep production floors clean and safe.",
    introTitle: "Move materials, not people.",
    intro: [
      "On many factory floors, skilled operators still push trolleys between stores, lines and dispatch, and cleaning competes with production for time and space. Every manual move is a chance for delay, damage or injury.",
      "ERA deploys autonomous mobile robots (AMRs) that carry parts, kits and racks on fixed or on-demand routes, and robot sweepers and scrubbers that keep floors clean around production. We integrate with your workflow, train operators and support the system after go-live.",
    ],
    useCases: [
      { title: "Line-side delivery", body: "AMRs carry parts and kits from stores to the line on a schedule or on call, with payloads up to 600 kg." },
      { title: "Rack and trolley transport", body: "Underride robots pick up racks and trolleys automatically, so no-one has to push them." },
      { title: "Pallet moves", body: "MP2000 moves pallets up to two tonnes floor to floor, with no reflectors or floor markings needed." },
      { title: "Production floor cleaning", body: "Industrial sweepers and scrubbers clean aisles and production halls without pulling staff off the line." },
    ],
    recommended: [
      { robot: "t300", why: "A flexible 300 kg AMR for line-side delivery and changing layouts." },
      { robot: "t600-series", why: "600 kg payload with rack recognition and VDA5050 fleet integration." },
      { robot: "mp2000", why: "Autonomous pallet handling up to 2,000 kg for stores and dispatch." },
      { robot: "mt1", why: "AI trash recognition and 35-litre capacity for large production floors." },
    ],
    proof: [
      { label: "Food manufacturing", robot: "MT1", body: "Large-area autonomous cleaning of production halls, logistics zones and warehouse connections in an active facility." },
      { label: "Pharmaceutical manufacturing", robot: "CC1", body: "Scheduled floor cleaning across operational areas and internal corridors in a controlled production environment." },
    ],
    faqs: [
      { q: "Do AMRs need floor magnets or reflectors?", a: "No. T300, T600 and MP2000 use LiDAR and vision-based navigation, so most sites need no floor tape, magnets or reflectors." },
      { q: "Can robots connect to our MES or WMS?", a: "The industrial range supports integration with production systems, and the T600 Series is VDA5050-compatible for mixed fleets. We scope integration during design." },
      { q: "How long does a deployment take?", a: "It depends on site size and integration. A single robot on a defined route can be running within weeks; multi-robot, integrated systems take longer. We give you a plan after the site assessment." },
    ],
    serviceTypes: ["Autonomous mobile robots", "Industrial delivery robots", "Industrial cleaning robots"],
  },
  {
    slug: "warehousing-logistics",
    name: "Warehousing & Logistics",
    short: "Warehousing & logistics",
    image: "/industries/warehousing-logistics.webp",
    seoTitle: "Warehouse Robots: Pallet AMRs and Floor Scrubbers",
    seoDescription:
      "Autonomous pallet robots, AMRs and robot floor scrubbers for warehouses and distribution centres in Australia and NZ. MP2000, T600, MT1 Max and BG1 from ERA.",
    heroMuted: "Robots for warehouses",
    heroTitle: "and distribution centres.",
    heroDescription:
      "Autonomous pallet handling, heavy-payload transport and large-area floor cleaning for DCs, 3PLs and e-commerce operations.",
    introTitle: "Keep goods moving around the clock.",
    intro: [
      "Warehouses and distribution centres need goods moving through every shift, but forklift drivers are hard to find and keep, and repetitive horizontal moves between dock, staging and storage tie up skilled people. Large floors also collect dust and debris that affect safety and stock.",
      "ERA deploys pallet robots and AMRs that take over repeatable moves, and large-area sweepers and scrubbers that clean between shifts. Robots map the site in minutes and work alongside people and forklifts.",
    ],
    useCases: [
      { title: "Dock-to-storage pallet moves", body: "MP2000 handles pallets up to 2,000 kg and works in 2.0 m right-angle stacking aisles." },
      { title: "Goods-to-pack transport", body: "Heavy-payload AMRs move racks and totes between storage, picking and packing." },
      { title: "Overnight floor sweeping", body: "Large sweepers collect dust and debris across racking aisles and dock areas while the floor is quiet." },
      { title: "Scrubbing large hard floors", body: "BG1 scrubs from 2,500 to over 10,000 m², including heavily soiled areas." },
    ],
    recommended: [
      { robot: "mp2000", why: "Two-tonne autonomous pallet moves with no reflectors or site retrofit." },
      { robot: "t600-series", why: "Rack and trolley transport with VDA5050 fleet integration." },
      { robot: "mt1-max", why: "Heavy-duty autonomous sweeping for racking aisles and docks." },
      { robot: "bg1-series", why: "Large-area scrubbing for DC floors and hardstands." },
    ],
    proof: [
      { label: "Food manufacturing and logistics", robot: "MT1", body: "Autonomous cleaning of large internal floors around production and logistics operations, including warehouse connections." },
    ],
    faqs: [
      { q: "Can an autonomous pallet robot work with our forklifts?", a: "Yes. MP2000 is designed to share space with people and manual forklifts. We map traffic flows during setup and set speed and priority zones." },
      { q: "What does the warehouse need to change?", a: "Usually very little. MP2000 maps a site in minutes and needs no reflectors, floor markers or retrofit. Wi-Fi coverage and pallet condition are the main things we check." },
      { q: "Do you sell robots or offer them as a service?", a: "Talk to us about what suits your operation. We scope each deployment to the site, and support it after go-live." },
    ],
    serviceTypes: ["Warehouse robots", "Autonomous pallet movers", "Warehouse floor cleaning robots"],
  },
  {
    slug: "commercial-public-buildings",
    name: "Commercial & Public Buildings",
    short: "Commercial & public buildings",
    image: "/industries/corporate-public-sector.webp",
    seoTitle: "Robots for Offices, Campuses and Public Buildings",
    seoDescription:
      "Cleaning, delivery, mowing and patrol robots for offices, universities, museums, councils and public facilities in Australia and NZ, deployed by ERA Robotics.",
    heroMuted: "Robots for offices, campuses",
    heroTitle: "and public buildings.",
    heroDescription:
      "Consistent floor care, mail and parcel delivery, grounds mowing and patrols for buildings that are open to many people every day.",
    introTitle: "Presentation standards, every single day.",
    intro: [
      "Offices, universities, museums, libraries and council buildings are judged by how they look and feel to the people who use them. They have long corridors, mixed carpet and hard floors, and foot traffic that changes through the day.",
      "ERA deploys cleaning robots that keep floors consistently presented, delivery robots that move mail and parcels between floors, and outdoor robots for grounds and perimeters. We work with facility managers and cleaning contractors to fit robots into existing contracts.",
    ],
    useCases: [
      { title: "Lobbies, corridors and common areas", body: "4-in-1 cleaning robots switch between carpet and hard floor and clean around visitors." },
      { title: "Mail and parcel delivery", body: "FlashBot takes the lift and delivers to floors and offices in secure compartments." },
      { title: "Campus and park grounds", body: "Electric robotic mowers cut and collect on schedule across campuses, parks and sports fields." },
      { title: "Patrols and inspection", body: "Quadruped robots patrol perimeters and inspect plant rooms where wheels can't go." },
    ],
    recommended: [
      { robot: "cc1", why: "Scrubbing, sweeping, vacuuming and dust mopping in one robot for mixed floors." },
      { robot: "cc1-pro", why: "Adaptive cleaning and real-time reporting for high-traffic public spaces." },
      { robot: "flashbot", why: "Lift-integrated mail, parcel and document delivery." },
      { robot: "gt-series", why: "Robotic mowing for campuses, parks and sports fields." },
    ],
    proof: [
      { label: "Public museum", robot: "CC1", body: "Routine cleaning across open visitor areas where pedestrian movement and daily conditions continually change." },
      { label: "University campus", robot: "CC1 Pro", body: "Autonomous floor care across classrooms, corridors and student common areas at a major Australian university." },
    ],
    faqs: [
      { q: "Can a robot clean both carpet and hard floors?", a: "Yes. CC1 and CC1 Pro recognise the floor type and switch between vacuuming, sweeping, scrubbing and dust mopping." },
      { q: "Will it fit with our existing cleaning contract?", a: "Usually. Many robots are run by the cleaning contractor, with ERA handling setup, training and support." },
      { q: "Do you supply robots to government and councils?", a: "Yes, we work with public-sector facilities. Contact us to discuss procurement and the documentation you need." },
    ],
    serviceTypes: ["Commercial building cleaning robots", "Office delivery robots", "Robotic mowers"],
  },
];

export type CityPage = {
  slug: string;
  name: string;
  region: string;
  regionCode: string;
  country: "AU" | "NZ";
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  localTitle: string;
  local: string[];
  sectors: { industry: string; body: string }[];
  /** Robot recommendations with a local reason. */
  robots: { robot: string; why: string }[];
  areas: string[];
  areasNote: string;
  proof?: { label: string; robot: string; body: string };
  faqs: Faq[];
};

export const cityPages: CityPage[] = [
  {
    slug: "sydney",
    name: "Sydney",
    region: "New South Wales",
    regionCode: "NSW",
    country: "AU",
    seoTitle: "Robot Cleaners & Delivery Robots in Sydney",
    seoDescription:
      "Commercial cleaning robots and delivery robots for Sydney hotels, offices, hospitals, retail and Western Sydney warehouses. Site assessment, setup and support. Call 1300 372 268.",
    heroDescription:
      "Robot cleaners, delivery robots and warehouse AMRs for Sydney businesses, from CBD towers and hotels to Western Sydney distribution centres.",
    localTitle: "Built for a city that never stops cleaning.",
    local: [
      "Sydney has Australia's largest concentration of office towers, hotels and hospitals, from the CBD and North Sydney to Parramatta and Macquarie Park. These buildings are cleaned every night to a high standard, and contractors are under constant pressure on labour cost and staff availability.",
      "West of the city, the logistics corridor through Eastern Creek, Wetherill Park and Moorebank, and the new Aerotropolis around Western Sydney's airport, are home to some of the country's largest distribution centres. Those sites need goods moving across every shift.",
      "ERA works with Sydney facility managers, hotels, cleaning contractors and logistics operators to assess sites, choose the right robot and commission it on site.",
    ],
    sectors: [
      { industry: "commercial-public-buildings", body: "Office towers, universities and cultural venues use cleaning robots for consistent overnight floor care across carpet and hard floors." },
      { industry: "hospitality", body: "CBD and harbourside hotels and restaurants use delivery robots for food running and room service, and robot vacuums for function spaces." },
      { industry: "warehousing-logistics", body: "Western Sydney DCs use pallet robots and AMRs for repeatable moves, and large sweepers for racking aisles." },
    ],
    robots: [
      { robot: "cc1-pro", why: "AI scrubbing with real-time cleaning reports for Sydney offices, retail and public buildings." },
      { robot: "bellabot-pro", why: "Food running for busy CBD restaurants, clubs and hotel dining rooms." },
      { robot: "flashbot", why: "Lift-integrated delivery for high-rise hotels, offices and hospitals." },
      { robot: "mp2000", why: "Autonomous pallet moves for Western Sydney distribution centres." },
    ],
    areas: ["Sydney CBD", "North Sydney", "Parramatta", "Macquarie Park", "Western Sydney", "Inner West", "Eastern Suburbs", "Sutherland Shire", "Northern Beaches", "Central Coast"],
    areasNote: "We work with sites across Greater Sydney. For regional NSW, contact us to discuss your site.",
    faqs: [
      { q: "How much does a robot cleaner cost in Sydney?", a: "It depends on the model, floor area and how the robot is supplied. After a short site assessment we recommend a model and give you a clear quote. Call 1300 372 268 to start." },
      { q: "Can I see a cleaning or delivery robot before buying?", a: "Yes. Contact us to arrange a demonstration or a site assessment at your Sydney site, so you can see how the robot handles your floors and layout." },
      { q: "Who supports the robot after it's installed?", a: "ERA does. We commission the robot on site, train your team and provide ongoing technical support and performance reviews." },
    ],
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    region: "Victoria",
    regionCode: "VIC",
    country: "AU",
    seoTitle: "Cleaning & Delivery Robots in Melbourne",
    seoDescription:
      "Robot cleaners, robot vacuums and delivery robots for Melbourne hotels, hospitals, campuses, factories and warehouses. Local setup and support from ERA Robotics.",
    heroDescription:
      "Cleaning robots, delivery robots and industrial AMRs for Melbourne hotels, campuses, hospitals and the factories and warehouses of the west and south-east.",
    localTitle: "From laneway hospitality to the western logistics belt.",
    local: [
      "Melbourne's hospitality and events sector is one of the busiest in the country. Hotels, convention spaces and restaurants across the CBD, Southbank and Docklands rely on large teams to keep carpets, corridors and function rooms presentable around the clock. ERA has already deployed an MT1 Vac in a premium Melbourne hotel for this kind of work.",
      "The city is also home to major university and hospital precincts, such as Parkville, and to much of Australia's manufacturing and warehousing, concentrated in the western suburbs around Truganina, Derrimut and Laverton North and in the south-east around Dandenong.",
      "ERA helps Melbourne operators match the robot to the job, from carpet vacuuming in a ballroom to pallet moves in a DC.",
    ],
    sectors: [
      { industry: "hospitality", body: "Hotels and venues use robot vacuums for function areas and corridors, and delivery robots for food running and room service." },
      { industry: "healthcare-aged-care", body: "Hospitals and aged care homes use secure delivery robots and scheduled floor cleaning to give carers more time with patients." },
      { industry: "manufacturing", body: "Factories in the west and south-east use AMRs for line-side delivery and sweepers for production floors." },
    ],
    robots: [
      { robot: "mt1-vac", why: "The robot vacuum already working in a premium Melbourne hotel, for carpeted corridors and function rooms." },
      { robot: "bellabot-pro", why: "Food running and bussing for restaurants, cafés and hotel dining." },
      { robot: "t300", why: "Flexible line-side delivery for Melbourne manufacturers." },
      { robot: "mt1", why: "Large-area sweeping for factories and warehouses in the western suburbs." },
    ],
    areas: ["Melbourne CBD", "Southbank & Docklands", "Parkville", "Western suburbs", "Truganina & Derrimut", "Laverton North", "Dandenong", "Eastern suburbs", "Tullamarine", "Geelong"],
    areasNote: "We work with sites across Greater Melbourne. For regional Victoria, contact us to discuss your site.",
    proof: { label: "Premium hotel, Melbourne", robot: "MT1 Vac", body: "Autonomous vacuuming across large carpeted function areas and public corridors, designed around the guest experience." },
    faqs: [
      { q: "Do you have robots working in Melbourne already?", a: "Yes. An MT1 Vac is deployed in a premium Melbourne hotel, vacuuming large carpeted function areas and public corridors. Customer names are shared privately where approved." },
      { q: "Can a robot vacuum handle hotel carpet?", a: "Yes. MT1 Vac recognises carpet and hard floors and has a 55 cm vacuuming path, which suits corridors, ballrooms and function rooms." },
      { q: "How do I get a quote in Melbourne?", a: "Call 1300 372 268 or send us an enquiry. We start with a site assessment, then recommend a robot and give you a quote." },
    ],
  },
  {
    slug: "brisbane",
    name: "Brisbane",
    region: "Queensland",
    regionCode: "QLD",
    country: "AU",
    seoTitle: "Robot Cleaners & Delivery Robots Brisbane",
    seoDescription:
      "Cleaning robots, delivery robots and warehouse AMRs for Brisbane and South East Queensland: hotels, shopping centres, hospitals and logistics hubs. Call 1300 372 268.",
    heroDescription:
      "Robot cleaners, delivery robots and warehouse automation for Brisbane and South East Queensland, built for a fast-growing region.",
    localTitle: "A growing region, ahead of 2032.",
    local: [
      "South East Queensland is one of Australia's fastest-growing regions, and Brisbane is preparing to host the 2032 Olympic and Paralympic Games. Hotels, venues, shopping centres and transport hubs are expanding, and the people needed to clean and service them are in high demand.",
      "Brisbane's subtropical climate brings humid summers and heavy storms, and wet floors at entrances and in car parks are a constant slip risk. Scrubber-dryer robots that scrub and dry in one pass help keep those floors safe.",
      "Freight moves through the Port of Brisbane and the Australia TradeCoast precinct, and along the south-west logistics corridor towards Ipswich and Logan, where distribution centres run around the clock. ERA helps Brisbane operators automate both cleaning and material movement.",
    ],
    sectors: [
      { industry: "retail-shopping-centres", body: "Shopping centres and supermarkets use large-area scrubbers for malls, food courts and car parks, especially after storms." },
      { industry: "hospitality", body: "Hotels, clubs and venues use delivery robots and robot vacuums to keep service consistent with tight rosters." },
      { industry: "warehousing-logistics", body: "TradeCoast and south-west corridor DCs use pallet robots and AMRs for dock-to-storage moves." },
    ],
    robots: [
      { robot: "bg1-series", why: "Large-area scrubbing for shopping centre concourses and storm-soaked car parks." },
      { robot: "cc1-pro", why: "Scrubs and dries in one pass, keeping entrances and aisles safe in wet weather." },
      { robot: "kettybot-pro", why: "Delivery and promotions for Brisbane restaurants, clubs and retail." },
      { robot: "mp2000", why: "Autonomous pallet handling for TradeCoast and south-west corridor warehouses." },
    ],
    areas: ["Brisbane CBD", "Fortitude Valley", "South Brisbane", "Australia TradeCoast", "Brisbane Airport", "Ipswich", "Logan", "Moreton Bay", "Gold Coast", "Sunshine Coast"],
    areasNote: "We work with sites across Brisbane and South East Queensland. For regional Queensland, contact us to discuss your site.",
    faqs: [
      { q: "Do robot cleaners handle wet and humid conditions?", a: "Scrubber-dryer robots such as CC1 Pro scrub and vacuum up water in the same pass, leaving floors dry. We plan routes and schedules so entrances are cleaned after heavy rain." },
      { q: "Do you cover the Gold Coast and Sunshine Coast?", a: "Contact us with your site location. We work with sites across South East Queensland and will confirm setup and support arrangements for your area." },
      { q: "How do I start?", a: "Call 1300 372 268 or send an enquiry. We assess your site, recommend a robot and give you a clear plan and quote." },
    ],
  },
  {
    slug: "adelaide",
    name: "Adelaide",
    region: "South Australia",
    regionCode: "SA",
    country: "AU",
    seoTitle: "Commercial Cleaning & Delivery Robots Adelaide",
    seoDescription:
      "Cleaning robots, delivery robots and industrial AMRs for Adelaide manufacturers, food and wine producers, hospitals and aged care. Site assessment and setup by ERA.",
    heroDescription:
      "Cleaning, delivery and industrial robots for Adelaide's advanced manufacturing, food and beverage, health and aged care operators.",
    localTitle: "Advanced manufacturing meets practical robotics.",
    local: [
      "Adelaide has positioned itself around advanced manufacturing and defence, with major industrial precincts in the north and west, and a strong food, beverage and wine processing sector that stretches out to the Barossa and McLaren Vale.",
      "The city also has a large health and aged care workforce, anchored by the BioMed City precinct on North Terrace, and South Australia has one of the oldest populations of any Australian state. Aged care operators face growing demand and tight staffing.",
      "For Adelaide operators, a robot that takes over repetitive walking, carrying or floor cleaning lets a smaller team do more. ERA helps you choose the right system and fit it to your site.",
    ],
    sectors: [
      { industry: "manufacturing", body: "Manufacturers use AMRs for line-side delivery and robot sweepers to keep production floors clean and safe." },
      { industry: "healthcare-aged-care", body: "Hospitals and aged care homes use delivery robots for meals and linen, and cleaning robots for long corridors." },
      { industry: "warehousing-logistics", body: "Food and beverage producers and distributors use pallet robots and sweepers in storage and dispatch areas." },
    ],
    robots: [
      { robot: "t600-series", why: "Heavy-payload transport for advanced manufacturing and production logistics." },
      { robot: "mt1", why: "Large-area sweeping for food production halls and warehouses." },
      { robot: "bellabot-pro", why: "Meal and linen runs for Adelaide aged care homes." },
      { robot: "cc1", why: "Everyday floor care for hospitals, offices and public buildings." },
    ],
    areas: ["Adelaide CBD", "North Terrace", "Northern Adelaide", "Western Adelaide", "Port Adelaide", "Southern Adelaide", "Adelaide Hills", "Barossa", "McLaren Vale"],
    areasNote: "We work with sites across Greater Adelaide. For regional South Australia, contact us to discuss your site.",
    faqs: [
      { q: "Can a robot work in a food production facility?", a: "Yes. ERA has deployed an MT1 robot sweeper in a large food manufacturing environment to clean production halls and logistics zones. We check hygiene, wash-down and traffic requirements during the site assessment." },
      { q: "Are robots practical for a smaller aged care home?", a: "Often, yes. One delivery robot running meals and linen can save carers a lot of walking each shift. We assess layout, floors and lifts before recommending anything." },
      { q: "How do I get started in Adelaide?", a: "Call 1300 372 268 or send an enquiry, and we'll arrange a site assessment." },
    ],
  },
  {
    slug: "perth",
    name: "Perth",
    region: "Western Australia",
    regionCode: "WA",
    country: "AU",
    seoTitle: "Robot Cleaners & Warehouse Robots in Perth",
    seoDescription:
      "Commercial cleaning robots, delivery robots and warehouse AMRs for Perth businesses, from CBD hotels to Kewdale and Kwinana. Site assessment and setup. Call 1300 372 268.",
    heroDescription:
      "Robot cleaners, delivery robots and warehouse automation for Perth, where competition for workers from the resources sector makes every shift harder to fill.",
    localTitle: "When the mines compete for your staff.",
    local: [
      "Western Australia's resources sector pays well and recruits widely, and Perth's cleaning, hospitality and logistics businesses feel it. Keeping rosters full for night cleaning, food running or forklift shifts is a constant challenge.",
      "Perth's logistics and industrial activity is concentrated around Kewdale, Welshpool and Perth Airport, with heavy industry and port activity at Kwinana and Fremantle. Many of these sites run large floors and long shifts.",
      "Perth is also a long way from the east coast, so the robot needs to be set up properly the first time and supported by people who understand the site. ERA plans each Perth deployment with that in mind.",
    ],
    sectors: [
      { industry: "warehousing-logistics", body: "Kewdale, Welshpool and airport-precinct DCs use pallet robots and sweepers to cover shifts that are hard to staff." },
      { industry: "hospitality", body: "Hotels, casinos and restaurants use delivery robots and robot vacuums to keep service consistent." },
      { industry: "retail-shopping-centres", body: "Shopping centres and supermarkets use autonomous scrubbers for malls, aisles and car parks." },
    ],
    robots: [
      { robot: "mp2000", why: "Two-tonne pallet moves when forklift drivers are hard to find." },
      { robot: "mt1-max", why: "Heavy-duty sweeping for industrial and warehouse floors." },
      { robot: "bellabot-pro", why: "Food running for hotels, restaurants and clubs with tight rosters." },
      { robot: "bg1-series", why: "Large-area scrubbing for shopping centres and car parks." },
    ],
    areas: ["Perth CBD", "Kewdale", "Welshpool", "Perth Airport precinct", "Canning Vale", "Malaga", "Osborne Park", "Fremantle", "Kwinana", "Joondalup"],
    areasNote: "We work with sites across the Perth metropolitan area. For regional WA, contact us to discuss your site.",
    faqs: [
      { q: "Do you support robots in Perth?", a: "Yes. ERA deploys and supports robots across Australia, including Perth. We plan setup, training and ongoing support before the robot arrives on site." },
      { q: "Can robots help with staff shortages?", a: "Robots take on repetitive tasks such as floor cleaning, food running and pallet moves, so the staff you have can focus on work that needs a person." },
      { q: "How do I get a quote?", a: "Call 1300 372 268 or send an enquiry. We start with a site assessment and then recommend a robot and give you a quote." },
    ],
  },
  {
    slug: "auckland",
    name: "Auckland",
    region: "Auckland",
    regionCode: "AUK",
    country: "NZ",
    seoTitle: "Cleaning & Delivery Robots in Auckland, NZ",
    seoDescription:
      "Commercial cleaning robots, delivery robots and warehouse AMRs for Auckland hotels, hospitals, retail and logistics. ERA Robotics deploys and supports robots across New Zealand.",
    heroDescription:
      "Robot cleaners, delivery robots and warehouse automation for Auckland businesses, deployed and supported by ERA across New Zealand.",
    localTitle: "New Zealand's gateway for visitors and freight.",
    local: [
      "Auckland is New Zealand's largest city and its main gateway for visitors and freight. Hotels, restaurants and venues across the CBD, Viaduct and Wynyard Quarter serve a busy tourism and events calendar, and hospitality employers have struggled to fill roles in recent years.",
      "Much of the country's import, warehousing and distribution activity runs through Auckland, around the Ports of Auckland, Penrose, East Tāmaki, Wiri and the Auckland Airport precinct. These sites need goods moving and floors clean across long shifts.",
      "ERA brings the same assessment, setup, training and support to New Zealand sites as we do in Australia.",
    ],
    sectors: [
      { industry: "hospitality", body: "Hotels and restaurants use delivery robots for food running and room service, and robot vacuums for corridors and function rooms." },
      { industry: "warehousing-logistics", body: "Distribution centres around Penrose, East Tāmaki and Wiri use pallet robots and AMRs for repeatable moves." },
      { industry: "healthcare-aged-care", body: "Hospitals and aged care facilities use secure delivery robots and scheduled floor cleaning." },
    ],
    robots: [
      { robot: "bellabot-pro", why: "Food running and bussing for Auckland restaurants and hotels." },
      { robot: "flashbot", why: "Lift-integrated room delivery for CBD hotels and apartment buildings." },
      { robot: "cc1-pro", why: "AI floor scrubbing for retail, offices and public buildings." },
      { robot: "mp2000", why: "Autonomous pallet moves for South Auckland distribution centres." },
    ],
    areas: ["Auckland CBD", "Viaduct & Wynyard Quarter", "Penrose", "East Tāmaki", "Wiri & Manukau", "Auckland Airport", "North Shore", "West Auckland"],
    areasNote: "We work with sites across Auckland and New Zealand. Email hello@erarobotics.ai with your site location.",
    faqs: [
      { q: "Does ERA Robotics work in New Zealand?", a: "Yes. ERA deploys commercial robots across Australia and New Zealand, including site assessment, setup, training and ongoing support." },
      { q: "How do I contact ERA from New Zealand?", a: "Email hello@erarobotics.ai with your site and what you'd like to automate, and we'll arrange a call. Our 1300 number works from within Australia only." },
      { q: "Which robots are popular for Auckland hospitality?", a: "Delivery robots such as BellaBot Pro for food running, FlashBot for hotel room delivery, and robot vacuums for corridors and function rooms." },
    ],
  },
];

export function getIndustry(slug: string) {
  return industryPages.find((industry) => industry.slug === slug);
}

export function getCity(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}
