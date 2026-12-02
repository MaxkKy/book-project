---
name: Book Catalog & Order System
description: A Thai-language book catalog and order-management tool for staff and end users.
colors:
  catalog-blue: "#2563eb"
  catalog-blue-dark: "#1d4ed8"
  catalog-blue-surface: "#eff6ff"
  catalog-blue-deep: "#1e40af"
  neutral-white: "#ffffff"
  neutral-soft: "#f9fafb"
  neutral-border: "#e5e7eb"
  neutral-border-input: "#d1d5db"
  neutral-text-muted: "#9ca3af"
  neutral-text-secondary: "#6b7280"
  neutral-text-body: "#374151"
  neutral-text-heading: "#111827"
  semantic-error: "#b91c1c"
  semantic-error-surface: "#fef2f2"
  semantic-success: "#15803d"
  semantic-success-surface: "#dcfce7"
  semantic-warning: "#b45309"
  semantic-warning-surface: "#fffbeb"
typography:
  display:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  title:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  full: "9999px"
  2xl: "1rem"
  xl: "0.75rem"
  lg: "0.5rem"
  md: "0.375rem"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.catalog-blue}"
    textColor: "{colors.neutral-white}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.catalog-blue-dark}"
    textColor: "{colors.neutral-white}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.neutral-soft}"
    textColor: "{colors.neutral-text-body}"
    rounded: "{rounded.lg}"
    padding: "6px 12px"
  input-default:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.neutral-text-body}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  input-focus:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.neutral-text-body}"
    rounded: "{rounded.xl}"
    padding: "10px 16px"
  card-default:
    backgroundColor: "{colors.neutral-white}"
    rounded: "{rounded.2xl}"
    padding: "12px"
  card-selected:
    backgroundColor: "{colors.catalog-blue-surface}"
    rounded: "{rounded.2xl}"
    padding: "12px"
---

# Design System: Book Catalog & Order System

## Overview

**Creative North Star: "The Well-Ordered Shelf"**

This is a system built around legibility at speed. Every screen answers one question for one role: staff scan orders to update them, users browse books to claim them. The visual language reinforces that contract — a cool, dependable blue signals every action worth taking, neutral grays hold all the ambient information, and nothing decorates for its own sake. The shelf is well-ordered because the work demands it, not because it looks good.

The density is moderate: enough breathing room to avoid cognitive overload, tight enough for a staff member repeating the same task across thirty orders in a morning shift. The system lives in Thai, which means generosity with line-height and label clarity. Motion is present but deferential — it confirms actions and reveals new state, never performs.

**Key Characteristics:**
- Blue-on-white as the only accent; every other hue is functional (error, success, warning)
- Rounded corners that signal approachability without whimsy (cards at 1rem, inputs at 0.75rem)
- Flat surfaces by default; shadow appears only under containers and in selection state
- 150ms spring transitions on interactive elements; 200ms for navigation reveals
- Full Thai copy; no English in user-facing text

## Colors

A single accent blue against a cool neutral base — authority and clarity in one move.

### Primary
- **Catalog Blue** (`#2563eb`): The system's one voice. Used on primary buttons, selection state (card border and background tint), active nav links, link text, focus rings, and the wordmark placeholder. Its rarity outside interactive elements is what gives it weight.
- **Catalog Blue Dark** (`#1d4ed8`): Hover state for Catalog Blue surfaces. Applied as `hover:bg-blue-700` on buttons and nav items.
- **Catalog Blue Surface** (`#eff6ff`): Low-saturation tinted surface for selected cards, category badge backgrounds, and the empty-state icon container. Never used at full strength.
- **Catalog Blue Deep** (`#1e40af`): Used specifically on price text (`฿xxx.xx`) where high-contrast blue-on-white emphasizes the financial value without competing with interactive elements.

### Neutral
- **Page White** (`#ffffff`): Card backgrounds, navbar, auth form panels. The default surface.
- **Soft Gray** (`#f9fafb`): Login and register page background. One step off white to lift the form panel.
- **Border Gray** (`#e5e7eb`): Card borders, dividers, and container outlines at rest.
- **Input Border** (`#d1d5db`): Input stroke in its default state.
- **Placeholder Gray** (`#9ca3af`): Input placeholder text.
- **Secondary Text** (`#6b7280`): Supporting information — stock counts, timestamps, secondary labels.
- **Body Text** (`#374151`): Standard paragraph text, nav links, form values.
- **Heading Text** (`#111827`): Primary headings, card titles, strong labels.

### Semantic
- **Error** (`#b91c1c`) on **Error Surface** (`#fef2f2`): Validation messages, error alerts with `role="alert"`. Paired with a `border-red-200` stroke.
- **Success** (`#15803d`) on **Success Surface** (`#dcfce7`): FREE book badge, success confirmation messages.
- **Warning** (`#b45309`) on **Warning Surface** (`#fffbeb`): Inprogress order status badge (amber).
- **BUY accent** (`#c2410c`) on `#ffedd5`: BUY book badge. Orange-family, distinct from both warning and error.

### Named Rules
**The One Voice Rule.** Catalog Blue appears on interactive elements and selection state only. It is not used for decorative highlights, illustrations, or section backgrounds. Its scarcity is the signal.

**The Semantic-Only Color Rule.** Red, green, orange, and amber appear only in explicit status and feedback contexts (badge, alert, order status chip). Never use them for general decoration or layout hierarchy.

## Typography

**Display / Body Font:** Geist Sans (variable), fallback `ui-sans-serif, system-ui, sans-serif`
**Mono Font:** Geist Mono — reserved for code or technical output (not currently used in UI)

**Character:** Geist Sans is clean and neutral with a slight technical edge — appropriate for a tool that handles operational data. Its variable weight axis lets the system achieve hierarchy through weight without switching families.

### Hierarchy
- **Display** (700, 1.25rem / 20px, lh 1.4): Section headings and auth form titles (เข้าสู่ระบบ, สมัครสมาชิก). One per screen.
- **Title** (600, 1rem / 16px, lh 1.5): Empty-state headings, card section labels, strong in-context text.
- **Body** (400–500, 0.875rem / 14px, lh 1.6): Card titles use 600 at this size. Nav links, form values, and descriptive copy use 400–500 at 14px. The 14px base fits the moderate density of a task tool viewed at a desk.
- **Label** (500, 0.75rem / 12px, lh 1.4): Status badges, helper text, validation errors, metadata (`จำนวนทั้งหมด: X เล่ม`). Letter-spacing is not applied; the small size alone differentiates it.

### Named Rules
**The Weight Rule.** Hierarchy is expressed through font-weight and size, not color. Heading text uses `font-bold` (700) or `font-semibold` (600) in `neutral-text-heading`. Body text uses `font-medium` (500) or normal (400) in `neutral-text-body`. Do not apply Catalog Blue to text to create hierarchy.

## Layout

The system uses a responsive grid with a `max-w-7xl` center container (`1280px`) and `px-6` horizontal padding. The main book catalog renders a fluid multi-column grid: 1 column on mobile, 2 at sm (640px), 3 at md (768px), 4 at lg (1024px), 5 at xl (1280px). This aggressive column count accommodates dense browsing — the shelf metaphor made literal.

Staff pages (order management, book form) use narrower containers: `max-w-3xl` for order lists (readable at a glance), `max-w-md` for the book form (single-task focus), `max-w-sm` for auth forms (centered, minimal distraction).

The navbar is sticky with `top-0 z-40`. All content areas use `p-6` as the base page padding. Card internal rhythm uses `p-3` with `space-y-1` for metadata rows. The vertical rhythm within forms uses `gap-4` between field groups.

The `max-w-7xl mx-auto` pattern is used consistently for all content areas, creating a predictable horizontal frame across all roles.

## Elevation & Depth

The system is **flat by default with contextual shadow**. Depth is not used for decoration; it appears as a response to surface type or state.

### Shadow Vocabulary
- **Container shadow** (`shadow-sm` / `box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): Applied to all panel containers — cards, auth forms, the book form panel, order cards. Lifts the surface off the page background without drama.
- **Selected state shadow** (`shadow-md` / `box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` + `ring-1 ring-blue-100`): Applied to selected book cards alongside the Catalog Blue border. Communicates active selection through both light and color.
- **Navbar** (`shadow-sm` + `backdrop-blur-md` on `bg-white/80`): The navbar uses a glass surface — semi-transparent white with blur — rather than a solid background. This keeps it visually lightweight while remaining legible.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadow and ring appear only in response to state: a card gains `shadow-md` when selected; a container gains `shadow-sm` to separate it from the page. Never add shadow purely for visual interest.

## Shapes

The system uses a **graduated radius scale**: large radii on containers, medium on interactive controls, small on administrative elements, full-round on badges.

- **Cards and panels** (`rounded-2xl` / 1rem): Book cards, auth form panels. The largest radius in the system. Softens the grid's rigidity and signals that these are browsable, touchable objects.
- **Inputs, primary buttons, and CTAs** (`rounded-xl` / 0.75rem): The interactive layer. Consistent radius across text inputs, primary submit buttons, and CTA links.
- **Nav links, selects, and secondary controls** (`rounded-lg` / 0.5rem): A step down from interactive controls. Used on nav pill hover states, dropdown selects, and administrative buttons.
- **Small controls and thumbnails** (`rounded-md` / 0.375rem): Book image preview thumbnails, minor utility buttons.
- **Status badges and chips** (`rounded-full` / 9999px): Category labels, FREE/BUY status badges, order status chips. Full-round pill shape distinguishes metadata from interactive controls at a glance.

**The image top edge** on book cards uses `rounded-t-2xl` to match the card container's outer radius — the image bleeds to the rounded corner cleanly.

### Named Rules
**The Radius Hierarchy Rule.** The larger the surface, the larger the radius. Cards (1rem) > controls (0.75rem) > nav items (0.5rem) > thumbnails (0.375rem) > badges (full). Never apply a smaller radius to a surface that contains a larger-radius element.

## Components

### Buttons
Efficient and direct — full-width on mobile, fit-content in context, never ambiguous about what they do.

- **Shape:** Gently curved (0.75rem radius / `rounded-xl`)
- **Primary:** Catalog Blue background (`#2563eb`), white text, `font-semibold`, `text-sm`, padding `py-2.5 px-4` (forms) or `py-2 px-5` (inline CTAs)
- **Hover / Active:** Background shifts to Catalog Blue Dark (`#1d4ed8`); `active:scale-95` or `active:scale-[0.98]` for tactile press feedback. 150ms `transition-all`.
- **Disabled:** `opacity-50 cursor-not-allowed`. The button remains in place; it does not disappear or reflow.
- **Loading state:** Text changes to Thai in-progress copy (กำลังสั่งซื้อ..., กำลังเข้าสู่ระบบ...). `aria-busy={true}` is set.
- **Secondary / Ghost:** Gray background (`bg-gray-100`) with gray text; `rounded-lg`. Used for destructive-lite actions (ลบรูป) and cancel operations.

### Chips / Badges
Small, pill-shaped, never interactive — purely informational metadata.

- **Category chip:** `border border-blue-200 bg-blue-50 text-blue-700` — Catalog Blue family, signals the book's category.
- **FREE status:** `bg-green-100 text-green-700` — success semantic color; borrowable at no cost.
- **BUY status:** `bg-orange-100 text-orange-700` — orange accent; signals a purchase transaction.
- **Order status (Receive):** `bg-blue-50 text-blue-700 border-blue-200`
- **Order status (Inprogress):** `bg-amber-50 text-amber-700 border-amber-200`
- **Order status (Outofstock):** `bg-red-50 text-red-700 border-red-200`
- All chips use `text-xs font-medium px-2 py-0.5 rounded-full`.

### Cards / Containers
The book card is the system's signature component — it carries the selection state and all book metadata in a compact vertical layout.

- **Corner Style:** Softly curved (1rem / `rounded-2xl`); image corners match at top (`rounded-t-2xl`)
- **Background (default):** Page White (`#ffffff`) with `border-gray-200`
- **Background (selected):** Catalog Blue Surface (`#eff6ff`) with `border-blue-500 shadow-md ring-1 ring-blue-100`
- **Shadow Strategy:** `shadow-sm` at rest; `shadow-md` on selection (see Elevation)
- **Internal Padding:** `p-3` on the content area; image is edge-to-edge (no padding on the image wrapper)
- **Selection transition:** `transition-[border-color,background-color,box-shadow] duration-150 ease-out` — border and background shift together on click
- **Interactive area:** The image + upper card area has `role="checkbox"`, `aria-checked`, and `tabIndex=0` with `focus-visible:ring-2`

### Inputs / Fields
- **Style:** Stroke (`border border-gray-300`), white background, `rounded-xl`, `px-4 py-2.5`, `text-sm`
- **Focus:** Border shifts to Catalog Blue (`border-blue-500`) with a soft blue ring (`focus:ring-2 focus:ring-blue-500/20`). No background change. Transition: 150ms.
- **Error:** Validation errors appear as `text-xs text-red-600 font-medium` below the field. No red border on the input itself — the message carries the signal.
- **Caret color:** `#2563eb` (matches Catalog Blue, set globally in `globals.css`)
- **Placeholder:** `placeholder-gray-400` — clearly lighter than entered text

### Navigation
- **Style:** Sticky top bar, `bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm`. Glass surface that keeps the page content visible through it on scroll.
- **Wordmark:** Catalog Blue (`text-blue-600 font-bold text-xl`), linked to `/`, shows the logged-in user's name as a placeholder.
- **Nav links:** `text-sm font-medium text-gray-600`, pill hover: `hover:text-blue-600 hover:bg-blue-50 rounded-lg`. 150ms `transition-all`.
- **Active / current page:** No explicit active style in the current implementation; hover state is the only visual affordance.
- **Logout button:** Primary button style in the nav (`bg-blue-600 text-white rounded-lg`).
- **Mobile:** Hamburger button (`aria-label`, `aria-expanded`) toggles a dropdown below the bar. The dropdown slides in with `motion-safe:animate-nav-slide-in` (200ms spring, translateY -8px → 0).

### Skeleton Loading
A `PostSkeleton` component is used across all pages during data fetch. It renders animated gray placeholder shapes that match the page layout. This prevents layout shift and communicates that content is incoming — not absent.

## Do's and Don'ts

### Do:
- **Do** use Catalog Blue (`#2563eb`) exclusively for interactive elements, selection state, and links. Its scarcity is what makes it meaningful.
- **Do** use `rounded-2xl` on card and panel containers, `rounded-xl` on inputs and primary buttons. Keep the radius hierarchy intact.
- **Do** use semantic color pairs together: error text (`#b91c1c`) always on error surface (`#fef2f2`); FREE badge text (`#15803d`) always on `#dcfce7`. Never swap surfaces.
- **Do** apply `motion-safe:` before every animation class. The system supports `prefers-reduced-motion` unconditionally.
- **Do** write all UI copy in Thai. Any English string in a user-facing element is a defect per the product's Thai-by-default principle.
- **Do** use `role="alert"` on error messages and `role="status"` on success messages so screen readers announce them without user navigation.

### Don't:
- **Don't** add color outside the established palette. The system has one accent (blue) and four semantic hues (red, green, orange/amber). Introducing a fifth accent requires a full design review.
- **Don't** use `shadow-lg` or heavier shadows. The system is flat-by-default; heavy shadows clash with its operational tone.
- **Don't** mix English and Thai in the same sentence or label. The polish pass already corrected mixed-language strings — do not reintroduce them.
- **Don't** use `font-bold` (700) on body text or `font-normal` (400) on headings. The Weight Rule keeps hierarchy unambiguous.
- **Don't** place interactive controls (buttons, inputs) inside badge/chip elements. Chips are always read-only status indicators.
- **Don't** suppress `focus-visible` styles. The harden pass established keyboard-accessible focus rings; removing them breaks WCAG 2.1 AA compliance.
