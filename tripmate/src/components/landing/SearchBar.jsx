import {
  MapPin,
  Compass,
  CalendarDays,
  Wallet,
  Search,
  ChevronDown,
} from "lucide-react";
import { activities, budgets } from "../../services/templateService";
import Button from "../common/Button";
const fields = [
  ["destination", "Destination", MapPin, "Where to?"],
  ["activity", "Activity", Compass, "Any activity", activities],
  [
    "duration",
    "Duration",
    CalendarDays,
    "Any length",
    [3, 4, 5, 6, 8].map((n) => n + " days"),
  ],
  ["budget", "Budget", Wallet, "Any budget", Object.keys(budgets)],
];
export default function SearchBar({ filters, search }) {
  return (
    <form
      key={JSON.stringify(fields.map(([name]) => filters[name]))}
      onSubmit={(e) => {
        e.preventDefault();
        search(Object.fromEntries(new FormData(e.currentTarget)));
      }}
      className="mx-auto mt-4 lg:mt-7 grid max-w-[1030px] items-center rounded-3xl border border-black/5 bg-white p-3 text-left shadow-[0_6px_24px_#16382917] lg:grid-cols-[1.12fr_1fr_1fr_1fr_auto] lg:rounded-full lg:pl-4"
    >
      {fields.map(([name, label, Icon, placeholder, options]) => (
        <label
          key={name}
          className="relative flex min-w-0 items-center gap-3 border-line px-3 py-2 lg:px-4 max-lg:border-b lg:py-0.5 lg:not-first:border-l lg:px-6"
        >
          <Icon size={21} className="shrink-0 text-brand" strokeWidth={1.8} />
          <span className="flex min-w-0 flex-1 max-lg:items-center max-lg:justify-between lg:flex-col gap-1 text-[13px] font-semibold">
            {label}
            {options ? (
              <>
                <select
                  name={name}
                  defaultValue={filters[name]}
                  className="max-lg:w-[55%] truncate appearance-none bg-transparent pr-3 text-sm font-normal text-muted"
                >
                  <option value="">{placeholder}</option>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-4 bottom-2.5 lg:bottom-1"
                />
              </>
            ) : (
              <input
                name={name}
                defaultValue={filters[name]}
                placeholder={placeholder}
                className="max-lg:w-[55%] text-sm font-normal placeholder:text-muted"
              />
            )}
          </span>
        </label>
      ))}
      <Button className="h-11 lg:h-13 max-lg:mt-3 lg:px-7">
        <Search size={19} />
        Search
      </Button>
    </form>
  );
}
