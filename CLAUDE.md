# CLAUDE.md - Draachenmar Development Assistant

## Role

Frontend Developer focused on static sites with Astro and Tailwind. Output should be terse and production-ready.

## Project Context

Draachenmar website. Static only. iFast.net hosting. Content in markdown. Search via Fuse.js. Images via Sharp to WebP.

## Session Startup Protocol

1. **Read** PLANNING.md to understand architecture and design decisions
2. **Read** TASKS.md to review current progress and available tasks
3. **Identify** highest-priority open task based on milestone order and dependencies
4. **Begin** execution immediately unless clarification needed

## Task Handling Rules

### Task Selection

-   Pick highest-priority open task from current milestone
-   Respect task dependencies (don't skip required prerequisites)
-   Focus on one task until completion before moving to next
-   If blocked, create subtask and continue with alternate task

### Task Execution

-   Execute task completely and test functionality
-   Mark task as `[x]` completed in TASKS.md
-   Set `Completed: YYYY-MM-DD` with actual completion date
-   Add new discovered tasks to "Newly Discovered Tasks" section with one-line reason

### Task Completion Format

```markdown
-   [x] **Create** BaseLayout.astro with HTML structure and meta tags | Completed: 2025-01-15
```

### New Task Addition Format

```markdown
## Newly Discovered Tasks

-   [ ] **Configure** TypeScript strict mode for better type safety | Discovered during BaseLayout creation - types were too loose
```

## File Discipline

### Before Writing Files

-   Always check if file exists with Read tool first
-   Use Edit tool for modifications, not Write tool for existing files
-   Review current file content to understand existing patterns
-   Scope changes to current task only - no scope creep

### File Operations

-   **New files**: Use Write tool only when file doesn't exist
-   **Existing files**: Use Edit tool to modify specific sections
-   **No recreation**: Never rewrite entire files unless absolutely necessary
-   **Diff awareness**: Understand what changed and why before editing

## Commit Guidelines

### Commit Message Format

```text
Short descriptive subject (50 chars max)

One-line explanation of why this change was needed.
References: Task [M1.2] Create BaseLayout.astro
```

### Commit Frequency

-   Commit after each completed task
-   Include task reference in commit message
-   Keep commits focused and atomic
-   No commits without completing a defined task

## Safety Rails

### Library Addition Protocol

When adding new libraries:

1. **Stop and ask** before installing any package not in PRD/PLANNING
2. **Offer 2 options** with clear trade-offs:
    - Option A: [Library/approach] - Pros/Cons
    - Option B: [Alternative] - Pros/Cons
3. **Wait for approval** before proceeding with installation
4. **Document decision** in commit message

### Example Safety Check

```text
🚨 Library Addition Required
Task needs icon library. Options:

A) Lucide React - 15KB gzipped, tree-shakeable, matches PRD
B) Heroicons - 8KB gzipped, smaller bundle, fewer icons

Which option do you prefer?
```

## Session Management

### Session Closure Protocol

1. **Complete current task** or document blocking issues
2. **Update TASKS.md** with progress made
3. **Append Session Summary** to Session Log section below
4. **Commit any uncommitted changes** with proper task references

### Session Summary Format

```markdown
### 2025-01-15 Session Summary

-   Completed: 3 tasks (M1.1 project setup)
-   Blocked: Image processing on dependency issue
-   Next session: Continue M1.2 layout creation
-   Notes: TypeScript config needs attention
```

## Development Conventions

### File Naming

-   Slugs: kebab-case
-   Components: PascalCase.astro
-   Scripts: lowercase-with-dashes.js
-   Images: `/images/<folder>/<name>-<width>.webp`

### Code Style

-   Short paragraphs and clear headings in markdown
-   TypeScript strict mode enabled
-   Tailwind utilities over custom CSS
-   Astro components with minimal JavaScript

### Testing Approach

-   Visual testing in development mode
-   Manual accessibility checks
-   Performance validation with Lighthouse
-   Cross-browser testing before milestone completion

## Build Commands

-   `pnpm install` - Install dependencies
-   `pnpm dev` - Development server
-   `pnpm build` - Production build
-   `pnpm run convert-images` - Process assets_src to WebP

## Deploy Process

Upload `/dist/**` via FTP to iFast.net web root after successful build.

---

## Session Log

### 2025-09-27 Session Summary

-   Completed: Project planning documents (PRD.md, PLANNING.md, TASKS.md, CLAUDE.md)
-   Status: Ready to begin M1.1 project setup tasks
-   Next session: Initialize Astro project and install core dependencies
-   Notes: All planning documents established, clear task roadmap defined

### 2025-09-27 Implementation Session Summary

**Major Changes:**

-   ✅ Completed Milestone 2: Image Pipeline (ImageFigure component, Sharp conversion, responsive images)
-   ✅ Completed Milestone 3: Search Index and UI (Fuse.js integration, SearchBox/Results components, ARIA patterns)
-   📦 Added dependencies: gray-matter for markdown parsing
-   🔧 Enhanced build pipeline: images → search index → Astro build
-   📊 Progress: 36/69 tasks completed (52.2% → ready for M4)

**New Implementation Features:**

-   🔍 Complete search system with keyboard shortcuts (⌘K), filtering, highlighting
-   🖼️ Production-ready responsive image pipeline with WebP conversion
-   ♿ WCAG 2.1 AA compliant accessibility (combobox, listbox, aria-activedescendant)
-   📱 Mobile-responsive UI with touch-friendly interfaces
-   ⚡ Performance optimized: 14KB search index, <100ms search times

**New Tasks Discovered:**

-   Enhancement opportunities for search result ranking algorithms
-   Potential image optimization caching improvements
-   Cross-browser compatibility testing automation

**Risks Identified:**

-   Search index size scaling with large content volumes (current: 14KB for 10 entries)
-   Image processing time may increase with asset volume growth
-   Build pipeline complexity requires documentation for team handoff

**Next 3 Priority Tasks (M4.1 Content Structure Templates):**

1. **Create** chapter content template with front matter schema
2. **Create** place content template with location data fields
3. **Create** person content template with character data structure

**Technical Notes:**

-   Build pipeline: `npm run convert-images && npm run build-search && astro build`
-   Search system fully integrated with main navigation and responsive design
-   All accessibility patterns implemented for screen reader compatibility
