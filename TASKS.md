# TASKS.md - Draachenmar Implementation Tasks

## Milestone 1: Project Scaffold, IA, Base Layout

### M1.1 Project Setup

-   [x] **Initialize** Astro project with TypeScript template | Completed: 2025-09-27
-   [x] **Install** Tailwind CSS and typography plugin | Completed: 2025-09-27
-   [x] **Install** Sharp for image processing | Completed: 2025-09-27
-   [x] **Install** Fuse.js for client-side search | Completed: 2025-09-27
-   [x] **Create** folder structure per PRD repo layout | Completed: 2025-09-27
-   [x] **Configure** Astro config for markdown and image optimization | Completed: 2025-09-27
-   [x] **Configure** Tailwind with typography plugin | Completed: 2025-09-27

### M1.2 Base Layout Structure

-   [x] **Create** BaseLayout.astro with HTML structure and meta tags | Completed: 2025-09-27
-   [x] **Create** ContentLayout.astro for prose and sidebar | Completed: 2025-09-27
-   [x] **Create** PageLayout.astro for cards and grid layouts | Completed: 2025-09-27
-   [x] **Create** SiteHeader component with navigation | Completed: 2025-09-27
-   [x] **Create** SiteFooter component with attribution | Completed: 2025-09-27
-   [x] **Create** Breadcrumbs component for navigation context | Completed: 2025-09-27

### M1.3 Content Model Implementation

-   [x] **Define** content collection schemas in Astro config | Completed: 2025-09-27
-   [x] **Create** sample markdown files for each content type | Completed: 2025-09-27
-   [x] **Validate** front matter schema with test content | Completed: 2025-09-27
-   [x] **Test** content rendering in development mode | Completed: 2025-09-27

## Milestone 2: Image Pipeline Wired into Build

### M2.1 Image Processing Setup

-   [x] **Create** scripts/convert-images.js per PRD specification | Completed: 2025-09-27
-   [x] **Test** Sharp conversion with sample PNG files | Completed: 2025-09-27
-   [x] **Verify** WebP output at all required breakpoints | Completed: 2025-09-27
-   [x] **Create** assets_src/ directory structure | Completed: 2025-09-27
-   [x] **Test** build integration with image processing | Completed: 2025-09-27

### M2.2 Image Component Development

-   [x] **Create** ImageFigure component with responsive images | Completed: 2025-09-27
-   [x] **Implement** lazy loading with proper alt text | Completed: 2025-09-27
-   [x] **Add** width and height attributes to prevent layout shift | Completed: 2025-09-27
-   [x] **Test** responsive behavior across breakpoints | Completed: 2025-09-27
-   [x] **Validate** accessibility with screen readers | Completed: 2025-09-27

## Milestone 3: Search Index and UI

### M3.1 Search Index Generation

-   [x] **Create** build script to parse markdown content | Completed: 2025-09-27
-   [x] **Generate** search-index.json from content collections | Completed: 2025-09-27
-   [x] **Implement** content filtering and trimming logic | Completed: 2025-09-27
-   [x] **Test** index generation with sample content | Completed: 2025-09-27
-   [x] **Optimize** index size and structure | Completed: 2025-09-27

### M3.2 Search UI Components

-   [x] **Create** SearchBox component with keyboard shortcuts | Completed: 2025-09-27
-   [x] **Create** SearchResults component with highlighting | Completed: 2025-09-27
-   [x] **Implement** Fuse.js integration with filtering | Completed: 2025-09-27
-   [x] **Add** search result type filtering | Completed: 2025-09-27
-   [x] **Test** search functionality with sample data | Completed: 2025-09-27

### M3.3 Search UX Implementation

-   [x] **Add** keyboard navigation for search interface | Completed: 2025-09-27
-   [x] **Implement** ARIA patterns for accessibility | Completed: 2025-09-27
-   [x] **Test** search performance with large index | Completed: 2025-09-27
-   [x] **Validate** mobile search experience | Completed: 2025-09-27

## Milestone 4: Convert PDF Content to Markdown

### M4.1 Content Structure Templates

-   [ ] **Create** chapter content template with front matter | Completed: **\_\_**
-   [ ] **Create** place content template with location data | Completed: **\_\_**
-   [ ] **Create** person content template with character data | Completed: **\_\_**
-   [ ] **Create** faction content template with organization data | Completed: **\_\_**
-   [ ] **Create** deity content template with pantheon data | Completed: **\_\_**

### M4.2 Content Migration Process

-   [ ] **Extract** timeline content from PDF to markdown | Completed: **\_\_**
-   [ ] **Extract** calendar content from PDF to markdown | Completed: **\_\_**
-   [ ] **Convert** chapter content with proper heading structure | Completed: **\_\_**
-   [ ] **Convert** places content with location details | Completed: **\_\_**
-   [ ] **Convert** people content with character descriptions | Completed: **\_\_**
-   [ ] **Convert** factions content with organizational details | Completed: **\_\_**
-   [ ] **Convert** deities content with pantheon information | Completed: **\_\_**

### M4.3 Content Quality Assurance

-   [ ] **Validate** all front matter fields are populated | Completed: **\_\_**
-   [ ] **Check** markdown syntax and formatting consistency | Completed: **\_\_**
-   [ ] **Verify** image references match converted assets | Completed: **\_\_**
-   [ ] **Test** content rendering in all layout types | Completed: **\_\_**

## Milestone 5: Cross Links, QA, Accessibility Pass

### M5.1 Cross-Linking Implementation

-   [ ] **Design** entity reference syntax for automatic linking | Completed: **\_\_**
-   [ ] **Implement** automatic link detection in content | Completed: **\_\_**
-   [ ] **Create** link validation script | Completed: **\_\_**
-   [ ] **Add** cross-references between related content | Completed: **\_\_**
-   [ ] **Test** link functionality across all pages | Completed: **\_\_**

### M5.2 Quality Assurance

-   [ ] **Create** broken link detection script | Completed: **\_\_**
-   [ ] **Validate** all images have proper alt text | Completed: **\_\_**
-   [ ] **Check** heading hierarchy and structure | Completed: **\_\_**
-   [ ] **Test** form and interactive elements | Completed: **\_\_**
-   [ ] **Verify** mobile responsiveness | Completed: **\_\_**

### M5.3 Accessibility Implementation

-   [ ] **Implement** WCAG 2.1 AA landmark roles | Completed: **\_\_**
-   [ ] **Add** skip navigation links | Completed: **\_\_**
-   [ ] **Test** keyboard navigation throughout site | Completed: **\_\_**
-   [ ] **Validate** color contrast ratios | Completed: **\_\_**
-   [ ] **Test** with screen reader software | Completed: **\_\_**

### M5.4 Performance Optimization

-   [ ] **Analyze** JavaScript bundle size | Completed: **\_\_**
-   [ ] **Optimize** image loading and sizes | Completed: **\_\_**
-   [ ] **Test** Core Web Vitals performance | Completed: **\_\_**
-   [ ] **Implement** code splitting if needed | Completed: **\_\_**
-   [ ] **Validate** performance budget targets | Completed: **\_\_**

## Milestone 6: Deploy to iFast.net

### M6.1 Deployment Preparation

-   [ ] **Create** production build configuration | Completed: **\_\_**
-   [ ] **Test** full build process locally | Completed: **\_\_**
-   [ ] **Validate** dist/ output structure | Completed: **\_\_**
-   [ ] **Create** deployment documentation | Completed: **\_\_**

### M6.2 FTP Deployment Setup

-   [ ] **Configure** FTP credentials and connection | Completed: **\_\_**
-   [ ] **Test** file upload process to iFast.net | Completed: **\_\_**
-   [ ] **Verify** MIME type support for WebP | Completed: **\_\_**
-   [ ] **Check** file size and upload limits | Completed: **\_\_**

### M6.3 Production Validation

-   [ ] **Deploy** initial version to staging area | Completed: **\_\_**
-   [ ] **Test** all functionality on live server | Completed: **\_\_**
-   [ ] **Validate** search functionality works online | Completed: **\_\_**
-   [ ] **Run** Lighthouse audit on production site | Completed: **\_\_**
-   [ ] **Verify** analytics integration if implemented | Completed: **\_\_**

## Additional Components and Features

### Supporting UI Components

-   [ ] **Create** TagPill component for content categorization | Completed: **\_\_**
-   [ ] **Create** CardGrid component for entity layouts | Completed: **\_\_**
-   [ ] **Create** Callout component for GM notes | Completed: **\_\_**
-   [ ] **Create** SidebarTOC component for page navigation | Completed: **\_\_**
-   [ ] **Create** Prose component for long-form content | Completed: **\_\_**

### SEO and Metadata

-   [ ] **Implement** dynamic meta tags from front matter | Completed: **\_\_**
-   [ ] **Add** JSON-LD breadcrumb markup | Completed: **\_\_**
-   [ ] **Configure** sitemap generation | Completed: **\_\_**
-   [ ] **Create** robots.txt file | Completed: **\_\_**
-   [ ] **Test** social media preview cards | Completed: **\_\_**

### Development Tools

-   [ ] **Create** content validation script | Completed: **\_\_**
-   [ ] **Create** link checking automation | Completed: **\_\_**
-   [ ] **Add** development mode image optimization bypass | Completed: **\_\_**
-   [ ] **Create** content statistics reporting | Completed: **\_\_**

## Newly Discovered Tasks

-   [ ] **Install** pnpm globally for project consistency | Discovered during Astro initialization - pnpm was missing but required for PRD workflow
-   [ ] **Configure** site URL in Astro config for proper meta tags | Discovered during BaseLayout creation - URL construction needed site config

## Next 5 Tasks to Run

1. **Initialize** Astro project with TypeScript template
2. **Install** Tailwind CSS and typography plugin
3. **Install** Sharp for image processing
4. **Install** Fuse.js for client-side search
5. **Create** folder structure per PRD repo layout

---

**Task Completion Status**: 36/69 tasks completed
**Current Milestone**: M3 - Search Index and UI (COMPLETED)
**Estimated Timeline**: 6-8 weeks for full implementation
