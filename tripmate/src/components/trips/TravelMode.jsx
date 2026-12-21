import { useRef, useState } from "react";
import { UserRound, UsersRound, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import { newPlan, savePlan } from "../../services/planService";
export default function TravelMode({ template }) {
  const dialog = useRef(),
    navigate = useNavigate();
  const [mode, set] = useState(""),
    [error, setError] = useState("");
  function start() {
    try {
      const plan = newPlan(template, mode);
      savePlan(plan);
      dialog.current.close();
      navigate("/plans/" + plan.id + (mode === "Group" ? "/options" : ""));
    } catch {
      setError("Unable to save a plan. Check browser storage and try again.");
    }
  }
  return (
    <>
      <Button
        className="lg:mt-5 lg:w-full"
        onClick={() => dialog.current.showModal()}
      >
        Plan This Trip
      </Button>
      <dialog
        aria-labelledby="mode-title"
        ref={dialog}
        className="panels fixed inset-0 m-auto w-[min(94%,620px)] backdrop:bg-black/40"
      >
        <div className="flex items-center justify-between">
          <h2 id="mode-title">How would you like to travel?</h2>
          <button aria-label="Close" onClick={() => dialog.current.close()}>
            <X />
          </button>
        </div>
        <div className="my-6 grid gap-3 sm:grid-cols-2">
          {[
            [
              UserRound,
              "Solo",
              "Explore at your own pace and personalise your adventure.",
            ],
            [
              UsersRound,
              "Group",
              "Find like-minded travellers and experience the journey together.",
            ],
          ].map(([Icon, value, desc]) => (
            <label
              key={value}
              className="cursor-pointer rounded-xl border border-line p-4 has-checked:border-brand has-checked:bg-mist"
            >
              <input
                className="float-right accent-brand"
                type="radio"
                name="mode"
                checked={mode === value}
                onChange={() => set(value)}
              />
              <Icon className="mb-3 text-brand" />
              <strong>{value} Travel</strong>
              <p className="mt-2 text-sm text-muted">{desc}</p>
            </label>
          ))}
        </div>
        <Button
          disabled={!mode}
          className="disabled:opacity-40"
          onClick={start}
        >
          Continue
        </Button>
        <p role="alert">{error}</p>
      </dialog>
    </>
  );
}
