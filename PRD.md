# BarberBrief — Product Requirements Document

## 1. Overview

**Product Name:** BarberBrief
**Type:** Full-stack web application (mobile-first)
**One-liner:** A tool that lets barbershop clients save their haircut preferences and reference photos so they never have to explain their cut from scratch again.

### Problem Statement

Every time a client visits a new barber — or even returns to their regular one — they struggle to communicate exactly what they want. Guard numbers get forgotten, fade preferences are described vaguely, and reference photos are buried in camera rolls. The result: inconsistent cuts and wasted chair time.

### Solution

BarberBrief lets clients build a structured "Brief" — a digital haircut spec card with reference photos, guard lengths, fade/taper preferences, and styling notes. The Brief is shareable via link or QR code, printable as a PDF, and always accessible on their phone.

---

## 2. Target Users

| Persona | Role | Description |
|---------|------|-------------|
| **Barbershop Client** | Primary | Anyone who gets regular haircuts and wants consistency. Typically male, 18–45, uses their phone at the shop. Creates Briefs, books appointments, shares spec cards. |
| **Barber / Stylist** | Primary | Professional barbers who create shop profiles, manage their haircut portfolio, post reference photos, and accept bookings through the platform. Full account required. |

### User Role System

Two distinct account types exist at sign-up. Role determines the dashboard, features, and data access for each user.

| Account Type | Signs Up As | Key Capabilities |
|---|---|---|
| **Client** | "I'm a Client" | Create Briefs, upload reference photos, book barbers, share Brief Card |
| **Barber** | "I'm a Barber" | Build shop profile, upload portfolio, set availability, view booked client Briefs, manage appointments |

---

## 3. Core User Flows

### 3.1 Client Flow

```
1. Client signs up → selects "I'm a Client"
2. Client creates a new Brief ("Summer Cut", "Work Look", "Temp Fade")
3. Client uploads 1–4 reference photos
   - Inspo shots from the internet
   - Photos of their own fresh cut
4. Client fills out the structured spec form
   - Guard lengths (sides, top, back)
   - Fade type (low / mid / high / skin / none)
   - Taper preferences (natural / pointed / squared)
   - Part placement (left / right / none)
   - Texture and styling notes (free text)
   - Barber notes (free text — "don't touch the beard", etc.)
5. App generates a BarberBrief Card
   - Clean summary layout with photos + specs
   - Unique shareable URL + QR code
6. Client optionally books a barber directly through the app
   - Attaches their Brief to the booking
   - Barber sees the Brief before/at the appointment
7. At the chair: client shares the card link or shows QR code
8. Barber views the card and cuts with confidence
```

### 3.2 Barber Flow

```
1. Barber signs up → selects "I'm a Barber"
2. Barber builds their shop profile
   - Shop name, bio, city/state, phone, Instagram
3. Barber uploads portfolio photos (up to 20 cuts they're proud of)
4. Barber sets weekly availability (e.g., Tue–Sat, 9am–6pm)
5. Barber activates booking ("Accepting appointments")
6. Clients discover the barber via search or direct link
7. Client books an appointment — attaches their Brief
8. Barber receives booking notification, confirms or cancels
9. On appointment day: barber views the client's BarberBrief Card
10. Barber completes the appointment, marks it done
```

---

## 4. Feature Requirements

### 4.1 Authentication (P0)

| Requirement | Details |
|-------------|---------|
| Email/password sign-up and login | Standard flow with email verification |
| Google OAuth | One-tap sign-in via Google |
| Session management | Persistent sessions via Supabase Auth |
| Password reset | Email-based reset flow |

### 4.2 Brief Management (P0)

| Requirement | Details |
|-------------|---------|
| Create Brief | User creates a new named Brief |
| Edit Brief | Full editing of specs and photos after creation |
| Delete Brief | Soft delete with confirmation modal |
| Dashboard | Grid/list view of all user Briefs, sorted by last modified |
| Multiple Briefs | Users can maintain multiple Briefs (e.g., "Summer Cut", "Temp Fade") |
| Brief title | Required — user names each Brief for easy reference |

### 4.3 Photo Upload (P0)

| Requirement | Details |
|-------------|---------|
| Upload limit | 1–4 photos per Brief |
| File types | JPEG, PNG, WebP |
| Max file size | 5MB per image |
| Image storage | Supabase Storage with per-user buckets |
| Sort order | User can reorder photos (drag-and-drop) |
| Thumbnail preview | Display thumbnails during upload and on the Brief Card |
| Image optimization | Client-side compression before upload to reduce storage/bandwidth |

### 4.4 Haircut Spec Form (P0)

| Field | Input Type | Options / Details |
|-------|-----------|-------------------|
| Sides guard length | Dropdown | 0, 0.5, 1, 1.5, 2, 3, 4, Scissors |
| Top guard length | Dropdown | 1, 2, 3, 4, 5, 6, 7, 8, Scissors, Finger length |
| Back guard length | Dropdown | 0, 0.5, 1, 1.5, 2, 3, 4, Scissors |
| Fade type | Select | None, Low, Mid, High, Skin/Bald |
| Taper style | Select | Natural, Pointed, Squared |
| Neckline | Select | Natural, Blocked, Rounded, Tapered |
| Part side | Select | Left, Right, None |
| Part style | Select (conditional) | Hard part, Soft part, Natural |
| Lineup / Edge-up | Toggle | Yes / No |
| Beard work | Select | None, Line-up only, Full trim, Shape-up |
| Texture notes | Free text | e.g., "Texturize the top, keep it choppy" |
| Styling notes | Free text | e.g., "Style with matte pomade, push back" |
| Barber notes | Free text | e.g., "I have a cowlick on the right side" |

### 4.5 Brief Card Generation (P0)

| Requirement | Details |
|-------------|---------|
| Card layout | Clean summary view: photos (carousel or grid) + all specs |
| Shareable URL | Unique public URL per Brief (using `share_token`) |
| Public view | Card is viewable without login when `is_public` is true |
| Responsive | Card renders well on mobile and desktop |

### 4.6 QR Code (P1)

| Requirement | Details |
|-------------|---------|
| Generation | QR code encoding the Brief Card's shareable URL |
| Display | Shown on the Brief detail page and in the card view |
| Download | User can download QR code as PNG |
| Library | `qrcode.react` or equivalent |

### 4.7 PDF Export (P1)

| Requirement | Details |
|-------------|---------|
| Content | Full Brief Card — photos + specs |
| Trigger | "Download PDF" / "Print" button on the Brief detail page |
| Method | `react-to-print` for browser print, or `jsPDF` / `html2canvas` for direct PDF generation |
| Layout | Single-page, portrait, printable at standard paper sizes |

### 4.8 Client Dashboard (P0)

| Requirement | Details |
|-------------|---------|
| View | Grid of Brief cards showing title, primary photo thumbnail, last modified date |
| Actions | Create new, Edit, Delete, Share (copy link), Download QR |
| Empty state | Friendly prompt to create first Brief |
| Sort/filter | Sort by date created, date modified, alphabetical |
| Upcoming appointments | Section showing next scheduled appointment and linked Brief |

### 4.9 Barber Profiles (P0)

| Requirement | Details |
|-------------|---------|
| Role selection | "I'm a Barber" toggle at sign-up creates a barber account |
| Profile fields | Shop name, bio (500 chars), city, state, phone, Instagram handle, years of experience |
| Portfolio photos | Upload up to 20 haircut portfolio photos with optional captions |
| Portfolio management | Add, delete, reorder portfolio photos |
| Public profile URL | `/barbers/[username]` — viewable by anyone without login |
| Availability schedule | Set weekly recurring availability (day of week + time range) |
| Booking toggle | On/off switch for accepting new appointments |
| Slot duration | Configurable appointment duration (30, 45, 60, 90 min) |
| Booking window | How far in advance clients can book (7, 14, 30, 60 days) |

### 4.10 Appointment Booking (P1)

| Requirement | Details |
|-------------|---------|
| Barber discovery | Search barbers by name or city; browse public profiles |
| Barber profile view | View portfolio, bio, availability, and booking status |
| Book flow | Select barber → pick date → pick time slot → attach Brief (optional) → confirm |
| Booking confirmation | Client sees confirmation; barber sees new appointment in dashboard |
| Appointment statuses | `pending` → `confirmed` → `completed` (or `cancelled` / `no_show`) |
| Client appointments list | Upcoming + past appointments with barber name, date, attached Brief |
| Barber schedule view | Daily/weekly calendar of booked appointments; each shows client name + attached Brief |
| Cancel flow | Either party can cancel; cancellation reason optional |
| Barber notes on appointment | Barber can add private notes post-appointment |

---

## 5. Non-Functional Requirements

### 5.1 Performance
- Page load under 2s on 3G connections (mobile-first)
- Image uploads compressed client-side before transfer
- Lazy load images on dashboard when more than 6 Briefs

### 5.2 Security
- All image uploads scoped to authenticated users
- Supabase Row-Level Security (RLS) on all tables
- Share tokens are UUID-based — not guessable, not sequential
- File upload validation server-side (type + size)
- Rate limiting on auth endpoints

### 5.3 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigable forms
- Proper alt text on uploaded images (auto-set from Brief title)
- Sufficient color contrast in the dark theme

### 5.4 Mobile-First
- Primary design target: 375px–430px width (iPhone SE through iPhone Pro Max)
- Touch-friendly tap targets (min 44px)
- Bottom-sheet modals where appropriate
- No hover-dependent interactions

---

## 6. Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 14 (App Router)** | Server components, file-based routing, API routes, excellent mobile performance |
| Styling | **Tailwind CSS** | Utility-first, fast iteration, easy dark theme |
| UI Components | **shadcn/ui** | Accessible, composable, Tailwind-native components |
| Auth | **Supabase Auth** | Email + Google OAuth out of the box, session management |
| Database | **Supabase (PostgreSQL)** | Hosted Postgres with realtime, RLS, and client SDK |
| File Storage | **Supabase Storage** | Integrated with auth, per-user bucket policies |
| QR Code | **qrcode.react** | React-native QR rendering, lightweight |
| PDF Export | **react-to-print** | Browser-native print with styled output |
| Image Compression | **browser-image-compression** | Client-side compression before upload |
| Deployment | **Vercel** | Native Next.js hosting, edge functions, preview deploys |
| Package Manager | **pnpm** | Fast, disk-efficient |

---

## 7. Database Schema

### 7.1 Tables

#### `profiles`
Extends Supabase Auth `auth.users`. Includes a `role` field to distinguish clients from barbers.

```sql
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role text not null default 'client' check (role in ('client', 'barber')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

#### `barber_profiles`
One-to-one extension of `profiles` where `role = 'barber'`.

```sql
create table barber_profiles (
  id uuid references profiles(id) on delete cascade primary key,
  shop_name text,
  bio text,
  city text,
  state text,
  phone text,
  instagram_handle text,
  years_experience integer,
  is_accepting_bookings boolean default true,
  booking_window_days integer default 30,
  slot_duration_minutes integer default 45,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

#### `barber_photos`
Portfolio photos posted by a barber to showcase their work.

```sql
create table barber_photos (
  id uuid default gen_random_uuid() primary key,
  barber_id uuid references barber_profiles(id) on delete cascade not null,
  storage_path text not null,
  caption text,
  sort_order integer default 0,
  created_at timestamptz default now()
);
```

#### `barber_availability`
Weekly recurring availability schedule per barber (one row per active day).

```sql
create table barber_availability (
  id uuid default gen_random_uuid() primary key,
  barber_id uuid references barber_profiles(id) on delete cascade not null,
  day_of_week integer not null check (day_of_week between 0 and 6), -- 0=Sun
  start_time time not null,
  end_time time not null,
  is_active boolean default true,
  unique (barber_id, day_of_week)
);
```

#### `briefs`
Client haircut spec cards.

```sql
create table briefs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  is_public boolean default false,
  share_token text unique default encode(gen_random_bytes(8), 'hex'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

#### `brief_specs`
One-to-one haircut spec record per Brief.

```sql
create table brief_specs (
  id uuid default gen_random_uuid() primary key,
  brief_id uuid references briefs(id) on delete cascade unique not null,
  sides_guard text,
  top_guard text,
  back_guard text,
  fade_type text check (fade_type in ('none', 'low', 'mid', 'high', 'skin')),
  taper_style text check (taper_style in ('natural', 'pointed', 'squared')),
  neckline text check (neckline in ('natural', 'blocked', 'rounded', 'tapered')),
  part_side text check (part_side in ('left', 'right', 'none')),
  part_style text check (part_style in ('hard', 'soft', 'natural')),
  lineup boolean default false,
  beard_work text check (beard_work in ('none', 'lineup_only', 'full_trim', 'shape_up')),
  texture_notes text,
  styling_notes text,
  barber_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

#### `brief_photos`
Reference photos uploaded by the client (up to 4 per Brief).

```sql
create table brief_photos (
  id uuid default gen_random_uuid() primary key,
  brief_id uuid references briefs(id) on delete cascade not null,
  storage_path text not null,
  file_name text not null,
  sort_order integer default 0,
  created_at timestamptz default now()
);
```

#### `appointments`
Booking record linking a client to a barber, with an optional attached Brief.

```sql
create table appointments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references profiles(id) on delete cascade not null,
  barber_id uuid references barber_profiles(id) on delete cascade not null,
  brief_id uuid references briefs(id) on delete set null,
  appointment_date date not null,
  appointment_time time not null,
  duration_minutes integer default 45,
  status text default 'pending'
    check (status in ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
  client_notes text,
  barber_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### 7.2 Row-Level Security Policies

```sql
-- Profiles: all users can read profiles (for barber discovery); own profile editable
alter table profiles enable row level security;
create policy "profiles_read_all"   on profiles for select using (true);
create policy "profiles_insert_own" on profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on profiles for update using (auth.uid() = id);

-- Barber profiles: public read; barber edits own
alter table barber_profiles enable row level security;
create policy "barber_profiles_read_all"   on barber_profiles for select using (true);
create policy "barber_profiles_insert_own" on barber_profiles for insert with check (auth.uid() = id);
create policy "barber_profiles_update_own" on barber_profiles for update using (auth.uid() = id);

-- Barber photos: public read; barber manages own
alter table barber_photos enable row level security;
create policy "barber_photos_read_all"   on barber_photos for select using (true);
create policy "barber_photos_insert_own" on barber_photos for insert with check (auth.uid() = barber_id);
create policy "barber_photos_delete_own" on barber_photos for delete using (auth.uid() = barber_id);

-- Barber availability: public read; barber manages own
alter table barber_availability enable row level security;
create policy "barber_avail_read_all"   on barber_availability for select using (true);
create policy "barber_avail_manage_own" on barber_availability for all using (auth.uid() = barber_id);

-- Briefs: owner or public
alter table briefs enable row level security;
create policy "briefs_select" on briefs for select using (auth.uid() = user_id or is_public = true);
create policy "briefs_insert" on briefs for insert with check (auth.uid() = user_id);
create policy "briefs_update" on briefs for update using (auth.uid() = user_id);
create policy "briefs_delete" on briefs for delete using (auth.uid() = user_id);

-- Brief specs: follows parent brief visibility
alter table brief_specs enable row level security;
create policy "brief_specs_select" on brief_specs for select
  using (exists (select 1 from briefs b where b.id = brief_id and (b.user_id = auth.uid() or b.is_public)));
create policy "brief_specs_manage" on brief_specs for all
  using (exists (select 1 from briefs b where b.id = brief_id and b.user_id = auth.uid()));

-- Brief photos: follows parent brief visibility
alter table brief_photos enable row level security;
create policy "brief_photos_select" on brief_photos for select
  using (exists (select 1 from briefs b where b.id = brief_id and (b.user_id = auth.uid() or b.is_public)));
create policy "brief_photos_manage" on brief_photos for all
  using (exists (select 1 from briefs b where b.id = brief_id and b.user_id = auth.uid()));

-- Appointments: visible to the client or the barber
alter table appointments enable row level security;
create policy "appt_select_own" on appointments for select
  using (auth.uid() = client_id or auth.uid() = barber_id);
create policy "appt_insert_client" on appointments for insert with check (auth.uid() = client_id);
create policy "appt_update_own" on appointments for update
  using (auth.uid() = client_id or auth.uid() = barber_id);
```

### 7.3 Storage Policies

```
Bucket: brief-photos
Path pattern: {user_id}/{brief_id}/{filename}
Upload: authenticated clients, own user_id path only
Read: authenticated owner OR brief is_public = true
Max file size: 5MB per image, 4 images per brief
Allowed types: image/jpeg, image/png, image/webp

Bucket: barber-portfolio
Path pattern: {barber_id}/{filename}
Upload: authenticated barbers, own barber_id path only
Read: public (portfolio is always public)
Max file size: 8MB per image, 20 images per barber
Allowed types: image/jpeg, image/png, image/webp
```

---

## 8. Application Architecture

### 8.1 Route Structure (Next.js App Router)

```
app/
├── (auth)/
│   ├── login/page.tsx
│   ├── signup/page.tsx             # Role selection: client or barber
│   └── callback/route.ts          # OAuth callback
├── (client)/                       # Client-authenticated routes
│   ├── layout.tsx                  # Client nav layout
│   ├── dashboard/page.tsx          # Brief grid + upcoming appointments
│   ├── brief/
│   │   ├── new/page.tsx            # Create new Brief
│   │   └── [id]/
│   │       ├── page.tsx            # View Brief
│   │       └── edit/page.tsx       # Edit Brief
│   └── appointments/page.tsx       # Client's appointment list
├── (barber)/                       # Barber-authenticated routes
│   ├── layout.tsx                  # Barber nav layout
│   ├── dashboard/page.tsx          # Schedule view + upcoming appointments
│   ├── profile/
│   │   ├── page.tsx                # View own profile
│   │   └── edit/page.tsx           # Edit profile + portfolio
│   └── availability/page.tsx       # Set weekly availability
├── barbers/
│   ├── page.tsx                    # Public barber discovery/search
│   └── [username]/page.tsx         # Public barber profile (no auth required)
├── share/
│   └── [token]/page.tsx            # Public Brief Card (no auth required)
├── auth/
│   └── callback/route.ts
├── api/
│   ├── briefs/route.ts
│   ├── appointments/route.ts
│   └── upload/route.ts
├── layout.tsx                      # Root layout
└── page.tsx                        # Landing page (client + barber CTAs)
```

### 8.2 Key Components

```
components/
├── ui/                             # shadcn/ui primitives
├── brief/
│   ├── BriefCard.tsx               # Dashboard tile
│   ├── BriefSpecForm.tsx           # Haircut spec form
│   ├── BriefPhotoUpload.tsx        # Photo upload + reorder
│   ├── BriefView.tsx               # Full Brief Card display
│   └── BriefQRCode.tsx             # QR code + download
├── barber/
│   ├── BarberProfileCard.tsx       # Discovery grid tile
│   ├── BarberPortfolio.tsx         # Photo grid + upload (barber-facing)
│   ├── BarberAvailabilityForm.tsx  # Weekly schedule editor
│   └── AppointmentCard.tsx         # Single appointment summary
├── booking/
│   ├── DatePicker.tsx              # Available date selector
│   ├── SlotPicker.tsx              # Time slot grid
│   └── BookingConfirmModal.tsx     # Attach Brief + confirm
├── layout/
│   ├── ClientHeader.tsx
│   ├── BarberHeader.tsx
│   ├── MobileNav.tsx
│   └── Footer.tsx
└── shared/
    ├── PhotoCarousel.tsx
    └── PrintButton.tsx
```

### 8.3 Data Flow

```
Client (Browser)
  │
  ├── Supabase JS Client (auth, database queries, storage uploads)
  │     └── Direct connection to Supabase (RLS enforces access)
  │
  └── Next.js API Routes (when server-side logic is needed)
        └── Supabase Admin Client (for operations needing elevated access)
```

---

## 9. Design System

### 9.1 Visual Direction

**Aesthetic:** Barbershop-inspired — clean, masculine, utilitarian, sharp.
Not a beauty app. Think barbershop signage, not salon brochure.

### 9.2 Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0A0A0A` | Page background |
| `--bg-surface` | `#141414` | Cards, modals, form containers |
| `--bg-elevated` | `#1E1E1E` | Hover states, active elements |
| `--border` | `#2A2A2A` | Borders, dividers |
| `--text-primary` | `#F5F5F5` | Headings, body text |
| `--text-secondary` | `#A0A0A0` | Captions, labels, placeholders |
| `--accent` | `#C8A45A` | Gold — CTAs, active states, links |
| `--accent-hover` | `#D4B56B` | Gold hover |
| `--success` | `#4ADE80` | Success states |
| `--error` | `#F87171` | Error states, destructive actions |

### 9.3 Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Inter | 32px / 2rem | 700 |
| H2 | Inter | 24px / 1.5rem | 600 |
| H3 | Inter | 20px / 1.25rem | 600 |
| Body | Inter | 16px / 1rem | 400 |
| Caption | Inter | 14px / 0.875rem | 400 |
| Label | Inter | 14px / 0.875rem | 500 |
| Mono (spec values) | JetBrains Mono | 14px / 0.875rem | 500 |

### 9.4 Component Styling Notes

- **Cards:** Rounded corners (12px), subtle border, no drop shadow (flat design)
- **Buttons:** Rounded (8px), gold accent for primary, ghost style for secondary
- **Inputs:** Dark background (`--bg-elevated`), light border, gold focus ring
- **Photos:** Rounded corners (8px), slight border, aspect-ratio 4:5 or 1:1
- **QR Code:** White QR on dark card, with "Scan to view my BarberBrief" label

---

## 10. Wireframes (Text-Based)

### 10.1 Dashboard (Mobile)

```
┌─────────────────────────────┐
│  BarberBrief          [👤]  │
├─────────────────────────────┤
│                             │
│  My Briefs (3)              │
│  [Sort: Recent ▾]           │
│                             │
│  ┌───────────┐ ┌──────────┐│
│  │  [photo]  │ │  [photo] ││
│  │ Summer Cut│ │ Work Look││
│  │ Jun 2025  │ │ May 2025 ││
│  └───────────┘ └──────────┘│
│  ┌───────────┐              │
│  │  [photo]  │              │
│  │ Temp Fade │              │
│  │ Apr 2025  │              │
│  └───────────┘              │
│                             │
│      [ + New Brief ]        │
│                             │
└─────────────────────────────┘
```

### 10.2 Brief Card (Shared View)

```
┌─────────────────────────────┐
│       BarberBrief Card      │
├─────────────────────────────┤
│                             │
│  ┌─────────────────────┐    │
│  │                     │    │
│  │    [Photo Carousel] │    │
│  │     1 / 3    ● ○ ○  │    │
│  └─────────────────────┘    │
│                             │
│  "Summer Cut"               │
│                             │
│  ┌─ SPECS ────────────────┐ │
│  │ Sides     1.5 guard    │ │
│  │ Top       Scissors     │ │
│  │ Back      1.5 guard    │ │
│  │ Fade      Mid          │ │
│  │ Taper     Natural      │ │
│  │ Neckline  Tapered      │ │
│  │ Part      Left / Hard  │ │
│  │ Lineup    Yes           │ │
│  │ Beard     Line-up only │ │
│  └─────────────────────────┘│
│                             │
│  ┌─ NOTES ────────────────┐ │
│  │ Texture: Texturize top,│ │
│  │ keep choppy            │ │
│  │                        │ │
│  │ Styling: Matte pomade, │ │
│  │ push back              │ │
│  │                        │ │
│  │ Barber: Cowlick on     │ │
│  │ right side             │ │
│  └─────────────────────────┘│
│                             │
│  ┌────┐                     │
│  │ QR │  Share this Brief   │
│  └────┘  [Copy Link]       │
│                             │
│         [Download PDF]      │
│                             │
└─────────────────────────────┘
```

---

## 11. Success Metrics

| Metric | Target | Timeframe |
|--------|--------|-----------|
| User sign-ups | 500 | First 3 months |
| Briefs created | 1,000 | First 3 months |
| Brief Card shares (link/QR views) | 2,000 | First 3 months |
| Return users (2+ sessions) | 40% | Monthly |
| Brief completion rate (specs filled + photo uploaded) | 70% | Ongoing |

---

## 12. Future Considerations (Post-MVP)

These are **out of scope** for the initial build but worth designing around:

- **Haircut history** — log past cuts with dates and photos, track what worked
- **AI suggestions** — recommend guard lengths or styles based on face shape (camera input)
- **Brief templates** — pre-built Briefs for common styles (crew cut, fade + quiff, buzz cut)
- **Social sharing** — share Briefs to Instagram stories or Twitter with branded card image
- **Barber ratings/reviews** — rate a barber's execution of your Brief
- **Multi-language support** — Spanish, French, etc.

---

## 13. Open Questions

1. **Should barbers be able to annotate or respond to a Brief?** — Would add complexity but could close the feedback loop. Defer to post-MVP.
2. **Offline access?** — PWA with service worker caching could let clients pull up their Brief without signal. Worth considering for v1.1.
3. **Image moderation?** — Users upload photos. Need a content policy. Supabase doesn't have built-in moderation — consider a lightweight check or manual review queue.
4. **Free tier limits?** — Should there be a max number of Briefs for free users? Start unlimited, revisit if storage costs grow.
