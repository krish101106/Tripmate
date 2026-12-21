import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getTemplates, getTemplate } from "../services/templateService";
import { newPlan, savePlan } from "../services/planService";
import Button from "../components/common/Button";
export default function CreateGroup() {
  const navigate = useNavigate(),
    [error, set] = useState("");
  return (
    <form
      className="wrap-page max-w-xl space-y-5 py-12"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const p = newPlan(
            getTemplate(e.currentTarget.elements.destination.value),
            "Group",
          );
          savePlan(p);
          navigate("/plans/" + p.id);
        } catch {
          set("Could not save this draft. Check your browser storage.");
        }
      }}
    >
      <h1>Create a Group</h1>
      <label className="block">
        Choose a destination
        <select required name="destination" className="field mt-2">
          <option value="">Select destination</option>
          {getTemplates().map((t) => (
            <option key={t.id} value={t.id}>
              {t.destination}
            </option>
          ))}
        </select>
      </label>
      <Button>Continue</Button>
      <p role="alert">{error}</p>
    </form>
  );
}
