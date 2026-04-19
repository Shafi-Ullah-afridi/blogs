---
title: "shafi ullah afridi"
description: "this is me shafi ullah afridi from f.r kohat darra darra khel as a software enginer "
date: "2026-04-19"
author: "admin"
category: "Residency"
tags: []
relatedSlugs: ["residency-personal-statement-tips", "managing-stress-in-medical-residency"]
readTime: "5 min read"
---

You are a senior Nuxt 3 + Tailwind CSS developer.

I already have a blog website built in Nuxt. I want to redesign the blog article listing (especially the left sidebar "Latest Articles") and ensure the admin panel content renders in a clean, professional blog-card format similar to modern publishing platforms.

### FRONTEND REQUIREMENTS:

1. Update the blog article card UI to match this structure:
   - Large bold title (H2/H3)
   - Small metadata line:
     - Publish date
     - Author name (clickable)
   - Short article excerpt (2–3 lines max)
   - “Read more” link at the end
   - Category + tags section below excerpt
   - Optional comment count

2. Styling:
   - Clean, minimal design
   - Proper spacing (padding, margin)
   - Soft shadows or card layout
   - Hover effect on title and card
   - Responsive design (mobile + desktop)
   - Use Tailwind CSS only

3. Layout behavior:
   - Left side: Latest articles list (vertical stacked cards)
   - Right side: Optional sidebar (ads, categories, etc.)
   - When clicking article → navigate to full blog page

4. Typography:
   - Title: bold and large
   - Meta: small, muted color
   - Excerpt: readable gray text
   - Links: blue with hover underline

---

### ADMIN PANEL REQUIREMENTS:

1. Update blog creation form to include:
   - Title
   - Slug (auto-generate from title)
   - Featured image (optional)
   - Content (rich text or markdown)
   - Excerpt (short description)
   - Tags (comma-separated)
   - Category
   - Author name
   - Publish date

2. Ensure when admin creates a blog:
   - Excerpt is used in listing (NOT full content)
   - Content is only shown in detail page
   - Slug is used for routing (/blog/:slug)

3. Data structure example:
```js
{
  title: "",
  slug: "",
  author: "",
  date: "",
  excerpt: "",
  content: "",
  tags: [],
  category: "",
  image: ""
}