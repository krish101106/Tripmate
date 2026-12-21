import { groups } from "../data/mockGroups";
import { departures } from "../data/groupDepartures";
import { getTemplate } from "./templateService";
import { getPublishedGroups } from "./planService";
export function getListings() {
  const samples = departures.map(([templateId, groupId, date]) => {
    const t = getTemplate(templateId),
      g = groups.find((item) => item.id === groupId);
    const startDate = "2027-" + date,
      endDate = new Date(Date.parse(startDate) + (t.duration - 1) * 86400000)
        .toISOString()
        .slice(0, 10);
    return {
      ...g,
      id: groupId + "-" + templateId,
      groupId,
      templateId,
      destination: t.destination,
      startDate,
      endDate,
      minBudget: t.minBudget,
      maxBudget: t.maxBudget,
      activities: t.activities,
    };
  });
  return [...getPublishedGroups(), ...samples];
}
