# BarberBrief — Implementation Plan

This document breaks the PRD into concrete implementation phases with tasks, dependencies, and deliverables.

---

## Phase 0: Project Scaffolding

**Goal:** Set up the repo, tooling, and infrastructure so development can begin immediately.

### Tasks

- [ ] Initialize Next.js 14 project with App Router (`create-next-app` with TypeScript, Tailwind, ESLint)
- [ ] Install core dependencies:
  - `@supabase/supabase-js`, `@supabase/ssr`
  - `shadcn/ui` CLI init + base components (Button, Input, Select, Dialog, Card, Dropdown, Tabs, Toast)
  - `qrcode.react`
  - `react-to-print`
  - `browser-image-compression`
  - `lucide-react` (icons)
  - `zod` (form validation)
  - `react-hook-form` + `@hookform/resolvers`
- [ ] Configure Tailwind with custom theme tokens (colors, fonts from PRD Section 9)
- [ ] Add Inter and JetBrains Mono fonts via `next/font`
- [ ] Set up Supabase project (create project, get API keys)
- [ ] Create `.env.local` template with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Add `.env.local` to `.gitignore`
- [ ] Create Supabase client utilities (`lib/supabase/client.ts` for browser, `lib/supabase/server.ts` for server components)
- [ ] Set up root layout with dark theme, fonts, and base styles

### Deliverable
A running Next.js app with Supabase connected, styled with the BarberBrief dark theme, ready for feature development.

---

## Phase 1: Database & Auth

**Goal:** Set up the database schema and authentication so users can sign up, log in, and have their data secured.

### Tasks

#### Database Setup
- [ ] Create `profiles` table (SQL migration)
- [ ] Create `briefs` table (SQL migration)
- [ ] Create `brief_specs` table (SQL migration)
- [ ] Create `brief_photos` table (SQL migration)
- [ ] Apply all Row-Level Security policies from PRD Section 7.2
- [ ] Create database trigger: auto-create `profiles` row on `auth.users` insert
- [ ] Create database trigger: auto-update `updated_at` on row modification
- [ ] Create `brief-photos` storage bucket with policies from PRD Section 7.3

#### Auth Implementation
- [ ] Build login page (`app/(auth)/login/page.tsx`)
  - Email/password form
  - Google OAuth button
  - Link to sign-up
- [ ] Build sign-up page (`app/(auth)/signup/page.tsx`)
  - Email/password form with confirmation
  - Google OAuth button
  - Link to login
- [ ] Implement OAuth callback route (`app/(auth)/callback/route.ts`)
- [ ] Create auth middleware (`middleware.ts`) to protect `/dashboard` and `/brief/*` routes
- [ ] Build password reset flow (request + confirm pages)
- [ ] Create authenticated layout (`app/(app)/layout.tsx`) with header showing user name/avatar and logout

### Deliverable
Users can sign up (email or Google), log in, and access protected routes. Database is ready for Brief data.

### Dependencies
- Phase 0 complete
- Supabase project created with auth providers configured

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

## Phase 5: Sharing, QR Code & Public View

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

## Phase 6: PDF Export & Print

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
- Phase 5 complete (Brief Card fully rendered with all data)

---

## Phase 7: Landing Page & Polish

**Goal:** Build the public-facing landing page and polish the entire app for launch.

### Tasks

#### Landing Page
- [ ] Build landing page (`app/page.tsx`)
  - Hero section: headline, subheadline, CTA to sign up
  - "How it works" section (3 steps with icons)
  - Example Brief Card preview (mock data)
  - Feature highlights
  - Final CTA
- [ ] Mobile-first responsive design
- [ ] SEO: meta tags, Open Graph, favicon, manifest

#### Polish
- [ ] Loading states for all async operations (skeleton screens, spinners)
- [ ] Error states and error boundaries
- [ ] Toast notifications for actions (saved, deleted, copied, etc.)
- [ ] Form validation error messages (inline, not just alerts)
- [ ] 404 page
- [ ] Responsive testing across breakpoints (375px, 430px, 768px, 1024px, 1440px)
- [ ] Keyboard navigation audit
- [ ] Color contrast check (WCAG AA)
- [ ] Lighthouse performance audit (target 90+ on mobile)

### Deliverable
Production-ready app with landing page, polished UX, and accessibility compliance.

### Dependencies
- All previous phases complete

---

## Phase Summary

| Phase | Name | Key Deliverable |
|-------|------|-----------------|
| 0 | Project Scaffolding | Running Next.js app with Supabase, themed and ready |
| 1 | Database & Auth | Users can sign up, log in, data is secured |
| 2 | Brief CRUD & Spec Form | Create, view, edit, delete Briefs with full specs |
| 3 | Photo Upload | Upload, reorder, delete reference photos |
| 4 | Dashboard | Grid view to manage all Briefs |
| 5 | Sharing & QR | Share via link/QR, public Brief Card view |
| 6 | PDF Export | Print or download Brief Card as PDF |
| 7 | Landing Page & Polish | Launch-ready with landing page and polished UX |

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
