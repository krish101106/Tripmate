import { Heart } from "lucide-react";
import { useSaved } from "../../hooks/useSaved.js";
export default function SaveTrip({ trip, compact }) {
  const { ids, toggle } = useSaved();
  const active = ids.includes(trip.id);
  return (
    <button
      aria-label={"Save " + trip.destination}
      aria-pressed={active}
      onClick={() => toggle(trip.id)}
      className={
        compact
          ? "absolute top-3 right-3 rounded-full bg-white/95 p-2 shadow-sm hover:bg-mist"
          : "flex items-center gap-2 text-sm font-medium"
      }
    >
      <Heart
        size={19}
        className={active ? "fill-rose-500 text-rose-500" : ""}
      />
      {!compact && (active ? "Saved" : "Save")}
    </button>
  );
}
