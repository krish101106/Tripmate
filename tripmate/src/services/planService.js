const key = "tripmate.plans.v1";
function readCollection() {
  const saved = JSON.parse(
    localStorage.getItem(key) || '{"plans":[],"groups":[]}',
  );
  if (Array.isArray(saved))
    return {
      plans: saved,
      groups: saved
        .filter((p) => p.status === "Published locally")
        .map(groupFromPlan),
    };
  if (!Array.isArray(saved.plans) || !Array.isArray(saved.groups))
    throw Error("Invalid local planning data");
  return saved;
}
function groupFromPlan(p) {
  return {
    id: p.groupId,
    planId: p.id,
    templateId: p.templateId,
    name: p.groupName,
    description: p.description,
    destination: p.destination,
    startDate: p.startDate,
    endDate: p.endDate,
    minBudget: p.minBudget,
    maxBudget: p.maxBudget,
    activities: p.activities,
    travelStyle: p.style,
    currentMembers: 1,
    maxMembers: p.maxSize,
  };
}
export const getPlans = () => readCollection().plans;
export const getPublishedGroups = () => readCollection().groups;
export function savePlan(plan) {
  const collection = readCollection();
  collection.plans = [
    plan,
    ...collection.plans.filter((p) => p.id !== plan.id),
  ];
  collection.groups = collection.groups.filter((g) => g.planId !== plan.id);
  if (plan.status === "Published locally")
    collection.groups.unshift(groupFromPlan(plan));
  localStorage.setItem(key, JSON.stringify(collection));
}
export function deletePlan(id) {
  const { plans, groups } = readCollection();
  localStorage.setItem(
    key,
    JSON.stringify({
      plans: plans.filter((p) => p.id !== id),
      groups: groups.filter((g) => g.planId !== id),
    }),
  );
}
export function newPlan(t, mode) {
  return {
    id: crypto.randomUUID(),
    templateId: t.id,
    destination: t.destination,
    name: t.title,
    mode,
    status: "Draft",
    startDate: "",
    endDate: "",
    minBudget: t.minBudget,
    maxBudget: t.maxBudget,
    activities: [...t.activities],
    itinerary: [...t.itinerary],
    accommodation: t.accommodation,
    transportation: t.transportation,
    notes: "",
    groupId: crypto.randomUUID(),
    groupName: "",
    description: "",
    style: "Relaxed",
    minSize: 2,
    maxSize: 8,
    requirements: "",
  };
}
