import { useState } from "react";
import Button from "../components/common/Button";
import Photo from "../components/common/Photo";
import EmptyState from "../components/common/EmptyState";
import { getPlans, deletePlan } from "../services/planService";
import { getTemplate } from "../services/templateService";
import { price } from "../utils/format";
export default function MyTrips() {
  const [plans, set] = useState(getPlans),
    [error, setError] = useState("");
  return (
    <section className="wrap-page py-12">
      <h1>My Trips</h1>
      <p className="mt-2 mb-8 text-muted">Your travel plans on this device.</p>
      <p role="alert">{error}</p>
      {plans.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-2xl border border-line"
            >
              <Photo
                src={getTemplate(p.templateId)?.coverImage}
                alt={p.destination}
                className="aspect-[2.4] w-full object-cover"
              />
              <div className="space-y-3 p-5">
                <p className="text-sm text-brand">
                  {p.mode} · {p.status}
                </p>
                <h2>{p.name}</h2>
                <p>
                  {p.destination} · {p.startDate || "Dates open"}{" "}
                  {p.endDate && " – " + p.endDate}
                </p>
                <p>{price(p)} per person</p>
                <div className="flex items-center justify-between">
                  <Button to={"/plans/" + p.id}>Continue Planning</Button>
                  <button
                    onClick={() => {
                      if (
                        confirm("Delete this plan and its local group listing?")
                      )
                        try {
                          deletePlan(p.id);
                          set(getPlans());
                        } catch {
                          setError("Could not delete this plan.");
                        }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="Start with a destination">
          <Button to="/">Explore Trips</Button>
        </EmptyState>
      )}
    </section>
  );
}
