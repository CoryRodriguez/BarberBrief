import Link from "next/link";
import { Scissors, LayoutGrid, Calendar } from "lucide-react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-primary" />
            <span className="font-bold">BarberBrief</span>
          </Link>
          <nav className="hidden items-center gap-6 sm:flex">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <LayoutGrid className="h-4 w-4" />
              My Briefs
            </Link>
            <Link
              href="/appointments"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Calendar className="h-4 w-4" />
              Appointments
            </Link>
          </nav>
          {/* User menu — Phase 1 */}
          <div className="h-8 w-8 rounded-full bg-secondary" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background sm:hidden">
        <div className="flex items-center justify-around px-4 py-3">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground"
          >
            <LayoutGrid className="h-5 w-5" />
            Briefs
          </Link>
          <Link
            href="/appointments"
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground"
          >
            <Calendar className="h-5 w-5" />
            Appointments
          </Link>
        </div>
      </nav>
    </div>
  );
}
