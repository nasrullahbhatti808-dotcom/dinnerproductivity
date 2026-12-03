<<<<<<< HEAD
# Dinner Productivity — Next.js starter

A simple, responsive Next.js website for dinnerproductivity.com with:
- Home page
- About Us page
- Productivity Recipes page
- Contact Us form
- Privacy Policy starter page
- Supabase storage for contact messages
- Page metadata, sitemap, and robots.txt

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Supabase setup

1. Open your Supabase project.
2. Go to SQL Editor.
3. Run `supabase/contact_messages.sql`.
4. Copy the Project URL and anon/public key from Project Settings > API.
5. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Important: Never put the Supabase service-role key in a `NEXT_PUBLIC_` variable or commit it to GitHub.

The contact route is server-side and includes basic field validation and a honeypot. Before production, add rate limiting or CAPTCHA to reduce spam and review your Supabase RLS configuration. If insert permission requires a service role, use it only as a server-only environment variable in the API route and keep it secret.

## Deploy

1. Push this project to the existing GitHub repository.
2. Import that repository in Vercel.
3. Add the two Supabase environment variables in Vercel Project Settings > Environment Variables.
4. Deploy.
5. In Vercel Domains, add `dinnerproductivity.com` and follow the DNS records shown there.
6. Set the domain as primary after DNS verification.

## Content notes

This is starter website copy. Confirm the business identity, contact email, privacy policy, and any claims before publishing. Add a Privacy Policy page before collecting real visitor information.


## Blog CMS setup

The private content dashboard is available at `/admin`. It uses Supabase Auth for sign-in, the `articles` table for posts, and the `article-images` Storage bucket for featured images. Public readers can see only published articles at `/blog` and `/blog/[slug]`. The admin route is excluded from search indexing.

1. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to your local `.env.local` and to Vercel Project Settings → Environment Variables. Never put a service-role key in a `NEXT_PUBLIC_` variable or commit a private `.env` file.
2. In Supabase Authentication, create the admin user with a strong password. Keep public sign-ups disabled if you do not need them.
3. Run `supabase/blog_cms.sql` in Supabase SQL Editor.
4. In that SQL script, uncomment the final `INSERT` statement, replace `YOUR_ADMIN_LOGIN_EMAIL` with the admin user's email, and run it to grant CMS administrator access.
5. Sign in at `https://your-domain.example/admin`.

The SQL enables row-level security. Only users whose Supabase Auth user ID is registered in `public.cms_admins` can create, edit, or delete articles and upload images. Public visitors can read published posts only. The editor supports headings, bold, italic, underline, lists, quotes, links, alignment, images, tables, undo and redo.

## CMS management features

The `/admin` dashboard includes separate Articles, Categories and Authors sections. Administrators can create, edit, activate/deactivate and delete categories and author profiles. Article editing assigns an active category and author; the selected category and author display name are saved with the article so existing posts retain their visible labels if a taxonomy record is later removed. Articles support draft and published states, preview, editable slug, featured-image upload, tags and SEO fields.

The updated `supabase/blog_cms.sql` creates or migrates the `categories` and `authors` tables and adds `category_id`, `author_id` and `author_name` to the articles table. Run the full SQL script after deploying the matching code. Then create your Supabase Auth administrator and grant access using the final commented SQL statement in that script. The public `/blog` listing and article page display the saved author name.

Note: the CMS currently supports Draft and Published states. It does not claim to schedule future publication automatically.
=======
## Hi there 👋

<!--
**DinnerProductivity/dinnerproductivity** is a ✨ _special_ ✨ repository because its `README.md` (this file) appears on your GitHub profile.

Here are some ideas to get you started:

- 🔭 I’m currently working on ...
- 🌱 I’m currently learning ...
- 👯 I’m looking to collaborate on ...
- 🤔 I’m looking for help with ...
- 💬 Ask me about ...
- 📫 How to reach me: ...
- 😄 Pronouns: ...
- ⚡ Fun fact: ...
-->
>>>>>>> origin/main
