import type { MetadataRoute } from "next";
import { practiceAreas } from "@/data/practiceAreas";
import { lawyers } from "@/data/lawyers";
import { articles } from "@/data/articles";

const baseUrl = "https://www.emirateselitelegal.ae";

const staticRoutes = [
  "",
  "/about",
  "/practice-areas",
  "/lawyers",
  "/case-results",
  "/testimonials",
  "/news-insights",
  "/faq",
  "/careers",
  "/contact",
  "/book-consultation",
  "/privacy-policy",
  "/terms-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...practiceAreas.map((area) => ({
      url: `${baseUrl}/practice-areas/${area.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...lawyers.map((lawyer) => ({
      url: `${baseUrl}/lawyers/${lawyer.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/news-insights/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
