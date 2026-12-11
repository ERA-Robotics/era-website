import type { LineArtType } from "@/components/LineArt";

export type Capability = {
  id: string;
  status: "Current capability" | "Developing capability";
  title: string;
  description: string;
  href: string;
  art: LineArtType;
};

export const capabilities: Capability[] = [
  {
    id: "commercial-robotics",
    status: "Current capability",
    title: "Commercial Robotics",
    description:
      "Autonomous cleaning, service and item delivery, and industrial material-movement systems for real operating environments.",
    href: "/solutions#commercial-robotics",
    art: "robotics",
  },
  {
    id: "deployment-integration",
    status: "Current capability",
    title: "Deployment & Integration",
    description:
      "Site assessment, workflow design, mapping, commissioning, training and ongoing local support.",
    href: "/solutions#deployment-integration",
    art: "integration",
  },
  {
    id: "physical-ai",
    status: "Developing capability",
    title: "Physical AI",
    description:
      "Connecting perception, intelligence and physical action to enable more adaptive robotic operations.",
    href: "/solutions#physical-ai",
    art: "physical-ai",
  },
  {
    id: "edge-intelligence",
    status: "Developing capability",
    title: "Edge Intelligence",
    description:
      "Processing operational data closer to the environment for faster, more resilient robotic decision-making.",
    href: "/solutions#edge-intelligence",
    art: "edge",
  },
  {
    id: "computer-vision",
    status: "Developing capability",
    title: "Computer Vision",
    description:
      "Visual perception capabilities for environmental awareness, detection and operational intelligence.",
    href: "/solutions#computer-vision",
    art: "vision",
  },
];

export const featuredIndustries = [
  {
    title: "Retail & Supermarkets",
    body: "Autonomous cleaning and service robotics for complex, high-traffic customer environments.",
    href: "/industries#retail",
    image: "/industries/retail-shopping-centres.png",
  },
  {
    title: "Healthcare & Aged Care",
    body: "Cleaning and operational support for hospitals, aged care facilities and clinical environments.",
    href: "/industries#healthcare",
    image: "/industries/healthcare.png",
  },
  {
    title: "Hotels & Hospitality",
    body: "Robotic systems supporting cleaning, service delivery and consistent guest experiences.",
    href: "/industries#hospitality",
    image: "/industries/hospitality.png",
  },
  {
    title: "Warehousing & Storage",
    body: "Autonomous movement, cleaning and operational support across large logistics environments.",
    href: "/industries#warehousing",
    image: "/industries/warehousing-logistics.png",
  },
  {
    title: "Manufacturing",
    body: "Robotics supporting safer workflows, repeatable processes and more efficient facilities.",
    href: "/industries#manufacturing",
    image: "/industries/manufacturing.png",
  },
  {
    title: "Commercial Property",
    body: "Scalable robotic operations for offices, public buildings and commercial facilities.",
    href: "/industries#commercial-property",
    image: "/industries/corporate-public-sector.png",
  },
];

export const featuredProducts = [
  { id: "cc1", name: "CC1", category: "Cleaning", body: "Four cleaning modes in one autonomous platform.", image: "/products/cc1.png" },
  { id: "cc1-pro", name: "CC1 Pro", category: "Cleaning", body: "AI-powered cleaning that responds in real time.", image: "/products/cc1-pro.png" },
  { id: "mt1", name: "MT1", category: "Cleaning", body: "Large-scale autonomous sweeping for demanding venues.", image: "/products/mt1.png" },
  { id: "bellabot-pro", name: "BellaBot Pro", category: "Service", body: "Service delivery designed around the customer experience.", image: "/products/bellabot-pro.png" },
  { id: "flashbot", name: "FlashBot", category: "Service", body: "Secure delivery across floors, doors and destinations.", image: "/products/flashbot.png" },
  { id: "t300", name: "T300", category: "Industrial", body: "Flexible material movement for changing operations.", image: "/products/t300.png" },
];
