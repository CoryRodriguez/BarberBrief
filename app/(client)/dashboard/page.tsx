import { Plus } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "My Briefs",
};

export default function ClientDashboardPage() {
  return (
    <div className="pb-20 sm:pb-0">
      {/* Header row */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Briefs</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your saved haircut spec cards
          </p>
        </div>
        <Link
          href="/brief/new"
          className="flex items-center gap-2 rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Brief</span>
          <span className="sm:hidden">New</span>
        </Link>
      </div>

      {/* Brief grid — BriefGrid component (Phase 4) */}
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Brief grid — implemented in Phase 4
        </p>
        <Link
          href="/brief/new"
          className="mt-4 inline-flex items-center gap-2 rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          <Plus className="h-4 w-4" />
          Build Your First Brief
        </Link>
      </div>
    </div>
  );
}
