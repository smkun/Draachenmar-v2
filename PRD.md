# PRD — Draachenmar website (static, iFast.net, no backend)

## Summary

- Build a fast static site that publishes all text and images from the Draachenmar PDF.
- Host on iFast.net. No backend. Avoid Firebase unless a later feature truly needs it.
- Edit content as markdown in a repo. Convert large PNGs to responsive WebP at build time.
- Add client side search and clean cross links.

---

## 1) Goals

- Publish all PDF content with clean typography and cross links.
- Keep it static for iFast.net. No server code.
- Add fast client side search.
- Convert images to lightweight WebP in multiple sizes.
- Make edits easy in VS Code with Claude Code and SuperClaude.

## 2) Non Goals

- No user accounts, comments, or forums in v1.
- No database in v1. Firebase only if later needed for a form or similar.
- No headless CMS.

## 3) Users

- **Author**: quick edits in markdown. One build. One upload.
- **Players and GMs**: browse chapters, places, people, factions, deities, timeline, calendar. Use search to jump to a topic.

## 4) Hosting and Architecture

- **Hosting**: iFast.net static hosting via FTP deploy of `/dist`.
- **Architecture**: all pages prebuilt as HTML. A JSON search index generated at build time. Images emitted as responsive WebP.
- **No backend**: no server rendering and no DB. Optional Firebase only for a future feature.

## 5) Tech Stack

- **Site generator**: Astro. Content first with minimal JS.
- **Styling**: Tailwind CSS plus typography plugin.
- **Content**: Markdown or MDX with front matter.
- **Search**: Fuse.js using a build time JSON index.
- **Images**: Sharp during build. PNG or JPG input to WebP outputs at 320, 640, 960, 1280, 1600 widths.
- **Icons**: lucide react or Heroicons.
- **Analytics**: Plausible or Umami. Optional.

## 6) Information Architecture

- Home
- Chapters (follow the PDF order)
- Places
- People
- Factions
- Deities
- Timeline
- Calendar
- Search

## 7) Content Model

Front matter per page:

```yaml
title: "Gulanbarak, The Wall"
slug: "gulanbarak-the-wall"
type: "place"        # place | person | faction | deity | chapter | timeline | calendar | item
summary: "Dwarven fortress guarding the south."
tags: ["dwarves", "the-wall", "defense"]
chapter: "People and Places"
image: "/images/gulanbarak/hero-960.webp"
source: "Draachenmar 3.4 PDF"
```

## 8) Editing Workflow in VS Code

- Edit markdown in `/content/**`.
- Drop original PNGs into `/assets_src/**`.
- Run `pnpm build` to generate HTML, the JSON search index, and WebP images.
- Upload `/dist/**` to iFast.net via FTP.

### Claude Code and SuperClaude usage

Create a `CLAUDE.md` to steer the AI helpers.

**`CLAUDE.md`**

```markdown
# Role
Frontend Developer focused on static sites with Astro and Tailwind. Output should be terse and production ready.

# Project
Draachenmar website. Static only. iFast.net hosting. Content in markdown. Search via Fuse.js. Images via Sharp to WebP.

# Tasks
- Convert pasted PDF sections to markdown with front matter.
- Add cross links for named entities.
- Propose alt text for each image reference.
- Use anchor friendly headings.

# Conventions
- Slugs: kebab case.
- Images: `/images/<folder>/<name>-<width>.webp`
- Short paragraphs and clear headings.

# Build
Run: `pnpm build` then upload `/dist` via FTP to iFast.net.
```

### Common SuperClaude prompts

- `\sc:design "Create Places, People, Factions content templates with front matter"`
- `\sc:implement "Generate markdown for 'Gulanbarak, The Wall' from this pasted text"`
- `\sc:review "Check for missing alt text, wrong slugs, and broken links"`
- `\sc:readme "Write a concise README with build and deploy steps"`

## 9) Search Behavior

- Build time script parses markdown, strips HTML, and writes `/public/search-index.json`.
- Fuse.js searches title, tags, summary, and a trimmed body field.
- Filters by `type` such as place or person.
- Results highlight matches and link to the page.

## 10) Image Pipeline

- Input: large PNGs in `/assets_src`.
- Output: responsive WebP in `/public/images` at 320, 640, 960, 1280, 1600 widths.
- Quality: 75 by default and 80 for hero images.
- Lazy load images with `loading="lazy"`.
- Include width and height to avoid layout shift.

### Sharp conversion script

```bash
pnpm add -D sharp
```js

// scripts/convert-images.js
import fs from "fs";
import path from "path";
import sharp from "sharp";

const SRC = "assets_src";
const OUT = "public/images";
const widths = [320, 640, 960, 1280, 1600];

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g)$/i.test(e.name)) yield p;
  }
}

for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(/\.(png|jpe?g)$/i, "");
  for (const w of widths) {
    const out = path.join(OUT, `${rel}-${w}.webp`);
    await fs.promises.mkdir(path.dirname(out), { recursive: true });
    await sharp(file).resize({ width: w }).webp({ quality: 75 }).toFile(out);
  }
}
console.log("image conversion complete");
```

## 11) Components

- `SiteHeader`, `SiteFooter`, `Breadcrumbs`, `SidebarTOC`
- `Prose` for long form content
- `SearchBox`, `SearchResults`
- `ImageFigure` with caption and alt
- `TagPill`, `CardGrid`
- `Callout` for GM notes

## 12) Performance and Accessibility

- Home page JS under 90 KB gz.
- Content pages under 200 KB gz excluding images.
- LCP under 2.5 seconds on a 4G profile.
- WCAG 2.1 AA. Keyboard focus, alt text, landmark roles, clean heading order, contrast.

## 13) SEO

- Titles and meta from front matter.
- JSON LD breadcrumbs.
- Sitemap and robots via Astro plugin.

## 14) Build and Deploy

- Commands
  - `pnpm install`
  - `pnpm dev`
  - `pnpm build`
- Deploy
  - Upload `/dist/**` via FTP to the iFast.net web root or subfolder.

## 15) Optional Firebase later

Use only if you later need a contact form, a simple counter, or similar write only features.

## 16) Acceptance Criteria

- All PDF sections exist as pages with matching headings.
- Search finds terms like Gulanbarak, Kronus, Henge, and Calendar.
- All images load as WebP with correct sizes and alt text.
- No broken links.
- Lighthouse mobile 95 or higher for Performance, SEO, Best Practices, and Accessibility.

## 17) Milestones

- M1: Project scaffold, IA, base layout.
- M2: Image pipeline wired into build.
- M3: Search index and UI.
- M4: Convert PDF content to markdown.
- M5: Cross links, QA, accessibility pass.
- M6: Deploy to iFast.net.

## 18) Repo Layout

```folder structure
/src/components/**
/src/layouts/**
/content/chapters/**
/content/places/**
/content/people/**
/content/factions/**
/content/deities/**
/content/timeline.md
/content/calendar.md
/assets_src/**          # original PNGs
/public/images/**       # generated WebP
/public/search-index.json
/scripts/convert-images.js
```
