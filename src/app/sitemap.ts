import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://arablaq.media";
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/#work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/#services`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/#feed`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/#watch`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/#story`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/#contact`, lastModified, changeFrequency: "yearly", priority: 0.9 },
  ];
}
