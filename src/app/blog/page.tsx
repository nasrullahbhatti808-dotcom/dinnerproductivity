import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Dinner Productivity Blog | Planning, Meal Prep & Easier Evenings",
  description: "Practical articles about dinner planning, meal preparation, kitchen organization and calmer evening routines.",
};

export const revalidate = 60;

export default async function BlogPage() {
  let articles: any[] = [];
  if (supabase) {
    const { data } = await supabase.from("articles").select("id,title,slug,excerpt,featured_image,category,author_name,published_at").eq("status", "published").order("published_at", { ascending: false });
    articles = data || [];
  }
  return <section className="page-section"><div className="container"><div className="page-heading"><span className="eyebrow">THE DINNER PRODUCTIVITY BLOG</span><h1>Ideas for Easier, More Productive Dinners</h1><p>Practical guides for meal planning, preparation, kitchen routines and smoother weeknight cooking.</p></div>
    {articles.length ? <div className="blog-grid">{articles.map((article) => <article className="blog-card" key={article.id}>{article.featured_image && <Link href={`/blog/${article.slug}`}><img src={article.featured_image} alt={article.title} /></Link>}<div className="blog-card-body"><span className="eyebrow">{article.category || "Dinner Productivity"}</span><h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.excerpt}</p>{article.author_name && <small className="blog-author">By {article.author_name}</small>}<Link className="text-link" href={`/blog/${article.slug}`}>Read article →</Link></div></article>)}</div> : <div className="blog-empty"><h2>New articles are coming soon.</h2><p>We’re preparing practical guides to help make dinner planning and cooking easier.</p></div>}
  </div></section>;
}
