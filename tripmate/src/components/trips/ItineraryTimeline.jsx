export default function ItineraryTimeline({ days }) {
  return (
    <section>
      <h2 className="mb-6">Suggested day-wise itinerary</h2>
      <ol>
        {days.map((d, i) => (
          <li
            key={d}
            className="relative ml-2 border-l border-mist pl-6 pb-5 last:pb-0 before:absolute before:top-1.5 before:-left-1.5 before:size-3 before:rounded-full before:bg-brand"
          >
            <strong>Day {i + 1}</strong>
            <p className="mt-1 text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
