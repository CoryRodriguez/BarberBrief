export const metadata = {
  title: "My Availability",
};

export default function BarberAvailabilityPage() {
  return (
    <div className="pb-20 sm:pb-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Availability</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Set the days and hours you accept bookings
        </p>
      </div>

      {/* Availability form — Phase 5 */}
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground">
          Availability schedule — implemented in Phase 5
        </p>
      </div>
    </div>
  );
}
