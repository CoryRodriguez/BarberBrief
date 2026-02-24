import { Scissors, MapPin, Instagram, CalendarCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Barber Profile",
};

interface PageProps {
  params: { username: string };
}

export default function PublicBarberProfilePage({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-primary" />
            <span className="font-bold">BarberBrief</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        {/* Profile header stub — Phase 5 */}
        <div className="mb-8 flex items-start gap-5">
          <div className="h-20 w-20 shrink-0 rounded-full bg-secondary" />
          <div>
            <h1 className="mb-1 text-2xl font-bold">@{params.username}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> City, State
              </span>
              <span className="flex items-center gap-1">
                <Instagram className="h-3.5 w-3.5" /> @handle
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Barber bio — implemented in Phase 5
            </p>
          </div>
        </div>

        {/* Book CTA */}
        <Link
          href={`/barbers/${params.username}/book`}
          className="mb-8 flex items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <CalendarCheck className="h-4 w-4" />
          Book an Appointment
        </Link>

        {/* Portfolio — Phase 5 */}
        <div className="rounded-lg border border-border bg-card p-10 text-center">
          <p className="text-sm text-muted-foreground">
            Portfolio grid — implemented in Phase 5
          </p>
        </div>
      </main>
    </div>
  );
}
