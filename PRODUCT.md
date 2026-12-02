# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**End users (Role: User)** — Members of the public or registered customers. They browse the book catalog, place orders, and track order status. Primary task: find and request books quickly.

**Staff (Role: Product, StockManage, HumanResource, Admin)** — Internal team members who keep the catalog and operations running:
- **Product** — adds and manages book listings and categories, uploads cover images
- **StockManage / Admin** — views and updates order statuses (Receive → Inprogress → Outofstock)
- **HumanResource / Admin** — manages user accounts and assigns roles
- **Admin** — full access across all workflows

## Product Purpose

A bilingual-Thai book catalog and order-management system. End users browse a catalog of FREE and BUY books, select titles, set quantities, and place orders. Staff manage the catalog, process orders, and control user access.

**Success for an end user:** find a wanted book and place an order in under a minute.
**Success for staff:** keep order status accurate and the catalog up to date without friction.

## Positioning

An internal-first tool that doubles as a customer-facing catalog — a single Next.js app where both user groups share one authentication flow and the UI adapts to the caller's role. No external marketplace or third-party catalog platform required.

## Operating Context

- Served in Thai (lang="th"); all UI copy is Thai.
- Books carry a **status** of either `FREE` (borrowed / accessed at no cost) or `BUY` (purchased at a listed price in Thai Baht).
- Order lifecycle: `Inprogress` (default after order placed) → `Receive` (confirmed) or `Outofstock` (unavailable). Staff update status manually.
- Book cover images are uploaded to Cloudinary; displayed with a local fallback (`/images/notImage.jpeg`).
- Authentication is cookie-based (argon2 password hashing, JWT). Sessions expire server-side.

## Capabilities and Constraints

- Book catalog with categories, stock quantity, price, and cover image.
- Cart-style multi-select on the main page: users pick N books with quantities and submit as one order.
- Role-gated routes via `ProtectRoute` HOC; unauthorized users are redirected or shown a FORBIDDEN state.
- **Undecided:** product/brand name — currently none. The navbar shows the logged-in user's name as the wordmark placeholder.
- **Undecided:** whether end users can view their own order history (the data model supports it; the UI does not currently expose it).
- PostgreSQL via Prisma. Image storage via Cloudinary (multer-storage-cloudinary). No search or pagination beyond role/name filter on the user-management page.

## Brand Commitments

No name, logo, or visual brand identity has been established. The color foundation is blue (Tailwind blue-600 `#2563eb`) used for primary actions, selection state, and the wordmark placeholder.

## Evidence on Hand

- Running codebase with all core flows implemented (browse, order, manage books, manage orders, manage users).
- Prisma schema at `prisma/schema.prisma`.
- No testimonials, press, or external benchmarks exist. Future work must not fabricate them.

## Product Principles

1. **Task first.** Every screen exists to let one role complete one job. Navigation, decoration, and information density answer to the task, not the reverse.
2. **Role clarity over feature richness.** Each role sees only the tools they need. Invisible controls are safer and faster than disabled ones.
3. **Thai by default.** All copy, error messages, and labels are Thai. Any English string is a defect.
4. **Catalog integrity.** Stock counts, prices, and order statuses are factual operational data. The UI must never show stale or invented values.
5. **Small team, low ceremony.** The workflow is lightweight: no approval chains, no multi-step confirmations. Speed and correctness outrank process overhead.

## Accessibility & Inclusion

- Thai (th) lang attribute is set on `<html>`.
- Target: WCAG 2.1 AA. Keyboard navigation and screen-reader support are in progress (see recent harden pass).
- No right-to-left requirement. No other locale support planned.
