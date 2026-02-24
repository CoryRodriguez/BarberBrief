import Link from "next/link";
import { User } from "lucide-react";

export const metadata = {
  title: "Barber Dashboard",
};

export default function BarberDashboardPage() {
  return (
    <div className="pb-20 sm:pb-0">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Schedule</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Upcoming appointments and client briefs
          </p>
        </div>
        <Link
          href="/barber/profile/edit"
          className="flex items-center gap-2 rounded border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <User className="h-4 w-4" />
          Edit Profile
        </Link>
      </div>

      {/* Appointment calendar — Phase 7 */}
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Appointment schedule — implemented in Phase 7
        </p>
      </div>
    </div>
  );
}
