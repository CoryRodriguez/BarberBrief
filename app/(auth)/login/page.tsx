import Link from "next/link";
import { Scissors } from "lucide-react";

export const metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-8 flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <span className="font-bold">BarberBrief</span>
        </div>

        <h1 className="mb-1 text-2xl font-bold">Welcome back</h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Sign in to your account.
        </p>

        {/* Auth form — implemented in Phase 1 */}
        <div className="rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Auth form — Phase 1
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
