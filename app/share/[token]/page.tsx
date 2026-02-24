import { Scissors } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "BarberBrief Card",
};

interface PageProps {
  params: { token: string };
}

export default function SharedBriefPage({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Minimal header */}
      <header className="border-b border-border px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <span className="font-bold">BarberBrief</span>
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        {/* Public Brief Card — Phase 6 */}
        <div className="rounded-lg border border-border bg-card p-10 text-center">
          <p className="mb-2 text-sm text-muted-foreground">
            Brief token: <span className="font-mono text-foreground">{params.token}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Public Brief Card view — implemented in Phase 6
          </p>
        </div>

        {/* CTA for non-users */}
        <div className="mt-8 text-center">
          <p className="mb-3 text-sm text-muted-foreground">
            Want to save your own haircut spec?
          </p>
          <Link
            href="/signup?role=client"
            className="rounded bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Build Your BarberBrief — Free
          </Link>
        </div>
      </main>
    </div>
  );
}
