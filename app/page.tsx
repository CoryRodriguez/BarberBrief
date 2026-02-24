import Link from "next/link";
import { Scissors, QrCode, BookOpen, CalendarCheck, Camera, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold tracking-tight">BarberBrief</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
          <Scissors className="h-3 w-3 text-primary" />
          Never explain your cut from scratch again
        </div>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tighter sm:text-6xl">
          Your haircut,
          <br />
          <span className="text-primary">perfectly explained.</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          Build a BarberBrief — a shareable spec card with your guard lengths, fade
          type, reference photos, and notes. Show it at the chair. Book your barber.
          Done.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/signup?role=client"
            className="rounded bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Build My Brief
          </Link>
          <Link
            href="/signup?role=barber"
            className="rounded border border-border px-8 py-3 text-base font-semibold text-foreground transition-colors hover:bg-card"
          >
            I&apos;m a Barber →
          </Link>
        </div>
      </section>

      {/* Dual-role feature grid */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 grid gap-12 md:grid-cols-2">
          {/* Client side */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              For Clients
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: BookOpen,
                  title: "Build Your Spec",
                  desc: "Guard lengths, fade type, taper, part side — structured so your barber never guesses.",
                },
                {
                  icon: Camera,
                  title: "Add Reference Photos",
                  desc: "Upload up to 4 inspo shots or photos of your own best cut.",
                },
                {
                  icon: QrCode,
                  title: "Share Instantly",
                  desc: "Send a link or show a QR code. Your barber sees everything before touching your hair.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="mb-0.5 text-sm font-semibold">{title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Barber side */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              For Barbers
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: Users,
                  title: "Build Your Profile",
                  desc: "Shop name, bio, city, Instagram — a public page clients can find and share.",
                },
                {
                  icon: Camera,
                  title: "Post Your Work",
                  desc: "Upload up to 20 portfolio photos so clients know exactly what you can do.",
                },
                {
                  icon: CalendarCheck,
                  title: "Accept Bookings",
                  desc: "Set your weekly availability. Clients book and attach their Brief — no guessing on your end either.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-secondary">
                    <Icon className="h-4 w-4 text-foreground" />
                  </div>
                  <div>
                    <p className="mb-0.5 text-sm font-semibold">{title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="card-accent rounded-lg border border-border bg-card px-8 py-10 text-center">
          <h2 className="mb-3 text-2xl font-bold">Ready to stop explaining from scratch?</h2>
          <p className="mb-6 text-muted-foreground">
            Create your free account. Build a Brief in under 3 minutes.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/signup?role=client"
              className="rounded bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get Started — It&apos;s Free
            </Link>
            <Link
              href="/signup?role=barber"
              className="rounded border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Join as a Barber
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <Scissors className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold">BarberBrief</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Your cut. Your spec. Always ready.
          </p>
        </div>
      </footer>
    </main>
  );
}
