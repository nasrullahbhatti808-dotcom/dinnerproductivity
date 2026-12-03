import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

async function getArticle(slug: string) {
  if (!supabase) return null;
  const { data } = await supabase.from("articles").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seo_title || article.title,
    description: article.meta_description || article.excerpt || "Read practical dinner productivity advice.",
    openGraph: { title: article.seo_title || article.title, description: article.meta_description || article.excerpt || "", images: article.featured_image ? [article.featured_image] : [] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  return <article className="page-section"><div className="container article-container"><Link className="text-link" href="/blog">← Back to Blog</Link><header className="article-header"><span className="eyebrow">{article.category || "Dinner Productivity"}</span><h1>{article.title}</h1>{article.excerpt && <p className="article-excerpt">{article.excerpt}</p>}{article.author_name && <p className="article-author">By {article.author_name}</p>}{article.published_at && <time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>}</header>{article.featured_image && <img className="article-featured-image" src={article.featured_image} alt={article.title} /> }<div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} /></div></article>;
}
