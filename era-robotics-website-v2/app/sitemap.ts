import type { MetadataRoute } from "next";
import { visiblePosts } from "@/components/blog";
import { deployments } from "@/components/caseStudies";
import { cityPages, industryPages } from "@/components/landing";

export const dynamic = "force-static";

const baseUrl = "https://erarobotics.ai";

// Set at build time, so every deploy tells search engines the pages were refreshed.
const lastModified = new Date();
const legalUpdated = new Date("2026-07-22");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/products`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/deployments`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    // Only published content: drafts are noindex and never listed.
    ...visiblePosts(false).map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...deployments
      .filter((d) => d.caseStudy)
      .map((d) => ({
        url: `${baseUrl}/deployments/${d.slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    { url: `${baseUrl}/industries`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...industryPages.map((industry) => ({
      url: `${baseUrl}/industries/${industry.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/locations`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...cityPages.map((city) => ({
      url: `${baseUrl}/locations/${city.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: legalUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];
}
