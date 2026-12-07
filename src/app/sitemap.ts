import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://dinnerproductivity.com";
  const pages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about-us`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/productivity-recipes`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact-us`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/write-for-us`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];
  if (supabase) {
    const { data } = await supabase.from("articles").select("slug,updated_at").eq("status", "published");
    for (const article of data || []) {
      pages.push({ url: `${base}/blog/${article.slug}`, lastModified: article.updated_at ? new Date(article.updated_at) : undefined, changeFrequency: "monthly", priority: 0.7 });
    }
  }
  return pages;
}
