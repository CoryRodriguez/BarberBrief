// Auto-generated types should come from `supabase gen types typescript`.
// This file is a hand-authored version to use until the project is wired to Supabase.

export type UserRole = "client" | "barber";
export type FadeType = "none" | "low" | "mid" | "high" | "skin";
export type TaperStyle = "natural" | "pointed" | "squared";
export type Neckline = "natural" | "blocked" | "rounded" | "tapered";
export type PartSide = "left" | "right" | "none";
export type PartStyle = "hard" | "soft" | "natural";
export type BeardWork = "none" | "lineup_only" | "full_trim" | "shape_up";
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed"
  | "no_show";

// ─── profiles ────────────────────────────────────────────────────────────────

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// ─── barber_profiles ─────────────────────────────────────────────────────────

export interface BarberProfile {
  id: string;
  shop_name: string | null;
  bio: string | null;
  city: string | null;
  state: string | null;
  phone: string | null;
  instagram_handle: string | null;
  years_experience: number | null;
  is_accepting_bookings: boolean;
  booking_window_days: number;
  slot_duration_minutes: number;
  created_at: string;
  updated_at: string;
  // Joined fields
  profile?: Profile;
}

// ─── barber_photos ────────────────────────────────────────────────────────────

export interface BarberPhoto {
  id: string;
  barber_id: string;
  storage_path: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
}

// ─── barber_availability ─────────────────────────────────────────────────────

export interface BarberAvailability {
  id: string;
  barber_id: string;
  day_of_week: number; // 0 = Sunday, 6 = Saturday
  start_time: string; // "HH:MM"
  end_time: string;
  is_active: boolean;
}

// ─── briefs ──────────────────────────────────────────────────────────────────

export interface Brief {
  id: string;
  user_id: string;
  title: string;
  is_public: boolean;
  share_token: string;
  created_at: string;
  updated_at: string;
  // Joined
  spec?: BriefSpec;
  photos?: BriefPhoto[];
}

// ─── brief_specs ─────────────────────────────────────────────────────────────

export interface BriefSpec {
  id: string;
  brief_id: string;
  sides_guard: string | null;
  top_guard: string | null;
  back_guard: string | null;
  fade_type: FadeType | null;
  taper_style: TaperStyle | null;
  neckline: Neckline | null;
  part_side: PartSide | null;
  part_style: PartStyle | null;
  lineup: boolean;
  beard_work: BeardWork | null;
  texture_notes: string | null;
  styling_notes: string | null;
  barber_notes: string | null;
  created_at: string;
  updated_at: string;
}

// ─── brief_photos ─────────────────────────────────────────────────────────────

export interface BriefPhoto {
  id: string;
  brief_id: string;
  storage_path: string;
  file_name: string;
  sort_order: number;
  created_at: string;
}

// ─── appointments ─────────────────────────────────────────────────────────────

export interface Appointment {
  id: string;
  client_id: string;
  barber_id: string;
  brief_id: string | null;
  appointment_date: string; // "YYYY-MM-DD"
  appointment_time: string; // "HH:MM"
  duration_minutes: number;
  status: AppointmentStatus;
  client_notes: string | null;
  barber_notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  client?: Profile;
  barber?: BarberProfile & { profile: Profile };
  brief?: Brief;
}

// ─── Supabase Database type (for createClient generic) ───────────────────────

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at" | "updated_at">>;
      };
      barber_profiles: {
        Row: BarberProfile;
        Insert: Omit<BarberProfile, "created_at" | "updated_at" | "profile">;
        Update: Partial<
          Omit<BarberProfile, "id" | "created_at" | "updated_at" | "profile">
        >;
      };
      barber_photos: {
        Row: BarberPhoto;
        Insert: Omit<BarberPhoto, "id" | "created_at">;
        Update: Partial<Omit<BarberPhoto, "id" | "created_at">>;
      };
      barber_availability: {
        Row: BarberAvailability;
        Insert: Omit<BarberAvailability, "id">;
        Update: Partial<Omit<BarberAvailability, "id">>;
      };
      briefs: {
        Row: Brief;
        Insert: Omit<Brief, "id" | "share_token" | "created_at" | "updated_at" | "spec" | "photos">;
        Update: Partial<
          Omit<Brief, "id" | "share_token" | "created_at" | "updated_at" | "spec" | "photos">
        >;
      };
      brief_specs: {
        Row: BriefSpec;
        Insert: Omit<BriefSpec, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<BriefSpec, "id" | "brief_id" | "created_at" | "updated_at">>;
      };
      brief_photos: {
        Row: BriefPhoto;
        Insert: Omit<BriefPhoto, "id" | "created_at">;
        Update: Partial<Omit<BriefPhoto, "id" | "brief_id" | "created_at">>;
      };
      appointments: {
        Row: Appointment;
        Insert: Omit<
          Appointment,
          "id" | "created_at" | "updated_at" | "client" | "barber" | "brief"
        >;
        Update: Partial<
          Omit<
            Appointment,
            "id" | "created_at" | "updated_at" | "client" | "barber" | "brief"
          >
        >;
      };
    };
  };
};
