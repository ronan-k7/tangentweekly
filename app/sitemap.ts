import type { MetadataRoute } from "next";
import { TEAM_MEMBERS } from "@/lib/data";

import businessArticles from "@/public/data/business.json";
import entertainmentArticles from "@/public/data/entertainment.json";
import technologyArticles from "@/public/data/technology.json";
import politicsArticles from "@/public/data/politics.json";
import usArticles from "@/public/data/us.json";
import worldArticles from "@/public/data/world.json";
import puertoricoArticles from "@/public/data/puertorico.json";
import bancreditoArticles from "@/public/data/bancredito.json";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tangentweekly.com").replace(/\/$/, "");

function parseArticleDate(dateStr?: string): Date {
  if (!dateStr) return new Date();
  const normalized = dateStr.replace(/\./g, "").trim();
  const ts = Date.parse(normalized);
  return Number.isNaN(ts) ? new Date() : new Date(ts);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    ...[
      "business",
      "entertainment",
      "technology",
      "politics",
      "us",
      "world",
      "puertorico",
      "bancredito",
    ].map((cat) => ({
      url: `${BASE_URL}/${cat}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...[
      "about-us",
      "our-team",
      "ownership-and-funding",
      "editorial-policy",
      "contact",
      "source-methodology",
      "right-of-reply-policy",
      "advertising-and-sponsored-policy",
      "faq",
      "terms-and-conditions",
      "privacy-policy",
      "legal",
    ].map((page) => ({
      url: `${BASE_URL}/${page}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...TEAM_MEMBERS.map((member) => ({
      url: `${BASE_URL}/author/${member.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];

  const categorySources: Array<{ categorySlug: string; items: Array<{ slug: string; date?: string }> }> = [
    { categorySlug: "business", items: businessArticles },
    { categorySlug: "entertainment", items: entertainmentArticles },
    { categorySlug: "technology", items: technologyArticles },
    { categorySlug: "politics", items: politicsArticles },
    { categorySlug: "us", items: usArticles },
    { categorySlug: "world", items: worldArticles },
    { categorySlug: "puertorico", items: puertoricoArticles },
    { categorySlug: "bancredito", items: bancreditoArticles },
  ];

  const seenUrls = new Set<string>();
  const articleRoutes: MetadataRoute.Sitemap = [];

  for (const { categorySlug, items } of categorySources) {
    for (const item of items) {
      if (!item?.slug) continue;
      const url = `${BASE_URL}/${categorySlug}/${item.slug}`;
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);
      articleRoutes.push({
        url,
        lastModified: parseArticleDate(item.date),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  // Dedicated Blanche / Herrera Velutini feature route
  const blancheUrl = `${BASE_URL}/business/blanche-denial-julio-herrera-velutini-media-narrative`;
  if (!seenUrls.has(blancheUrl)) {
    articleRoutes.push({
      url: blancheUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return [...staticRoutes, ...articleRoutes];
}
