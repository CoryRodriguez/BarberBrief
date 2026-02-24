-- ============================================================
-- BarberBrief — Initial Schema Migration
-- Apply via: Supabase Dashboard > SQL Editor, or `supabase db push`
-- ============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- TABLES
-- ============================================================

-- profiles: extends auth.users; role distinguishes clients from barbers
CREATE TABLE public.profiles (
  id          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email       TEXT NOT NULL,
  full_name   TEXT,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'barber')),
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- barber_profiles: one-to-one extension of profiles for barbers
CREATE TABLE public.barber_profiles (
  id                     UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
  shop_name              TEXT,
  bio                    TEXT CHECK (char_length(bio) <= 500),
  city                   TEXT,
  state                  TEXT,
  phone                  TEXT,
  instagram_handle       TEXT,
  years_experience       INTEGER CHECK (years_experience >= 0),
  is_accepting_bookings  BOOLEAN DEFAULT true,
  booking_window_days    INTEGER DEFAULT 30 CHECK (booking_window_days > 0),
  slot_duration_minutes  INTEGER DEFAULT 45 CHECK (slot_duration_minutes IN (30, 45, 60, 90)),
  created_at             TIMESTAMPTZ DEFAULT NOW(),
  updated_at             TIMESTAMPTZ DEFAULT NOW()
);

-- barber_photos: portfolio photos uploaded by barbers
CREATE TABLE public.barber_photos (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barber_id    UUID REFERENCES public.barber_profiles(id) ON DELETE CASCADE NOT NULL,
  storage_path TEXT NOT NULL,
  caption      TEXT,
  sort_order   INTEGER DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- barber_availability: recurring weekly schedule per barber
CREATE TABLE public.barber_availability (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barber_id   UUID REFERENCES public.barber_profiles(id) ON DELETE CASCADE NOT NULL,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0 = Sunday
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  is_active   BOOLEAN DEFAULT true,
  UNIQUE (barber_id, day_of_week),
  CHECK (end_time > start_time)
);

-- briefs: client haircut spec cards
CREATE TABLE public.briefs (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title        TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 100),
  is_public    BOOLEAN DEFAULT false,
  share_token  TEXT UNIQUE DEFAULT encode(gen_random_bytes(8), 'hex'),
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- brief_specs: one-to-one haircut specification per brief
CREATE TABLE public.brief_specs (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brief_id       UUID REFERENCES public.briefs(id) ON DELETE CASCADE UNIQUE NOT NULL,
  sides_guard    TEXT,
  top_guard      TEXT,
  back_guard     TEXT,
  fade_type      TEXT CHECK (fade_type IN ('none', 'low', 'mid', 'high', 'skin')),
  taper_style    TEXT CHECK (taper_style IN ('natural', 'pointed', 'squared')),
  neckline       TEXT CHECK (neckline IN ('natural', 'blocked', 'rounded', 'tapered')),
  part_side      TEXT CHECK (part_side IN ('left', 'right', 'none')),
  part_style     TEXT CHECK (part_style IN ('hard', 'soft', 'natural')),
  lineup         BOOLEAN DEFAULT false,
  beard_work     TEXT CHECK (beard_work IN ('none', 'lineup_only', 'full_trim', 'shape_up')),
  texture_notes  TEXT,
  styling_notes  TEXT,
  barber_notes   TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

-- brief_photos: client reference photos (max 4 per brief enforced in application)
CREATE TABLE public.brief_photos (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brief_id     UUID REFERENCES public.briefs(id) ON DELETE CASCADE NOT NULL,
  storage_path TEXT NOT NULL,
  file_name    TEXT NOT NULL,
  sort_order   INTEGER DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- appointments: booking record linking client ↔ barber, with optional attached brief
CREATE TABLE public.appointments (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  barber_id         UUID REFERENCES public.barber_profiles(id) ON DELETE CASCADE NOT NULL,
  brief_id          UUID REFERENCES public.briefs(id) ON DELETE SET NULL,
  appointment_date  DATE NOT NULL,
  appointment_time  TIME NOT NULL,
  duration_minutes  INTEGER DEFAULT 45 CHECK (duration_minutes IN (30, 45, 60, 90)),
  status            TEXT DEFAULT 'pending'
                      CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
  client_notes      TEXT,
  barber_notes      TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW-LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barber_profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barber_photos      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barber_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.briefs             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brief_specs        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brief_photos       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments       ENABLE ROW LEVEL SECURITY;

-- profiles: anyone can read (barber discovery); only owner can modify
CREATE POLICY "profiles_read_all"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- barber_profiles: public read; barber manages own
CREATE POLICY "barber_profiles_read_all"
  ON public.barber_profiles FOR SELECT USING (true);

CREATE POLICY "barber_profiles_insert_own"
  ON public.barber_profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "barber_profiles_update_own"
  ON public.barber_profiles FOR UPDATE USING (auth.uid() = id);

-- barber_photos: public read; barber manages own
CREATE POLICY "barber_photos_read_all"
  ON public.barber_photos FOR SELECT USING (true);

CREATE POLICY "barber_photos_insert_own"
  ON public.barber_photos FOR INSERT WITH CHECK (auth.uid() = barber_id);

CREATE POLICY "barber_photos_update_own"
  ON public.barber_photos FOR UPDATE USING (auth.uid() = barber_id);

CREATE POLICY "barber_photos_delete_own"
  ON public.barber_photos FOR DELETE USING (auth.uid() = barber_id);

-- barber_availability: public read; barber manages own
CREATE POLICY "barber_avail_read_all"
  ON public.barber_availability FOR SELECT USING (true);

CREATE POLICY "barber_avail_manage_own"
  ON public.barber_availability FOR ALL USING (auth.uid() = barber_id);

-- briefs: owner sees all; public sees only is_public = true
CREATE POLICY "briefs_select"
  ON public.briefs FOR SELECT
  USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "briefs_insert"
  ON public.briefs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "briefs_update"
  ON public.briefs FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "briefs_delete"
  ON public.briefs FOR DELETE USING (auth.uid() = user_id);

-- brief_specs: follows parent brief visibility
CREATE POLICY "brief_specs_select"
  ON public.brief_specs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.briefs b
      WHERE b.id = brief_id
        AND (b.user_id = auth.uid() OR b.is_public = true)
    )
  );

CREATE POLICY "brief_specs_manage"
  ON public.brief_specs FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.briefs b
      WHERE b.id = brief_id AND b.user_id = auth.uid()
    )
  );

-- brief_photos: follows parent brief visibility
CREATE POLICY "brief_photos_select"
  ON public.brief_photos FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.briefs b
      WHERE b.id = brief_id
        AND (b.user_id = auth.uid() OR b.is_public = true)
    )
  );

CREATE POLICY "brief_photos_manage"
  ON public.brief_photos FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.briefs b
      WHERE b.id = brief_id AND b.user_id = auth.uid()
    )
  );

-- appointments: client and barber can see/update their own
CREATE POLICY "appt_select_own"
  ON public.appointments FOR SELECT
  USING (auth.uid() = client_id OR auth.uid() = barber_id);

CREATE POLICY "appt_insert_client"
  ON public.appointments FOR INSERT
  WITH CHECK (auth.uid() = client_id);

CREATE POLICY "appt_update_own"
  ON public.appointments FOR UPDATE
  USING (auth.uid() = client_id OR auth.uid() = barber_id);

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create profile row when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    COALESCE(NEW.raw_user_meta_data->>'role', 'client')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Auto-create barber_profile row when profile role is set to 'barber'
CREATE OR REPLACE FUNCTION public.handle_barber_profile()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role = 'barber' AND (OLD IS NULL OR OLD.role <> 'barber') THEN
    INSERT INTO public.barber_profiles (id)
    VALUES (NEW.id)
    ON CONFLICT (id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_profile_role_barber
  AFTER INSERT OR UPDATE OF role ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_barber_profile();

-- Auto-update updated_at timestamp on row modification
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER barber_profiles_updated_at
  BEFORE UPDATE ON public.barber_profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER briefs_updated_at
  BEFORE UPDATE ON public.briefs
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER brief_specs_updated_at
  BEFORE UPDATE ON public.brief_specs
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER appointments_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_briefs_user_id        ON public.briefs(user_id);
CREATE INDEX idx_briefs_share_token    ON public.briefs(share_token);
CREATE INDEX idx_brief_specs_brief_id  ON public.brief_specs(brief_id);
CREATE INDEX idx_brief_photos_brief_id ON public.brief_photos(brief_id);

CREATE INDEX idx_barber_photos_barber_id    ON public.barber_photos(barber_id);
CREATE INDEX idx_barber_avail_barber_id     ON public.barber_availability(barber_id);

CREATE INDEX idx_appt_client_id   ON public.appointments(client_id);
CREATE INDEX idx_appt_barber_id   ON public.appointments(barber_id);
CREATE INDEX idx_appt_date        ON public.appointments(appointment_date);
CREATE INDEX idx_appt_status      ON public.appointments(status);
