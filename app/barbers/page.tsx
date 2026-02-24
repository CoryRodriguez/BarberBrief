import { Scissors, Search } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Find a Barber",
};

export default function BarbersPage() {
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

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Find a Barber</h1>
          <p className="text-muted-foreground">
            Browse barbers, view their portfolio, and book with your Brief attached.
          </p>
        </div>

        {/* Search — Phase 5 */}
        <div className="mb-8 flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Search by name or city — Phase 5
          </span>
        </div>

        {/* Barber grid — Phase 5 */}
        <div className="rounded-lg border border-border bg-card p-10 text-center">
          <p className="text-sm text-muted-foreground">
            Barber discovery grid — implemented in Phase 5
          </p>
        </div>
      </main>
    </div>
  );
}
