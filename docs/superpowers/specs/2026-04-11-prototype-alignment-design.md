# Prototype A Alignment -- Design Spec

**Date:** 2026-04-11  
**Scope:** Visual alignment of Astro implementation with `prototype-creative-a.html`  
**Approach:** Functionally equivalent (fix critical + high + medium, accept minor token naming differences)  
**Strategy:** Layer-by-layer -- Layout -> Components -> Pages -> Polish

---

## Context

The Astro app was built from Prototype A ("Athenaeum") and has gone through multiple polish passes. A visual diff audit identified 50 differences. Many critical items have since been resolved (sidebar is full 260px, TopicCard has excerpt/badges/bar, TOCSidebar has 3 sections, Dashboard renders DomainMastery + RecentActivity).

This spec covers the **remaining ~23 concrete changes** across ~15 files.

## Out of Scope

- Mock data replacement (Plan 3: Database + Interactive)
- Tab switching interactivity (Plan 3)
- Constellation stars on graph page (current 3D graph is more advanced)
- Bilingual system / i18n (Plan 4)
- Graph page differences (already uses 3d-force-graph, superior to prototype canvas)

---

## Layer 1: Layout & Navigation Polish

### 1.1 Mobile hamburger drawer

**File:** `src/components/layout/MobileHeader.tsx`

The hamburger button exists but has no `onClick` handler. Wire it to a Sheet/Drawer that shows Sidebar navigation content.

- Import `Sheet, SheetTrigger, SheetContent` from `@/components/ui/sheet`
- Render Sidebar nav items (not the full Sidebar component) inside SheetContent
- Include user footer (avatar, name, streak) at bottom of drawer
- Sheet slides from left, uses `--bg-surface` background

### 1.2 Remove dead code

- Delete `src/components/layout/IconRail.tsx` -- unused, never imported in AppShell
- Delete `src/components/dashboard/ReviewCTA.tsx` -- not in prototype, not imported in index.astro
- Remove unused `MasteryRing` import in `src/pages/topics/[...slug].astro`

### 1.3 Content padding normalization

**File:** `src/pages/index.astro`, `src/pages/topics/index.astro`

Prototype uses `padding: 32px 40px` on main content area. Normalize to `padding: 2rem 2.5rem` across page-level containers.

### 1.4 Main content max-width

Verify main content area respects prototype layout. Dashboard grid bottom section should use `grid-template-columns: 1.2fr 0.8fr; gap: 24px`.

---

## Layer 2: Emoji to Lucide Icon Migration

Replace all decorative emoji with Lucide React icons. Flag emoji (country flags) are retained.

### 2.1 Sidebar.tsx
| Current | Replacement |
|---------|-------------|
| `🔥 12-day streak` | `<Flame size={14} />` + text |

### 2.2 TOCSidebar.tsx
| Current | Replacement |
|---------|-------------|
| `📖` (Note) | `<FileText size={14} />` |
| `🎓` (Lesson) | `<GraduationCap size={14} />` |
| `🗂` (Flashcards) | `<Layers size={14} />` |
| `🗺` (Mindmap) | `<Map size={14} />` |
| `📚` (Story) | `<BookOpen size={14} />` |
| `✓` (checkmark) | `<Check size={12} />` |

### 2.3 TopicCard.tsx
| Current | Replacement |
|---------|-------------|
| `📖` (Note) | `<FileText size={14} />` |
| `🎓` (Lesson) | `<GraduationCap size={14} />` |
| `🗂` (Flashcards) | `<Layers size={14} />` |
| `🗺` (Mindmap) | `<Map size={14} />` |

### 2.4 RecentActivity.tsx
| Current | Replacement |
|---------|-------------|
| `📚` | `<BookOpen size={16} />` |
| `🎯` | `<Target size={16} />` |
| `🔥` | `<Flame size={16} />` |
| `💡` | `<Lightbulb size={16} />` |

### 2.5 MobileHeader.tsx
| Current | Replacement |
|---------|-------------|
| `☰` character | `<Menu size={20} />` |

### 2.6 Topic detail page (`src/pages/topics/[...slug].astro`)
| Current | Replacement |
|---------|-------------|
| `📅` | `<Calendar size={14} />` |
| `📚` | `<BookOpen size={14} />` |

Note: This is an Astro page, not a React component. Use inline SVG or a small Astro icon component wrapper if Lucide React cannot be used directly in `.astro` templates without `client:` directive.

### 2.7 MDX components
| File | Current | Replacement |
|------|---------|-------------|
| `TeachBack.tsx` | `🎓` | `<GraduationCap size={16} />` |
| `WhyPrompt.tsx` | `💡` | `<Lightbulb size={16} />` |

### 2.8 Settings page (`src/pages/settings.astro`)
| Current | Replacement |
|---------|-------------|
| `🔒` | `<Lock size={14} />` |
| `◐` (dark theme) | `<Moon size={16} />` |
| `○` (light theme) | `<Sun size={16} />` |
| `🇺🇸 🇻🇳` | Retain -- flag characters, no Lucide equivalent |
| `⬡ ◈ ◇` (providers) | Retain -- decorative, provider-specific |

### 2.9 Review page (`src/pages/review.astro`)
| Current | Replacement |
|---------|-------------|
| `✦` (decorative) | `<Sparkles size={14} />` |

### 2.10 CompareTable.tsx / CodePlayground.tsx
| Current | Replacement |
|---------|-------------|
| `✓` | `<Check size={14} />` |
| `✗` | `<X size={14} />` |

---

## Layer 3: Animations & Transitions

### 3.1 Stagger-in animation

**File:** `src/styles/global.css`

Add keyframe and utility classes:

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stagger-in > * {
  opacity: 0;
  animation: fadeInUp 0.5s var(--ease-out) forwards;
}

.stagger-in > *:nth-child(1) { animation-delay: 0.05s; }
.stagger-in > *:nth-child(2) { animation-delay: 0.10s; }
.stagger-in > *:nth-child(3) { animation-delay: 0.15s; }
.stagger-in > *:nth-child(4) { animation-delay: 0.20s; }
.stagger-in > *:nth-child(5) { animation-delay: 0.25s; }
.stagger-in > *:nth-child(6) { animation-delay: 0.30s; }
.stagger-in > *:nth-child(7) { animation-delay: 0.35s; }
.stagger-in > *:nth-child(8) { animation-delay: 0.40s; }
.stagger-in > *:nth-child(9) { animation-delay: 0.45s; }
```

Apply `.stagger-in` class to:
- Dashboard greeting section wrapper
- Topic grid container
- Review queue list

### 3.2 Page transitions

**File:** `src/layouts/BaseLayout.astro`

Verify `<ViewTransitions />` from `astro:transitions` is in the `<head>`. If not, add it. This gives smooth page-to-page transitions matching prototype's `screenFadeIn` effect.

### 3.3 Mastery bar fill animation

**Files:** `TopicCard.tsx`, `DomainMastery.tsx`

Verify mastery bar fill has `transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1)`. Add if missing.

---

## Layer 4: Styling Detail Fixes

### 4.1 Search bar

**File:** `src/components/topics/SearchBar.tsx`

- Change `borderRadius` to `var(--radius-pill)` (999px) for pill shape
- Verify `background: var(--bg-card)`, `border: 1px solid var(--border)`, `width: 320px`
- Focus state: `borderColor: var(--border-glow)`, `boxShadow: 0 0 20px var(--glow-warm)`

**File:** `src/components/topics/TopicGrid.tsx`

- Move search bar inline with header (same flex row as title), not below it

### 4.2 Domain filter chips

**File:** `src/components/topics/DomainFilter.tsx` (or equivalent)

Inactive state:
- `border: 1px solid var(--border)` (must have border)
- `color: var(--text-secondary)`
- Hover: `borderColor: var(--border-warm)`, `color: var(--text-primary)`

Active state:
- `background: var(--glow-warm)`
- `borderColor: var(--border-glow)`
- `color: var(--text-accent)`

### 4.3 Topic grid responsive

**File:** `src/components/topics/TopicGrid.tsx`

Change grid to `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))` instead of fixed columns.

### 4.4 Review rating button colors

**File:** `src/pages/review.astro`

Align colors with warm palette (current uses standard red/orange/green/blue):

| Button | Current | Target |
|--------|---------|--------|
| Again | `#ef4444` (red) | `#e89090` (dusty rose) |
| Hard | `#f97316` (orange) | `#e8a86e` (peach-orange) |
| Good | `#22c55e` (green) | `#e8c468` (amber accent) |
| Easy | `#3b82f6` (blue) | `#6ecfb0` (teal) |

Background opacity pattern stays the same (~12% bg, ~25% border). Keep 4 buttons (improvement over prototype's 3).

### 4.5 Tab bar styling (topic detail)

**File:** `src/pages/topics/[...slug].astro`

- Border: `1px solid var(--border)` (not `--border-subtle`)
- Tab padding: `12px 20px`
- Active underline: `2px solid var(--text-accent)`, `borderRadius: 1px 1px 0 0`

### 4.6 Connected topic domain-colored dots

**File:** `src/components/layout/TOCSidebar.tsx`

Currently uses accent-colored dots for all connected topics. Should use domain-specific colors.

- Pass domain info through connections data (from frontmatter or topic collection lookup)
- Render dot with `background: domainColor`, `boxShadow: 0 0 6px domainColor` when hovered
- Fallback to `--text-accent` if domain unknown

---

## File Change Summary

| File | Changes |
|------|---------|
| `src/components/layout/MobileHeader.tsx` | Wire hamburger to Sheet drawer, replace hamburger char |
| `src/components/layout/IconRail.tsx` | DELETE |
| `src/components/dashboard/ReviewCTA.tsx` | DELETE |
| `src/components/layout/Sidebar.tsx` | Replace streak emoji |
| `src/components/layout/TOCSidebar.tsx` | Replace emoji icons, domain-colored dots |
| `src/components/topics/TopicCard.tsx` | Replace emoji icons |
| `src/components/topics/SearchBar.tsx` | Pill shape, focus styling |
| `src/components/topics/TopicGrid.tsx` | Move search inline, auto-fill grid, add stagger-in |
| `src/components/topics/DomainFilter.tsx` | Fix border/color states |
| `src/components/dashboard/RecentActivity.tsx` | Replace emoji icons |
| `src/components/mdx/TeachBack.tsx` | Replace emoji |
| `src/components/mdx/WhyPrompt.tsx` | Replace emoji |
| `src/components/mdx/CompareTable.tsx` | Replace check/cross chars |
| `src/components/mdx/CodePlayground.tsx` | Replace check/cross chars |
| `src/styles/global.css` | Add fadeInUp keyframe, stagger-in classes |
| `src/layouts/BaseLayout.astro` | Verify ViewTransitions |
| `src/pages/index.astro` | Content padding, stagger-in class, remove unused imports |
| `src/pages/topics/index.astro` | Content padding |
| `src/pages/topics/[...slug].astro` | Replace emoji, fix tab bar, remove unused import |
| `src/pages/review.astro` | Rating colors, replace decorative char |
| `src/pages/settings.astro` | Replace emoji with Lucide/icons |
