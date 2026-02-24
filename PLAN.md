# BarberBrief — Implementation Plan

This document breaks the PRD into concrete implementation phases with tasks, dependencies, and deliverables.

---

## Phase 0: Project Scaffolding

**Goal:** Set up the repo, tooling, and infrastructure so development can begin immediately.

### Tasks

- [x] Initialize Next.js 14 project with App Router (TypeScript, Tailwind, ESLint)
- [x] Install core dependencies:
  - `@supabase/supabase-js`, `@supabase/ssr`
  - `shadcn/ui` CLI init + base components (Button, Input, Select, Dialog, Card, Dropdown, Tabs, Toast, Switch, Avatar, Separator)
  - `qrcode.react`, `react-to-print`, `browser-image-compression`
  - `lucide-react`, `zod`, `react-hook-form`, `@hookform/resolvers`
- [x] Configure Tailwind with custom barbershop theme tokens (gold `#C8A45A`, dark bg `#0A0A0A`)
- [x] Add Inter font via `next/font`
- [x] Create `.env.example` with all required env vars
- [x] Create Supabase client utilities (`lib/supabase/client.ts`, `lib/supabase/server.ts`)
- [x] Set up root layout with dark theme and base styles
- [x] Set up auth middleware (`middleware.ts`) — protects client + barber routes
- [x] Create landing page with dual CTAs (Client + Barber)
- [x] Stub auth pages (login, signup, callback route)
- [x] Stub client dashboard + barber dashboard
- [x] Define TypeScript types for all DB tables (`lib/types.ts`)
- [x] Create full DB migration (`supabase/migrations/001_initial_schema.sql`)
  - All tables including `barber_profiles`, `barber_photos`, `barber_availability`, `appointments`
  - All RLS policies
  - `handle_new_user` trigger
  - `handle_updated_at` trigger
  - Indexes

### Deliverable
Running Next.js app with Supabase structure, dark barbershop theme, dual-role routing, and complete DB schema ready for feature implementation.

---

## Phase 1: Database & Auth

**Goal:** Set up the database schema and authentication so clients and barbers can sign up, log in, and access role-appropriate routes.

### Tasks

#### Database Setup
- [ ] Apply migration `001_initial_schema.sql` to Supabase project
- [ ] Create `brief-photos` storage bucket (client reference images)
- [ ] Create `barber-portfolio` storage bucket (barber portfolio photos)
- [ ] Configure storage bucket policies (RLS per PRD Section 7.3)

#### Auth Implementation
- [ ] Build login page (`app/(auth)/login/page.tsx`)
  - Email/password form + Google OAuth button
- [ ] Build sign-up page (`app/(auth)/signup/page.tsx`)
  - Role selection step: "I'm a Client" / "I'm a Barber"
  - Email/password form; passes `role` in `raw_user_meta_data` so trigger sets it on `profiles`
  - Google OAuth (role selection before OAuth redirect)
- [ ] Implement OAuth callback route (`app/auth/callback/route.ts`)
- [ ] Build password reset flow (request + confirm pages)
- [ ] Build client authenticated layout (`app/(client)/layout.tsx`) — header with avatar + logout
- [ ] Build barber authenticated layout (`app/(barber)/layout.tsx`) — different nav items
- [ ] Update middleware to route clients → `/dashboard` and barbers → `/barber/dashboard` after login

### Deliverable
Both clients and barbers can sign up (email or Google), log in, and land on their respective dashboards.

### Dependencies
- Phase 0 complete
- Supabase project created with email + Google auth providers configured

---

## Phase 2: Brief CRUD & Spec Form

**Goal:** Users can create, read, update, and delete Briefs with full spec data.

### Tasks

#### Data Layer
- [ ] Create TypeScript types for all database tables (`lib/types/database.ts`)
- [ ] Create Supabase query helpers:
  - `getBriefs(userId)` — list all briefs for a user
  - `getBriefById(briefId)` — get brief with specs and photos
  - `getBriefByShareToken(token)` — get public brief by share token
  - `createBrief(data)` — create brief + specs in a transaction
  - `updateBrief(briefId, data)` — update brief metadata
  - `updateBriefSpecs(briefId, specs)` — update spec fields
  - `deleteBrief(briefId)` — delete brief (cascades to specs + photos)
  - `toggleBriefPublic(briefId, isPublic)` — toggle share visibility

#### Spec Form
- [ ] Build `BriefSpecForm` component
  - All fields from PRD Section 4.4
  - Dropdowns for guard lengths, fade type, taper style, neckline, part side, part style, beard work
  - Toggle for lineup
  - Conditional rendering: part style only shows if part side !== "none"
  - Free-text areas for texture notes, styling notes, barber notes
  - Form validation with Zod schema
  - `react-hook-form` integration
- [ ] Build "Create Brief" page (`app/(app)/brief/new/page.tsx`)
  - Step 1: Title input
  - Step 2: Spec form
  - Step 3: Review + save (photos added separately or in same flow)
  - Save creates `briefs` + `brief_specs` rows
- [ ] Build "Edit Brief" page (`app/(app)/brief/[id]/edit/page.tsx`)
  - Pre-populate form with existing data
  - Save updates both tables

#### Brief Detail View
- [ ] Build `BriefView` component — renders the full Brief Card layout (specs + photos placeholder)
- [ ] Build Brief detail page (`app/(app)/brief/[id]/page.tsx`)
  - Shows BriefView
  - Action buttons: Edit, Share, Delete, Download PDF
  - Share toggle (public/private)
  - Copy link button
- [ ] Build delete confirmation modal

### Deliverable
Users can create Briefs with full spec data, view them, edit them, and delete them.

### Dependencies
- Phase 1 complete (auth + database)

---

## Phase 3: Photo Upload

**Goal:** Users can upload, view, reorder, and delete reference photos on their Briefs.

### Tasks

- [ ] Build `BriefPhotoUpload` component
  - Drag-and-drop zone + file picker
  - Client-side validation (file type, size limit)
  - Client-side image compression using `browser-image-compression`
  - Upload to Supabase Storage at path `{user_id}/{brief_id}/{filename}`
  - Create `brief_photos` row with `storage_path` and `sort_order`
  - Progress indicator during upload
  - Thumbnail preview after upload
  - Max 4 photos enforcement
- [ ] Implement photo reordering (drag-and-drop to change `sort_order`)
- [ ] Implement photo deletion (remove from storage + delete DB row)
- [ ] Build `PhotoCarousel` component for Brief Card view
  - Swipeable on mobile
  - Dot indicators
  - Loads images from Supabase Storage public URLs
- [ ] Integrate photo upload into Create Brief and Edit Brief flows
- [ ] Add photo thumbnails to dashboard Brief cards

### Deliverable
Full photo management — upload, preview, reorder, delete — integrated into the Brief creation/editing flow and displayed in the Brief Card.

### Dependencies
- Phase 2 complete (Brief CRUD exists to attach photos to)
- Supabase Storage bucket configured

---

## Phase 4: Dashboard

**Goal:** Users see all their Briefs in a clean, manageable grid.

### Tasks

- [ ] Build `BriefCard` component (dashboard tile)
  - Thumbnail of first photo (or placeholder if no photos)
  - Brief title
  - Last modified date
  - Quick-action menu (Edit, Share, Delete)
- [ ] Build `BriefGrid` component
  - Responsive grid: 2 columns on mobile, 3 on tablet, 4 on desktop
  - Sort controls: Recent, Alphabetical, Created date
- [ ] Build `EmptyState` component
  - Friendly message + illustration
  - CTA button to create first Brief
- [ ] Build dashboard page (`app/(app)/dashboard/page.tsx`)
  - Fetch user's Briefs
  - Render BriefGrid or EmptyState
  - "New Brief" floating action button (mobile) / header button (desktop)
- [ ] Add loading skeleton states for Brief cards

### Deliverable
Fully functional dashboard where users manage all their Briefs.

### Dependencies
- Phase 2 + Phase 3 complete

---

## Phase 5: Barber Profiles & Portfolio

**Goal:** Barbers can build a public profile with portfolio photos and set their availability.

### Tasks

#### Barber Profile
- [ ] Build barber profile edit page (`app/(barber)/profile/edit/page.tsx`)
  - Shop name, bio, city/state, phone, Instagram handle, years experience
  - Zod schema + react-hook-form
  - Save to `barber_profiles` table
- [ ] Build barber public profile page (`app/barbers/[username]/page.tsx`)
  - Fetch barber by username (or ID-based slug)
  - Display: name, shop, bio, location, years experience
  - Portfolio photo grid
  - "Book Appointment" CTA (links to booking flow if `is_accepting_bookings`)

#### Portfolio Management
- [ ] Build `BarberPortfolio` component
  - Photo upload (up to 20 photos, max 8MB each)
  - Client-side compression via `browser-image-compression`
  - Upload to `barber-portfolio` Supabase Storage
  - Optional caption per photo
  - Reorder drag-and-drop
  - Delete photo (removes from storage + DB)
- [ ] Build barber discovery page (`app/barbers/page.tsx`)
  - Search by name or city
  - Grid of `BarberProfileCard` tiles with photo, name, shop, city

#### Availability Setup
- [ ] Build `BarberAvailabilityForm` component
  - 7-day week grid with toggles per day
  - Start/end time pickers per active day
  - Save to `barber_availability` table
- [ ] Build availability management page (`app/(barber)/availability/page.tsx`)

### Deliverable
Barbers have public profiles with portfolio photos. Clients can discover and browse barbers.

### Dependencies
- Phase 1 complete (auth + role system)
- Phase 3 complete (photo upload patterns established)

---

## Phase 6: Sharing, QR Code & Public View

**Goal:** Briefs can be shared via link or QR code and viewed by anyone without login.

### Tasks

#### Public Brief View
- [ ] Build public share page (`app/share/[token]/page.tsx`)
  - Fetch brief by `share_token` (RLS allows public read)
  - Render `BriefView` component (same card layout as authenticated view)
  - No edit/delete controls
  - "Create your own BarberBrief" CTA at bottom
  - SEO meta tags (Open Graph) for link previews

#### Share Controls
- [ ] Add share toggle to Brief detail page (is_public on/off)
  - When toggled on, generate/reveal the share URL
  - When toggled off, show "This Brief is private" message
- [ ] "Copy Link" button with toast confirmation
- [ ] Build `BriefQRCode` component
  - Renders QR code for the share URL using `qrcode.react`
  - "Download QR" button (saves as PNG)
  - Styled to match BarberBrief theme (dark card with white QR)

### Deliverable
Users can share their Brief via URL or QR code. Barbers (or anyone) can view the Brief Card without logging in.

### Dependencies
- Phase 4 complete (Brief data + photos fully functional)

---

## Phase 7: Appointment Booking

**Goal:** Clients can book appointments with barbers, optionally attaching a Brief. Barbers manage their schedule.

### Tasks

#### Booking Flow (Client)
- [ ] Build date picker component (`DatePicker.tsx`)
  - Fetches barber's `barber_availability` to determine available days
  - Highlights available dates on calendar
- [ ] Build time slot picker (`SlotPicker.tsx`)
  - Given a date, fetches barber's availability and existing appointments
  - Renders available time slots as a grid; grays out booked slots
- [ ] Build booking confirmation modal (`BookingConfirmModal.tsx`)
  - Shows selected barber, date, time
  - Optional: attach one of client's Briefs (dropdown)
  - Optional: client notes
  - Submit creates an `appointments` row with `status = 'pending'`
- [ ] Build client appointments list page (`app/(client)/appointments/page.tsx`)
  - Upcoming appointments: barber name, date/time, status, attached Brief
  - Past appointments section
  - Cancel button (sets `status = 'cancelled'`)

#### Appointment Management (Barber)
- [ ] Build barber schedule view (`app/(barber)/dashboard/page.tsx`)
  - Weekly calendar view of appointments
  - Each slot shows client name, time, status
  - Click slot → appointment detail: client name, attached Brief link/preview, notes
- [ ] Confirm / cancel appointment actions
  - Barber can confirm a pending appointment → `status = 'confirmed'`
  - Barber can cancel → `status = 'cancelled'`
  - Barber can mark complete → `status = 'completed'`
- [ ] Barber can view attached BarberBrief Card inline (read-only `BriefView`)
- [ ] Barber can add post-appointment notes (`barber_notes` field)

### Deliverable
Full booking loop: clients find barbers, pick slots, attach their Brief, confirm. Barbers see their schedule and client Briefs.

### Dependencies
- Phase 5 complete (barber profiles + availability set up)
- Phase 4 complete (Brief data available to attach)

---

## Phase 8: PDF Export & Print

**Goal:** Users can download or print a clean PDF of their Brief Card.

### Tasks

- [ ] Build `PrintableBriefCard` component
  - Optimized layout for A4/Letter portrait
  - White background for print (override dark theme)
  - All specs in a clean table layout
  - Photos in a 2x2 grid (or 1-up if fewer)
  - BarberBrief branding/watermark at bottom
  - QR code in corner for digital reference
- [ ] Integrate `react-to-print` on the Brief detail page
  - "Print" button triggers browser print dialog with `PrintableBriefCard`
- [ ] Add "Download PDF" button (optional, using `html2canvas` + `jsPDF` if browser print isn't sufficient)
- [ ] Test print output across Chrome, Safari, Firefox

### Deliverable
Users can print or download a clean PDF of their Brief Card to bring to the barbershop.

### Dependencies
- Phase 6 complete (Brief Card fully rendered with all data)

---

## Phase 9: Landing Page & Polish

**Goal:** Build the public-facing landing page and polish the entire app for launch.

### Tasks

#### Landing Page
- [x] Build landing page (`app/page.tsx`) — scaffolded in Phase 0 (stub)
- [ ] Expand landing page with full content:
  - Hero section: dual CTA — "Build My Brief" (client) + "I'm a Barber" (barber)
  - "How it works" section split by role: Client flow (3 steps) + Barber flow (3 steps)
  - Example Brief Card preview (mock data)
  - Feature highlights grid
  - Final CTA
- [ ] Mobile-first responsive design
- [ ] SEO: meta tags, Open Graph, favicon, manifest

#### Polish
- [ ] Loading states for all async operations (skeleton screens, spinners)
- [ ] Error states and error boundaries
- [ ] Toast notifications for actions (saved, deleted, copied, booked, confirmed, etc.)
- [ ] Form validation error messages (inline, not just alerts)
- [ ] 404 page
- [ ] Responsive testing across breakpoints (375px, 430px, 768px, 1024px, 1440px)
- [ ] Keyboard navigation audit
- [ ] Color contrast check (WCAG AA)
- [ ] Lighthouse performance audit (target 90+ on mobile)

### Deliverable
Production-ready app with landing page, polished dual-role UX, and accessibility compliance.

### Dependencies
- All previous phases complete

---

## Phase Summary

| Phase | Name | Key Deliverable |
|-------|------|-----------------|
| 0 | Project Scaffolding | Next.js app, dual-role routing, full DB schema, dark theme |
| 1 | Database & Auth | Client + barber sign-up with role routing, data secured |
| 2 | Brief CRUD & Spec Form | Create, view, edit, delete Briefs with full specs |
| 3 | Photo Upload | Client reference photos — upload, reorder, delete |
| 4 | Dashboard | Client Brief grid + upcoming appointments section |
| 5 | Barber Profiles & Portfolio | Barber profile, portfolio photos, availability setup |
| 6 | Sharing & QR | Brief shareable via link/QR, public Brief Card view |
| 7 | Appointment Booking | Client books barber, attaches Brief; barber manages schedule |
| 8 | PDF Export | Print or download Brief Card as PDF |
| 9 | Landing Page & Polish | Launch-ready with dual-role landing page and polished UX |

---

## Development Guidelines

### Code Organization
```
src/
├── app/                    # Next.js App Router pages and layouts
├── components/             # React components (organized by feature)
│   ├── ui/                 # shadcn/ui primitives
│   ├── brief/              # Brief-related components
│   ├── dashboard/          # Dashboard components
│   ├── layout/             # Header, nav, footer
│   └── shared/             # Reusable across features
├── lib/
│   ├── supabase/           # Supabase client setup
│   ├── types/              # TypeScript types
│   ├── validators/         # Zod schemas
│   ├── utils/              # Helper functions
│   └── constants/          # Enums, dropdown options, etc.
├── hooks/                  # Custom React hooks
└── styles/                 # Global styles, Tailwind config extensions
```

### Conventions
- **TypeScript:** Strict mode enabled. No `any` types.
- **Components:** Function components with named exports. Props typed with interfaces.
- **Data fetching:** Server Components for initial data loads. Client Components for interactive forms.
- **Form handling:** `react-hook-form` + `zod` for all forms.
- **Error handling:** Try/catch with user-friendly toast messages. Log errors for debugging.
- **Naming:** PascalCase for components, camelCase for functions/variables, kebab-case for files.
- **Commits:** Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`).

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=       # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=  # Supabase anonymous key
SUPABASE_SERVICE_ROLE_KEY=      # Server-side only, for admin operations
NEXT_PUBLIC_BASE_URL=           # App URL for share links (e.g., https://barberbrief.com)
```
