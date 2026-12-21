import { useSearchParams } from "react-router-dom";
import { ArrowDownUp } from "lucide-react";
import Hero from "../components/landing/Hero";
import CategoryFilter from "../components/landing/CategoryFilter";
import CallToAction from "../components/landing/CallToAction";
import TripGrid from "../components/trips/TripGrid";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
import { filterTemplates, getTemplates } from "../services/templateService";
export default function LandingPage() {
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(params);
  const results = filterTemplates(getTemplates(), filters);
  function apply(values) {
    setParams(Object.entries({ ...filters, ...values }).filter(([, v]) => v));
  }
  const clear = (
    <button
      className="text-sm font-medium text-brand underline"
      onClick={() => setParams({})}
    >
      Clear filters
    </button>
  );
  return (
    <>
      <Hero filters={filters} search={apply} />
      <CategoryFilter
        category={filters.category}
        select={(category) => apply({ category })}
      />
      <section className="wrap-page">
        <div className="mt-5 mb-4 md:mt-8 md:mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[21px] sm:text-[26px] tracking-[-.04em] md:text-[30px]">
            Explore travel experiences
          </h2>
          <label className="relative flex focus-within:ring-2 items-center gap-2 rounded-full border border-line px-2.5 sm:px-4 py-2 text-sm font-medium">
            <ArrowDownUp size={16} />
            <span className="max-sm:sr-only">{filters.sort || "Sort by"}</span>
            <select
              aria-label="Sort by"
              className="absolute inset-0 w-full opacity-0"
              value={filters.sort || ""}
              onChange={(e) => apply({ sort: e.target.value })}
            >
              <option value="">Featured</option>
              <option>Lowest budget</option>
              <option>Shortest trips</option>
            </select>
          </label>
        </div>
        {params.size > 0 && (
          <div className="mb-5 flex gap-4 text-sm text-muted">
            <span aria-live="polite">{results.length} trips</span>
            {clear}
          </div>
        )}
        {results.length ? (
          <TripGrid trips={results} />
        ) : (
          <EmptyState title="No trips match these filters">
            <p className="mb-4 text-muted">
              Try another duration or a wider budget.
            </p>
            <Button onClick={() => setParams({})}>View all trips</Button>
          </EmptyState>
        )}
      </section>
      <CallToAction />
    </>
  );
}
