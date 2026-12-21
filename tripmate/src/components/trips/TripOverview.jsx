import { price } from "../../utils/format";
export default function TripOverview({ trip: t }) {
  return (
    <dl className="grid grid-cols-2 gap-5 border-b border-line pb-7 sm:grid-cols-3">
      {Object.entries({
        "Suggested duration": t.duration + " days",
        "Per person": price(t),
      }).map(([key, value]) => (
        <div key={key}>
          <dt className="text-sm text-muted">{key}</dt>
          <dd className="mt-1 font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
