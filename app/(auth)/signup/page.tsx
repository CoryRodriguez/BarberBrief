import Link from "next/link";
import { Scissors } from "lucide-react";

export const metadata = {
  title: "Create Account",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-8 flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <span className="font-bold">BarberBrief</span>
        </div>

        <h1 className="mb-1 text-2xl font-bold">Create your account</h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Join as a client or barber.
        </p>

        {/* Role selection + auth form — implemented in Phase 1 */}
        <div className="rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Role selection + auth form — Phase 1
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
