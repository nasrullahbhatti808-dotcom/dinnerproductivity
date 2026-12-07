"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type ArticleStatus = "draft" | "published";
type Article = {
  id: string; title: string; slug: string; excerpt: string | null; content: string;
  featured_image: string | null; category: string | null; category_id: string | null;
  author_id: string | null; author_name: string | null; tags: string[] | null;
  seo_title: string | null; meta_description: string | null; focus_keyword: string | null;
  status: ArticleStatus; published_at: string | null; updated_at: string;
};
type Category = { id: string; name: string; slug: string; description: string | null; is_active: boolean };
type Author = { id: string; name: string; slug: string; bio: string | null; avatar_url: string | null; website: string | null; is_active: boolean };

const blankArticle = { title: "", slug: "", excerpt: "", content: "", featured_image: "", category_id: "", author_id: "", tags: "", seo_title: "", meta_description: "", focus_keyword: "" };
const blankCategory = { name: "", slug: "", description: "", is_active: true };
const blankAuthor = { name: "", slug: "", bio: "", avatar_url: "", website: "", is_active: true };

function makeSlug(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function CmsDashboard() {
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminAccess, setAdminAccess] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [article, setArticle] = useState({ ...blankArticle });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [view, setView] = useState<"all" | ArticleStatus>("all");
  const [section, setSection] = useState<"articles" | "categories" | "authors">("articles");
  const [categoryForm, setCategoryForm] = useState({ ...blankCategory });
  const [categoryEditingId, setCategoryEditingId] = useState<string | null>(null);
  const [authorForm, setAuthorForm] = useState({ ...blankAuthor });
  const [authorEditingId, setAuthorEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthLoading(false); });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) { setAdminAccess(null); return; }
    supabase.from("cms_admins").select("user_id").eq("user_id", session.user.id).maybeSingle().then(({ data, error }) => {
      setAdminAccess(Boolean(data));
      if (error) setMessage(error.message);
      if (data) void loadAll();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  async function loadAll() {
    if (!supabase) return;
    const [articleResult, categoryResult, authorResult] = await Promise.all([
      supabase.from("articles").select("*").order("updated_at", { ascending: false }),
      supabase.from("categories").select("*").order("name"),
      supabase.from("authors").select("*").order("name"),
    ]);
    if (articleResult.error) setMessage(articleResult.error.message); else setArticles((articleResult.data || []) as Article[]);
    if (categoryResult.error) setMessage(categoryResult.error.message); else setCategories((categoryResult.data || []) as Category[]);
    if (authorResult.error) setMessage(authorResult.error.message); else setAuthors((authorResult.data || []) as Author[]);
  }

  async function signIn(event: FormEvent) {
    event.preventDefault(); if (!supabase) return;
    setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false); if (error) setMessage(error.message);
  }

  function startNew() {
    setArticle({ ...blankArticle }); setEditingId(null); setPreview(false); setMessage("");
    if (editorRef.current) editorRef.current.innerHTML = "";
    setSection("articles");
  }

  function editArticle(item: Article) {
    setArticle({ title: item.title, slug: item.slug, excerpt: item.excerpt || "", content: item.content || "", featured_image: item.featured_image || "", category_id: item.category_id || categories.find((c) => c.name === item.category)?.id || "", author_id: item.author_id || "", tags: (item.tags || []).join(", "), seo_title: item.seo_title || "", meta_description: item.meta_description || "", focus_keyword: item.focus_keyword || "" });
    setEditingId(item.id); setPreview(false); setMessage(""); setSection("articles");
    window.setTimeout(() => { if (editorRef.current) editorRef.current.innerHTML = item.content || ""; }, 0);
  }

  async function uploadFeaturedImage(file?: File) {
    if (!file || !supabase) return;
    if (file.size > 5 * 1024 * 1024) { setMessage("Please choose an image smaller than 5 MB."); return; }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setMessage("Please use a JPG, PNG or WebP image."); return; }
    setBusy(true); setMessage("");
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from("article-images").upload(path, file, { upsert: false });
    if (error) setMessage(`Image upload failed: ${error.message}`);
    else { const { data } = supabase.storage.from("article-images").getPublicUrl(path); setArticle((old) => ({ ...old, featured_image: data.publicUrl })); setMessage("Featured image uploaded."); }
    setBusy(false);
  }

  async function saveArticle(nextStatus: ArticleStatus) {
    if (!supabase) return;
    const content = editorRef.current?.innerHTML || article.content;
    if (!article.title.trim()) { setMessage("Please add an article title."); return; }
    if (!makeSlug(article.slug)) { setMessage("Please add a valid URL slug."); return; }
    if (!content.trim() || content === "<br>") { setMessage("Please write your article content."); return; }
    const selectedCategory = categories.find((item) => item.id === article.category_id);
    const selectedAuthor = authors.find((item) => item.id === article.author_id);
    setBusy(true); setMessage("");
    const payload = {
      title: article.title.trim(), slug: makeSlug(article.slug), excerpt: article.excerpt,
      content, featured_image: article.featured_image || null,
      category: selectedCategory?.name || null, category_id: selectedCategory?.id || null,
      author_id: selectedAuthor?.id || null, author_name: selectedAuthor?.name || null,
      tags: article.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      seo_title: article.seo_title || article.title, meta_description: article.meta_description,
      focus_keyword: article.focus_keyword, status: nextStatus,
      published_at: nextStatus === "published" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };
    const result = editingId
      ? await supabase.from("articles").update(payload).eq("id", editingId)
      : await supabase.from("articles").insert(payload).select("id").single();
    setBusy(false);
    if (result.error) { setMessage(result.error.message); return; }
    if (!editingId && result.data?.id) setEditingId(result.data.id);
    setMessage(nextStatus === "published" ? "Article published successfully." : "Draft saved successfully.");
    await loadAll();
  }

  async function deleteArticle(item: Article) {
    if (!supabase || !window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    const { error } = await supabase.from("articles").delete().eq("id", item.id);
    if (error) setMessage(error.message); else { setMessage("Article deleted."); if (editingId === item.id) startNew(); await loadAll(); }
  }

  async function saveCategory(event: FormEvent) {
    event.preventDefault(); if (!supabase) return;
    const payload = { name: categoryForm.name.trim(), slug: makeSlug(categoryForm.slug || categoryForm.name), description: categoryForm.description.trim() || null, is_active: categoryForm.is_active };
    if (!payload.name || !payload.slug) { setMessage("Category name is required."); return; }
    setBusy(true); setMessage("");
    const result = categoryEditingId ? await supabase.from("categories").update(payload).eq("id", categoryEditingId) : await supabase.from("categories").insert(payload);
    setBusy(false);
    if (result.error) setMessage(result.error.message); else { setMessage(categoryEditingId ? "Category updated." : "Category added."); setCategoryForm({ ...blankCategory }); setCategoryEditingId(null); await loadAll(); }
  }

  async function deleteCategory(item: Category) {
    if (!supabase || !window.confirm(`Delete category “${item.name}”? Existing articles will keep their saved category label.`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", item.id);
    if (error) setMessage(error.message); else { setMessage("Category deleted."); if (article.category_id === item.id) setArticle((old) => ({ ...old, category_id: "" })); await loadAll(); }
  }

  async function saveAuthor(event: FormEvent) {
    event.preventDefault(); if (!supabase) return;
    const payload = { name: authorForm.name.trim(), slug: makeSlug(authorForm.slug || authorForm.name), bio: authorForm.bio.trim() || null, avatar_url: authorForm.avatar_url.trim() || null, website: authorForm.website.trim() || null, is_active: authorForm.is_active };
    if (!payload.name || !payload.slug) { setMessage("Author name is required."); return; }
    setBusy(true); setMessage("");
    const result = authorEditingId ? await supabase.from("authors").update(payload).eq("id", authorEditingId) : await supabase.from("authors").insert(payload);
    setBusy(false);
    if (result.error) setMessage(result.error.message); else { setMessage(authorEditingId ? "Author updated." : "Author added."); setAuthorForm({ ...blankAuthor }); setAuthorEditingId(null); await loadAll(); }
  }

  async function deleteAuthor(item: Author) {
    if (!supabase || !window.confirm(`Delete author “${item.name}”? Existing articles will retain the saved author name.`)) return;
    const { error } = await supabase.from("authors").delete().eq("id", item.id);
    if (error) setMessage(error.message); else { setMessage("Author deleted."); if (article.author_id === item.id) setArticle((old) => ({ ...old, author_id: "" })); await loadAll(); }
  }

  function command(cmd: string, value?: string) { editorRef.current?.focus(); document.execCommand(cmd, false, value); }
  const filtered = useMemo(() => view === "all" ? articles : articles.filter((item) => item.status === view), [articles, view]);

  if (authLoading) return <div className="cms-shell"><p>Loading admin dashboard…</p></div>;
  if (!supabase) return <div className="cms-shell"><div className="cms-login"><h1>CMS setup required</h1><p>Add your Supabase project URL and anon key to the Vercel environment variables before using the dashboard.</p></div></div>;
  if (!session) return <div className="cms-shell"><form className="cms-login" onSubmit={signIn}><span className="eyebrow">PRIVATE CONTENT MANAGEMENT</span><h1>Admin Login</h1><p>Sign in with the administrator account created in Supabase Authentication.</p><label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label><button className="button button-primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>{message && <p className="cms-message">{message}</p>}</form></div>;
  if (adminAccess === null) return <div className="cms-shell"><p>Checking administrator access…</p></div>;
  if (!adminAccess) return <div className="cms-shell"><div className="cms-login"><h1>Access not authorized</h1><p>This account has not been granted CMS administrator access. Add its user ID to the cms_admins table in Supabase.</p><button className="button button-secondary" onClick={() => supabase?.auth.signOut()}>Sign out</button></div></div>;

  return <div className="cms-shell">
    <div className="cms-topbar"><div><span className="eyebrow">DINNER PRODUCTIVITY</span><h1>Content Management</h1><p>Manage articles, categories and authors from one place.</p></div><div className="cms-user"><span>{session.user.email}</span><button className="button button-secondary" onClick={() => supabase?.auth.signOut()}>Sign out</button></div></div>
    <div className="cms-stats"><div><strong>{articles.length}</strong><span>Total articles</span></div><div><strong>{articles.filter((a) => a.status === "published").length}</strong><span>Published</span></div><div><strong>{articles.filter((a) => a.status === "draft").length}</strong><span>Drafts</span></div><div><strong>{categories.length}</strong><span>Categories</span></div><div><strong>{authors.length}</strong><span>Authors</span></div></div>
    <nav className="cms-main-tabs" aria-label="Content management sections"><button className={section === "articles" ? "active" : ""} onClick={() => setSection("articles")}>Articles</button><button className={section === "categories" ? "active" : ""} onClick={() => setSection("categories")}>Categories ({categories.length})</button><button className={section === "authors" ? "active" : ""} onClick={() => setSection("authors")}>Authors ({authors.length})</button></nav>
    {message && <p className="cms-message" role="status">{message}</p>}

    {section === "articles" && <div className="cms-layout">
      <aside className="cms-sidebar"><button className="button button-primary" onClick={startNew}>＋ New Article</button><button className={view === "all" ? "active" : ""} onClick={() => setView("all")}>All Articles <b>{articles.length}</b></button><button className={view === "published" ? "active" : ""} onClick={() => setView("published")}>Published <b>{articles.filter((a) => a.status === "published").length}</b></button><button className={view === "draft" ? "active" : ""} onClick={() => setView("draft")}>Drafts <b>{articles.filter((a) => a.status === "draft").length}</b></button><div className="cms-list">{filtered.map((item) => <div className="cms-article-link" key={item.id}><button type="button" className="cms-article-open" onClick={() => editArticle(item)}><strong>{item.title}</strong><small>{item.status} · /blog/{item.slug}</small></button><button type="button" className="cms-delete-small" onClick={() => deleteArticle(item)} aria-label={`Delete ${item.title}`}>Delete</button></div>)}</div></aside>
      <section className="cms-editor-panel"><div className="cms-editor-heading"><div><span className="eyebrow">ARTICLE EDITOR</span><h2>{editingId ? "Edit Article" : "Create New Article"}</h2></div><div className="cms-actions"><button className="button button-secondary" onClick={() => setPreview(!preview)}>{preview ? "Back to Editor" : "Preview Article"}</button><button className="button button-secondary" disabled={busy} onClick={() => saveArticle("draft")}>Save Draft</button><button className="button button-primary" disabled={busy} onClick={() => saveArticle("published")}>{busy ? "Saving…" : "Publish"}</button></div></div>
        {preview ? <article className="cms-preview"><span className="eyebrow">PREVIEW</span><h1>{article.title || "Your article title"}</h1>{article.featured_image && <img src={article.featured_image} alt={article.title} />}{article.excerpt && <p className="cms-preview-excerpt">{article.excerpt}</p>}<div dangerouslySetInnerHTML={{ __html: editorRef.current?.innerHTML || article.content || "<p>Your article content will appear here.</p>" }} /></article> : <>
          <div className="cms-form-grid"><label>Article Title<input value={article.title} onChange={(e) => setArticle({ ...article, title: e.target.value, slug: editingId ? article.slug : makeSlug(e.target.value) })} placeholder="Enter article title" /></label><label>URL Slug<input value={article.slug} onChange={(e) => setArticle({ ...article, slug: makeSlug(e.target.value) })} placeholder="your-article-url" /><small>Public URL: /blog/{makeSlug(article.slug) || "your-article-url"}</small></label></div>
          <label className="cms-field">Short Excerpt<textarea rows={2} value={article.excerpt} onChange={(e) => setArticle({ ...article, excerpt: e.target.value })} placeholder="A short introduction for the blog listing" /></label>
          <div className="cms-image-field"><div><strong>Featured Image</strong><small>JPG, PNG or WebP · maximum 5 MB</small></div><label className="button button-secondary">Choose Image<input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => uploadFeaturedImage(e.target.files?.[0])} /></label></div>
          {article.featured_image && <div className="cms-image-preview"><img src={article.featured_image} alt="Featured image preview" /><button type="button" className="button button-secondary" onClick={() => setArticle({ ...article, featured_image: "" })}>Remove image</button></div>}
          <div className="cms-form-grid"><label>Category<select value={article.category_id} onChange={(e) => setArticle({ ...article, category_id: e.target.value })}><option value="">Select a category</option>{categories.filter((c) => c.is_active).map((c) => <option value={c.id} key={c.id}>{c.name}</option>)}</select><small>Manage categories in the Categories tab.</small></label><label>Author<select value={article.author_id} onChange={(e) => setArticle({ ...article, author_id: e.target.value })}><option value="">Select an author</option>{authors.filter((a) => a.is_active).map((a) => <option value={a.id} key={a.id}>{a.name}</option>)}</select><small>Manage authors in the Authors tab.</small></label></div>
          <label className="cms-field">Tags (comma separated)<input value={article.tags} onChange={(e) => setArticle({ ...article, tags: e.target.value })} placeholder="meal planning, dinner routine" /></label>
          <div className="cms-toolbar" aria-label="Text formatting toolbar">{[["Bold","bold"],["Italic","italic"],["Underline","underline"],["H2","formatBlock","h2"],["H3","formatBlock","h3"],["Paragraph","formatBlock","p"],["Bullets","insertUnorderedList"],["Numbering","insertOrderedList"],["Quote","formatBlock","blockquote"],["Align Left","justifyLeft"],["Center","justifyCenter"],["Align Right","justifyRight"],["Rule","insertHorizontalRule"],["Undo","undo"],["Redo","redo"]].map(([label, cmd, value]) => <button key={label} type="button" onClick={() => command(cmd, value)}>{label}</button>)}<button type="button" onClick={() => { const url = window.prompt("Enter link URL"); if (url) command("createLink", url); }}>Link</button><button type="button" onClick={() => { const url = window.prompt("Enter image URL"); if (url) command("insertImage", url); }}>Insert Image</button><button type="button" onClick={() => { const rows = Math.max(1, Math.min(12, Number(window.prompt("Number of table rows", "3") || 3))); const cols = Math.max(1, Math.min(6, Number(window.prompt("Number of table columns", "2") || 2))); const cells = "<td>Cell</td>".repeat(cols); command("insertHTML", "<table><tbody>" + Array.from({ length: rows }, () => "<tr>" + cells + "</tr>").join("") + "</tbody></table><p></p>"); }}>Table</button></div>
          <div ref={editorRef} className="cms-rich-editor" contentEditable suppressContentEditableWarning data-placeholder="Start writing your article here…" onInput={(e) => { const content = (e.currentTarget as HTMLDivElement).innerHTML; setArticle((old) => ({ ...old, content })); }} />
          <small className="cms-word-count">Word count: {(article.content.replace(/<[^>]*>/g, " ")).trim().split(/\s+/).filter(Boolean).length}</small>
          <h3 className="cms-seo-heading">SEO Settings</h3><div className="cms-form-grid"><label>SEO Title<input value={article.seo_title} onChange={(e) => setArticle({ ...article, seo_title: e.target.value })} placeholder="Search result title" /></label><label>Focus Keyword<input value={article.focus_keyword} onChange={(e) => setArticle({ ...article, focus_keyword: e.target.value })} placeholder="Primary keyword" /></label></div><label className="cms-field">Meta Description<textarea rows={3} maxLength={160} value={article.meta_description} onChange={(e) => setArticle({ ...article, meta_description: e.target.value })} placeholder="Write a concise search description (up to 160 characters)" /><small>{article.meta_description.length}/160 characters</small></label>
        </>}
      </section>
    </div>}

    {section === "categories" && <section className="cms-manager-grid"><form className="cms-manager-card" onSubmit={saveCategory}><span className="eyebrow">TAXONOMY</span><h2>{categoryEditingId ? "Edit Category" : "Add Category"}</h2><label>Category Name<input value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value, slug: categoryEditingId ? categoryForm.slug : makeSlug(e.target.value) })} required placeholder="e.g. Meal Planning" /></label><label>URL Slug<input value={categoryForm.slug} onChange={(e) => setCategoryForm({ ...categoryForm, slug: makeSlug(e.target.value) })} required /></label><label>Description<textarea rows={3} value={categoryForm.description} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} placeholder="Optional category description" /></label><label className="cms-checkbox"><input type="checkbox" checked={categoryForm.is_active} onChange={(e) => setCategoryForm({ ...categoryForm, is_active: e.target.checked })} /> Active and available for articles</label><div className="cms-actions"><button className="button button-primary" disabled={busy}>{categoryEditingId ? "Update Category" : "Add Category"}</button><button type="button" className="button button-secondary" onClick={() => { setCategoryForm({ ...blankCategory }); setCategoryEditingId(null); }}>Clear</button></div></form><div className="cms-manager-card"><span className="eyebrow">YOUR CONTENT</span><h2>Manage Categories</h2>{categories.length ? <div className="cms-manager-list">{categories.map((item) => <div className="cms-manager-row" key={item.id}><div><strong>{item.name}</strong><small>/{item.slug} · {item.is_active ? "Active" : "Inactive"}</small>{item.description && <p>{item.description}</p>}</div><div className="cms-actions"><button className="button button-secondary" onClick={() => { setCategoryForm({ name: item.name, slug: item.slug, description: item.description || "", is_active: item.is_active }); setCategoryEditingId(item.id); }}>Edit</button><button className="button button-danger" onClick={() => deleteCategory(item)}>Delete</button></div></div>)}</div> : <p>No categories yet. Add your first category.</p>}</div></section>}

    {section === "authors" && <section className="cms-manager-grid"><form className="cms-manager-card" onSubmit={saveAuthor}><span className="eyebrow">CONTRIBUTORS</span><h2>{authorEditingId ? "Edit Author" : "Add Author"}</h2><label>Author Name<input value={authorForm.name} onChange={(e) => setAuthorForm({ ...authorForm, name: e.target.value, slug: authorEditingId ? authorForm.slug : makeSlug(e.target.value) })} required placeholder="Author display name" /></label><label>Profile Slug<input value={authorForm.slug} onChange={(e) => setAuthorForm({ ...authorForm, slug: makeSlug(e.target.value) })} required /></label><label>Short Bio<textarea rows={4} value={authorForm.bio} onChange={(e) => setAuthorForm({ ...authorForm, bio: e.target.value })} placeholder="A short author biography" /></label><label>Avatar Image URL<input type="url" value={authorForm.avatar_url} onChange={(e) => setAuthorForm({ ...authorForm, avatar_url: e.target.value })} placeholder="https://..." /></label><label>Website / Profile URL<input type="url" value={authorForm.website} onChange={(e) => setAuthorForm({ ...authorForm, website: e.target.value })} placeholder="https://..." /></label><label className="cms-checkbox"><input type="checkbox" checked={authorForm.is_active} onChange={(e) => setAuthorForm({ ...authorForm, is_active: e.target.checked })} /> Active and available for articles</label><div className="cms-actions"><button className="button button-primary" disabled={busy}>{authorEditingId ? "Update Author" : "Add Author"}</button><button type="button" className="button button-secondary" onClick={() => { setAuthorForm({ ...blankAuthor }); setAuthorEditingId(null); }}>Clear</button></div></form><div className="cms-manager-card"><span className="eyebrow">YOUR TEAM</span><h2>Manage Authors</h2>{authors.length ? <div className="cms-manager-list">{authors.map((item) => <div className="cms-manager-row" key={item.id}>{item.avatar_url && <img className="cms-author-avatar" src={item.avatar_url} alt="" />}<div className="cms-manager-person"><strong>{item.name}</strong><small>/{item.slug} · {item.is_active ? "Active" : "Inactive"}</small>{item.bio && <p>{item.bio}</p>}</div><div className="cms-actions"><button className="button button-secondary" onClick={() => { setAuthorForm({ name: item.name, slug: item.slug, bio: item.bio || "", avatar_url: item.avatar_url || "", website: item.website || "", is_active: item.is_active }); setAuthorEditingId(item.id); }}>Edit</button><button className="button button-danger" onClick={() => deleteAuthor(item)}>Delete</button></div></div>)}</div> : <p>No authors yet. Add your first author.</p>}</div></section>}
  </div>;
}
