import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getListings } from "../services/groupService";
import { getPlans } from "../services/planService";
import { activities, budgets, getTemplates } from "../services/templateService";
import { price } from "../utils/format";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import NotFoundPage from "./NotFoundPage";
export default function GroupDiscoveryPage() {
  const [params] = useSearchParams(),
    planId = params.get("plan"),
    plan = planId && getPlans().find((p) => p.id === planId);
  const { listingId } = useParams(),
    groups = getListings();
  const [filters, set] = useState({ destination: plan?.destination || "" });
  if (planId && !plan) return <NotFoundPage />;
  const query = plan ? "?plan=" + plan.id : "";
  const [min, max] = budgets[filters.budget] || [0, Infinity];
  const matches = groups.filter(
    (g) =>
      (!filters.destination || filters.destination === g.destination) &&
      (!filters.activity || g.activities.includes(filters.activity)) &&
      (!filters.style || filters.style === g.travelStyle) &&
      g.minBudget <= max &&
      g.maxBudget >= min,
  );
  function details(g) {
    return (
      <>
        <p className="text-sm text-brand">
          {g.destination} · {g.travelStyle}
        </p>
        <h2>{g.name}</h2>
        <p>
          {g.startDate} – {g.endDate}
        </p>
        <p>{price(g)} per person</p>
        <p>{g.activities.join(" · ")}</p>
        <p>
          {g.currentMembers} of {g.maxMembers} members
        </p>
      </>
    );
  }
  if (listingId) {
    const g = groups.find((item) => item.id === listingId);
    return g ? (
      <section className="wrap-page max-w-2xl space-y-4 py-12">
        <Link to={"/mates" + query}>← Find Travel Mates</Link>
        {details(g)}
        <p>{g.description}</p>
        <Button to={"/trips/" + g.templateId}>View destination</Button>
        {plan && (
          <Button outline to={"/plans/" + plan.id}>
            Continue Planning
          </Button>
        )}
      </section>
    ) : (
      <NotFoundPage />
    );
  }
  return (
    <section className="wrap-page py-12">
      <h1>Find Travel Mates</h1>
      <p className="my-4 text-muted">Browse groups by their proposed trips.</p>
      {plan && (
        <Link
          className="text-brand underline"
          to={"/plans/" + plan.id + "/options"}
        >
          Back to {plan.destination} planning
        </Link>
      )}
      <div className="my-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          [
            "destination",
            "Destination",
            getTemplates().map((t) => t.destination),
          ],
          ["activity", "Interest", activities],
          ["budget", "Budget", Object.keys(budgets)],
          [
            "style",
            "Travel style",
            [...new Set(groups.map((g) => g.travelStyle))],
          ],
        ].map(([key, label, values]) => (
          <label key={key}>
            {label}
            <select
              className="field"
              value={filters[key] || ""}
              onChange={(e) => set({ ...filters, [key]: e.target.value })}
            >
              <option value="">Any</option>
              {values.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
        <button onClick={() => set({})}>Clear filters</button>
      </div>
      {matches.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {matches.map((g) => (
            <article key={g.id} className="panels space-y-3">
              {details(g)}
              <Button outline to={"/groups/" + g.id + query}>
                View Group
              </Button>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No groups match your filters" />
      )}
    </section>
  );
}
