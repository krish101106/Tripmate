import { trips } from "../data/templates";

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/api";
export const getTemplate = (id) => trips.find((t) => t.id === id);

export const getTemplates = () => trips;
export const activities = [
  ...new Set(trips.flatMap((t) => t.activities)),
].sort();
export const budgets = {
  "Under ₹6,000": [0, 5999],
  "₹6,000–₹10,000": [6000, 10000],
  "₹10,001–₹15,000": [10001, 15000],
  "Over ₹15,000": [15001, Infinity],
};
export function filterTemplates(
  list,
  { destination = "", activity, duration, budget, category, style, sort },
) {
  const [min, max] = budgets[budget] || [0, Infinity];
  const results = list.filter(
    (t) =>
      [t.destination, t.state, t.country]
        .join(" ")
        .toLowerCase()
        .includes(destination.trim().toLowerCase()) &&
      (!category || t.categories.includes(category)) &&
      (!activity || t.activities.includes(activity)) &&
      (!duration || duration === t.duration + " days") &&
      t.minBudget <= max &&
      t.maxBudget >= min &&
      (!style || style === t.travelStyle),
  );
  if (sort === "Lowest budget")
    results.sort((a, b) => a.minBudget - b.minBudget);
  if (sort === "Shortest trips")
    results.sort((a, b) => a.duration - b.duration);
  return results;
}
