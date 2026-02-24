export const metadata = {
  title: "My Appointments",
};

export default function ClientAppointmentsPage() {
  return (
    <div className="pb-20 sm:pb-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Appointments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your upcoming and past bookings
        </p>
      </div>

      {/* Appointment list — Phase 7 */}
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Appointment management — implemented in Phase 7
        </p>
      </div>
    </div>
  );
}
