export const price = (t) =>
  [t.minBudget, t.maxBudget]
    .map((n) => "₹" + n.toLocaleString("en-IN"))
    .join("–");
