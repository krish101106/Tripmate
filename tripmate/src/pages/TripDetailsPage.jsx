import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Share2, MapPin } from "lucide-react";
import { useState } from "react";
import { getTemplate } from "../services/templateService";
import { price } from "../utils/format";
import TripGallery from "../components/trips/TripGallery";
import TripOverview from "../components/trips/TripOverview";
import ItineraryTimeline from "../components/trips/ItineraryTimeline";
import TravelMode from "../components/trips/TravelMode";
import SaveTrip from "../components/trips/SaveTrip";

import NotFoundPage from "./NotFoundPage";
export default function TripDetailsPage() {
  const { tripId } = useParams();
  const trip = getTemplate(tripId);
  const [message, setMessage] = useState("");
  if (!trip) return <NotFoundPage />;
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied");
    } catch {
      setMessage(window.location.href);
    }
  }
  return (
    <div className="wrap-page py-8 max-lg:pb-28">
      <div className="mb-6 flex items-center gap-4">
        <Link
          className="mr-auto flex items-center gap-1 text-sm font-semibold text-brand"
          to="/"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
        <SaveTrip trip={trip} />
        <button
          className="flex items-center gap-2 text-sm font-medium"
          onClick={share}
        >
          <Share2 size={17} />
          Share
        </button>
      </div>
      <p role="status" className="text-right text-sm break-all">
        {message}
      </p>
      <h1>{trip.title}</h1>
      <p className="mt-3 flex items-center gap-1.5 text-muted">
        <MapPin size={17} />
        {trip.destination}, {trip.state}, India
      </p>
      <TripGallery trip={trip} />
      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_340px] xl:gap-24">
        <div className="space-y-9 leading-relaxed">
          <TripOverview trip={trip} />
          <section>
            <h2>About the destination</h2>
            <p className="mt-3 text-muted">{trip.description}</p>
          </section>
          <section>
            <h2>Suggested activities</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {trip.activities.map((a) => (
                <span
                  key={a}
                  className="rounded-full bg-mist px-4 py-2 text-sm text-brand"
                >
                  {a}
                </span>
              ))}
            </div>
          </section>
          <ItineraryTimeline days={trip.itinerary} />
          <section>
            <h2>Stay and transport suggestions</h2>
            <p className="mt-3 text-muted">
              {trip.accommodation} {trip.transportation}
            </p>
          </section>
        </div>
        <aside className="panels fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 max-lg:rounded-none max-lg:p-4 lg:sticky lg:top-28 lg:block">
          <div>
            <p className="text-sm font-bold lg:text-2xl">{price(trip)}</p>
            <p className="text-xs text-muted lg:text-sm">
              Estimated per person
            </p>
          </div>
          <TravelMode template={trip} />
        </aside>
      </div>
    </div>
  );
}
