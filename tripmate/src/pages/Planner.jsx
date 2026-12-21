import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import NotFoundPage from "./NotFoundPage";
import { activities, getTemplate } from "../services/templateService";
import { getPlans, savePlan } from "../services/planService";
import { Plus, Trash2 } from "lucide-react";
export default function Planner({ options = false }) {
  const { id } = useParams(),
    plan = getPlans().find((p) => p.id === id);
  if (!plan || !getTemplate(plan.templateId)) return <NotFoundPage />;
  if (options)
    return (
      <section className="wrap-page max-w-3xl py-16">
        <h1>Group travel in {plan.destination}</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Button outline to={"/mates?plan=" + id}>
            Find an Existing Group
          </Button>
          <Button to={"/plans/" + id}>Create My Own Group</Button>
        </div>
      </section>
    );
  return <Editor key={id} initial={plan} />;
}
function Editor({ initial }) {
  const [p, set] = useState(initial),
    [error, setError] = useState(""),
    navigate = useNavigate(),
    group = p.mode === "Group";
  function change(key, value) {
    set({ ...p, [key]: value });
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    const action = event.nativeEvent.submitter?.value;
    if (p.startDate && p.endDate && p.endDate < p.startDate)
      return setError("Return date must be on or after departure.");
    if (+p.maxBudget < +p.minBudget)
      return setError("Maximum budget must cover the minimum budget.");
    if (group && +p.minSize > +p.maxSize)
      return setError("Maximum group size must cover the minimum size.");
    if (
      action === "publish" &&
      (!p.groupName.trim() ||
        !p.description.trim() ||
        !p.startDate ||
        !p.endDate ||
        !p.activities.length)
    )
      return setError(
        "To publish, enter a group name, description, both dates and at least one activity.",
      );
    if (!p.name.trim()) return setError("Enter a trip name.");
    try {
      savePlan({
        ...p,
        minBudget: Number(p.minBudget),
        maxBudget: Number(p.maxBudget),
        mode: action === "companions" ? "Group" : p.mode,
        status: action === "publish" ? "Published locally" : "Draft",
      });
      navigate(
        action === "companions" ? "/plans/" + p.id + "/options" : "/my-trips",
      );
    } catch {
      setError(
        "This browser could not save the draft. Check available storage and try again.",
      );
    }
  }
  function field(key, label, type = "text", props = {}) {
    const common = {
      "aria-label": label,
      value: p[key],
      onChange: (e) => change(key, e.target.value),
      className: "field mt-1",
      ...props,
    };
    return (
      <label className="block text-sm font-medium">
        {label}
        {type === "textarea" ? (
          <textarea {...common} />
        ) : (
          <input type={type} {...common} />
        )}
      </label>
    );
  }
  return (
    <section className="wrap-page max-w-3xl py-10">
      <Link to={"/trips/" + p.templateId} className="text-sm text-brand">
        ← {p.destination}
      </Link>
      <h1 className="mt-3">
        {group ? "Plan a group trip" : "Personal trip planner"}
      </h1>
      <p className="my-4 text-muted">
        Drafts and published groups are saved on this device.
      </p>
      <form className="panels space-y-5" onSubmit={submit}>
        {field("name", "Trip name", "text", { required: true })}
        {group && (
          <>
            {field("groupName", "Group name")}
            {field("description", "Group description", "textarea")}
            {field("destination", "Destination", "text", { readOnly: true })}
          </>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("startDate", "Departure date", "date")}
          {field("endDate", "Return date", "date", { min: p.startDate })}
          {field("minBudget", "Minimum budget per person (₹)", "number", {
            required: true,
            min: 0,
          })}
          {field("maxBudget", "Maximum budget per person (₹)", "number", {
            required: true,
            min: 0,
          })}
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">Preferred activities</legend>
          <div className="flex flex-wrap gap-2">
            {[
              ...new Set([
                ...getTemplate(p.templateId).activities,
                ...activities,
              ]),
            ].map((a) => (
              <label
                key={a}
                className="rounded-full border border-line px-3 py-1 text-sm has-checked:bg-mist"
              >
                <input
                  type="checkbox"
                  className="mr-1 accent-brand"
                  checked={p.activities.includes(a)}
                  onChange={(e) =>
                    change(
                      "activities",
                      e.target.checked
                        ? [...p.activities, a]
                        : p.activities.filter((x) => x !== a),
                    )
                  }
                />
                {a}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Itinerary</legend>
          {p.itinerary.map((entry, i) => (
            <div key={i} className="mb-2 flex items-center gap-2">
              <label className="grow text-sm">
                Day {i + 1}
                <textarea
                  className="field"
                  value={entry}
                  onChange={(e) =>
                    change(
                      "itinerary",
                      p.itinerary.map((v, j) => (j === i ? e.target.value : v)),
                    )
                  }
                />
              </label>
              <button
                type="button"
                aria-label={"Remove day " + (i + 1)}
                onClick={() =>
                  change(
                    "itinerary",
                    p.itinerary.filter((_, j) => j !== i),
                  )
                }
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="flex gap-2 text-brand"
            onClick={() => change("itinerary", [...p.itinerary, ""])}
          >
            <Plus size={18} />
            Add day
          </button>
        </fieldset>
        {field("accommodation", "Accommodation preferences", "textarea")}
        {field("transportation", "Transportation", "textarea")}
        {field("notes", "Personal notes", "textarea")}
        {group && (
          <>
            {field("style", "Travel style", "text", { required: true })}
            <div className="grid grid-cols-2 gap-3">
              {field("minSize", "Minimum group size", "number", {
                required: true,
                min: 2,
              })}
              {field("maxSize", "Maximum group size", "number", {
                required: true,
                min: 2,
              })}
            </div>
            {field("requirements", "Additional group requirements", "textarea")}
          </>
        )}
        <p role="alert" className="text-red-700">
          {error}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button value="draft">Save Draft</Button>
          {group ? (
            <Button outline value="publish">
              Publish Group
            </Button>
          ) : (
            <Button outline value="companions">
              Find Travel Companions
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
