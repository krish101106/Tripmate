import { useSaved } from "../hooks/useSaved.js";
import { getTemplates } from "../services/templateService";
import TripGrid from "../components/trips/TripGrid";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
export default function SavedTripsPage() {
  const { ids } = useSaved();
  const trips = getTemplates().filter((t) => ids.includes(t.id));
  return (
    <section className="wrap-page py-12">
      <h1 className="mb-8">Saved trips</h1>
      {trips.length ? (
        <TripGrid trips={trips} />
      ) : (
        <EmptyState title="Tap a heart to save a trip here">
          <Button to="/">Explore Trips</Button>
        </EmptyState>
      )}
    </section>
  );
}
