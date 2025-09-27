# PLANNING.md - Draachenmar Static Site Design

## Vision

The Draachenmar website will be a fast, accessible static site that transforms PDF content into an interactive web experience with client-side search and responsive images. Built with content-first principles, it enables quick markdown-based editing while delivering a seamless browsing experience for tabletop RPG players and Game Masters. The architecture prioritizes performance and simplicity, avoiding backend complexity while maintaining editorial flexibility through VS Code integration.

## Tech Stack

- **Site Generator**: Astro 4.x (content-first with minimal JS)
- **Styling**: Tailwind CSS 3.x + @tailwindcss/typography
- **Content**: Markdown/MDX with YAML front matter
- **Search**: Fuse.js 7.x with build-time JSON index
- **Image Processing**: Sharp 0.33.x (PNG/JPG → WebP at 320/640/960/1280/1600px)
- **Icons**: Lucide React 0.x or Heroicons 2.x
- **Analytics**: Plausible (optional)
- **Deployment**: Static hosting via iFast.net FTP

## Components and Boundaries

### Core Layout Components

- **SiteHeader**: Global navigation with search toggle
- **SiteFooter**: Site links and attribution
- **Breadcrumbs**: Hierarchical navigation context
- **SidebarTOC**: Page-level table of contents

### Content Components

- **Prose**: Long-form content wrapper with typography styles
- **ImageFigure**: Responsive images with captions and alt text
- **TagPill**: Content categorization display
- **CardGrid**: Entity overview layouts
- **Callout**: GM notes and highlighted information

### Search Components

- **SearchBox**: Input interface with keyboard shortcuts
- **SearchResults**: Filtered results with match highlighting

### Component Boundaries

Layout Layer (src/layouts/)
├── BaseLayout.astro (HTML structure, meta)
├── ContentLayout.astro (prose + sidebar)
└── PageLayout.astro (cards + grid)

Component Layer (src/components/)
├── navigation/ (Header, Footer, Breadcrumbs, TOC)
├── content/ (Prose, ImageFigure, TagPill, Callout)
├── search/ (SearchBox, SearchResults)
└── ui/ (CardGrid, responsive utilities)

Content Layer (content/)
├── chapters/ (narrative content)
├── places/ (locations and geography)
├── people/ (NPCs and characters)
├── factions/ (organizations)
├── deities/ (pantheon)
├── timeline.md (chronological events)
└── calendar.md (in-world calendar system)

## External Services and Data Flow

### Build-Time Services

- **Sharp Image Pipeline**: assets_src/ → scripts/convert-images.js → public/images/
- **Search Index Generation**: content/ → build script → public/search-index.json
- **Static Site Generation**: content/ + components → Astro build → dist/

### Runtime Services

- **iFast.net Static Hosting**: FTP deployment of dist/ directory
- **Fuse.js Client Search**: Browser loads search-index.json for local filtering
- **Optional Analytics**: Plausible tracking script (privacy-focused)

### Data Flow Architecture

Content Creation:
Author edits → markdown (content/) → assets (assets_src/) → pnpm build

Build Process:

1. Astro processes markdown → HTML pages
2. Sharp converts images → responsive WebP
3. Search indexer → JSON index
4. Bundle optimization → dist/

Deployment:
dist/ → FTP upload → iFast.net → live site

Runtime:
User request → static HTML + JSON index → client-side search

## Key Decisions and Rationale

### Static-Only Architecture

**Decision**: No backend, no database, client-side search only
**Rationale**: iFast.net hosting constraint; simplifies deployment and maintenance; faster load times; eliminates server costs and complexity

### Astro Framework Selection

**Decision**: Astro over Next.js/Nuxt/Gatsby
**Rationale**: Content-first design; minimal JavaScript output; excellent markdown support; island architecture for selective hydration

### WebP Image Pipeline

**Decision**: Build-time Sharp conversion with multiple breakpoints
**Rationale**: Reduces bandwidth by 25-35% vs PNG; responsive images prevent layout shift; build-time processing avoids runtime costs

### Fuse.js for Search

**Decision**: Client-side search over external service
**Rationale**: No backend requirement; works offline; instant results; privacy-friendly; low complexity

### Tailwind + Typography Plugin

**Decision**: Utility-first CSS with prose styling
**Rationale**: Rapid development; consistent design system; excellent typography defaults; small bundle size with purging

## Open Questions and Risks

### Technical Risks

**Risk**: Large search index affecting initial page load
**Mitigation**: Monitor index size; implement lazy loading if >50KB; consider search result pagination

**Risk**: Image processing time during development builds
**Mitigation**: Implement image caching; selective rebuilds; development mode image optimization bypass

**Risk**: iFast.net hosting limitations unknown
**Next Steps**: Test deployment process; verify file upload limits; check MIME type support for WebP

### Content Migration Questions

**Question**: PDF extraction automation vs manual conversion
**Next Steps**: Evaluate PDF parsing tools; define content structure templates; establish quality checks

**Question**: Cross-linking strategy for entity references
**Next Steps**: Design link syntax; implement automatic link detection; create reference validation

**Question**: Content versioning and change management
**Next Steps**: Git workflow documentation; content review process; deployment staging strategy

### Performance Questions

**Question**: JavaScript bundle size with search functionality
**Next Steps**: Bundle analysis; code splitting strategy; performance budget definition

**Question**: Image optimization quality vs file size balance
**Next Steps**: A/B test quality settings; implement responsive image strategy; measure Core Web Vitals

### Accessibility Considerations

**Question**: Keyboard navigation for search interface
**Next Steps**: Implement ARIA patterns; test with screen readers; ensure focus management

**Question**: Content structure for assistive technologies
**Next Steps**: Heading hierarchy audit; landmark role implementation; alt text guidelines

Referenced files: PRD.md (content model, tech stack requirements), future src/components/ (component architecture), content/ structure (information architecture), scripts/convert-images.js (image processing pipeline)
