import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Build a Supabase Storage public URL for a given bucket + path */
export function getStorageUrl(bucket: string, path: string): string {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
}

/** Build the shareable BarberBrief Card URL from a share token */
export function getShareUrl(shareToken: string): string {
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${appUrl}/share/${shareToken}`;
}

/** Format a guard length value for display (e.g. "1.5" → "#1.5 guard") */
export function formatGuard(value: string | null | undefined): string {
  if (!value) return "—";
  if (value === "scissors") return "Scissors";
  if (value === "finger") return "Finger length";
  return `#${value} guard`;
}

/** Day-of-week index to label */
export const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/** Format a time string ("HH:MM") to 12-hour display */
export function formatTime(time: string): string {
  const [hourStr, minuteStr] = time.split(":");
  const hour = parseInt(hourStr, 10);
  const minute = minuteStr;
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${period}`;
}

/** Format an ISO date string ("YYYY-MM-DD") to a readable format */
export function formatDate(date: string): string {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
