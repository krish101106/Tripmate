import { useState } from "react";
import { Saved } from "../../hooks/useSaved.js";
export function SavedProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("tripmate.saved"));
      if (Array.isArray(data)) return data;
    } catch {}
    return [];
  });
  function toggle(id) {
    const next = ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id];
    setIds(next);
    try {
      localStorage.setItem("tripmate.saved", JSON.stringify(next));
    } catch {}
  }
  return <Saved.Provider value={{ ids, toggle }}>{children}</Saved.Provider>;
}
