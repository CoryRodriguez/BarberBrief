import Link from "next/link";

export const metadata = {
  title: "My Profile",
};

export default function BarberProfilePage() {
  return (
    <div className="pb-20 sm:pb-0">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your public shop profile and portfolio
          </p>
        </div>
        <Link
          href="/barber/profile/edit"
          className="rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Edit Profile
        </Link>
      </div>

      {/* Profile view + portfolio — Phase 5 */}
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Profile + portfolio — implemented in Phase 5
        </p>
      </div>
    </div>
  );
}
