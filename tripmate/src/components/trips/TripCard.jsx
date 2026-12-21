import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import SaveTrip from "./SaveTrip";
import Photo from "../common/Photo";
import { price } from "../../utils/format";
export default function TripCard({ trip }) {
  const [index, set] = useState(0);
  const photos = [trip.coverImage, ...trip.gallery];
  const path = "/trips/" + trip.id;
  return (
    <article className="flex min-w-0 flex-col">
      <div className="group relative aspect-[1.27] overflow-hidden rounded-[18px] bg-mist">
        <Link
          to={path}
          className="block h-full focus-visible:-outline-offset-4"
        >
          <Photo
            loading="lazy"
            src={photos[index]}
            alt={trip.destination + " view " + (index + 1)}
            className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </Link>
        <SaveTrip trip={trip} compact />
        {[ChevronLeft, ChevronRight].map((Icon, i) => (
          <button
            key={i}
            aria-label={i ? "Next photo" : "Previous photo"}
            onClick={() =>
              set((index + (i ? 1 : -1) + photos.length) % photos.length)
            }
            className={
              "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 " +
              (i ? "right-2" : "left-2")
            }
          >
            <Icon size={16} />
          </button>
        ))}
        <div className="absolute inset-x-0 bottom-1 flex justify-center">
          {photos.map((p, i) => (
            <button
              key={p}
              onClick={() => set(i)}
              aria-label={"Photo " + (i + 1)}
              aria-pressed={index === i}
              className="flex h-6 w-3 items-center justify-center"
            >
              <span
                className={
                  "rounded-full shadow-sm " +
                  (index === i ? "size-1.5 bg-white" : "size-1.25 bg-white/65")
                }
              />
            </button>
          ))}
        </div>
      </div>
      <h3 className="mt-4 text-[18px] leading-snug">
        <Link to={path}>
          {trip.destination}, {trip.state}
        </Link>
      </h3>
      <p className="mt-1.5 text-sm leading-5 text-muted">
        {trip.activities.join(" · ")}
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted">
        <CalendarDays size={16} />
        Suggested · {trip.duration} days
      </p>
      <div className="mt-auto pt-4">
        <p className="font-bold tracking-tight">{price(trip)}</p>
        <p className="text-xs text-muted">Estimated per person</p>
        <Link
          to={path}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-brand/55 py-2.5 text-sm font-semibold text-brand hover:bg-mist"
        >
          Explore more <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
