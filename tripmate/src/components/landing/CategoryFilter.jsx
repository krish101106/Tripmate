import {
  LayoutGrid,
  TreePalm,
  MountainSnow,
  Compass,
  Footprints,
  Tent,
  Trees,
  Landmark,
  Backpack,
  Car,
  PawPrint,
  Flower2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
const categories = {
  "All Trips": LayoutGrid,
  Beaches: TreePalm,
  Mountains: MountainSnow,
  Adventure: Compass,
  Hiking: Footprints,
  Camping: Tent,
  Nature: Trees,
  "Cultural Exploration": Landmark,
  Backpacking: Backpack,
  "Road Trips": Car,
  Wildlife: PawPrint,
  Relaxation: Flower2,
};
export default function CategoryFilter({ category = "", select }) {
  const row = useRef();
  const [edges, set] = useState([false, false]);
  function check() {
    const el = row.current;
    if (!el) return;
    set([
      el.scrollLeft > 1,
      el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    ]);
  }
  useEffect(() => {
    const observer = new ResizeObserver(check);
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);
  return (
    <nav
      aria-label="Trip categories"
      className="wrap-page flex items-center gap-2 border-b border-line"
    >
      {edges[0] && (
        <button
          aria-label="Previous categories"
          onClick={() =>
            row.current.scrollBy({ left: -300, behavior: "smooth" })
          }
        >
          <ChevronLeft />
        </button>
      )}
      <div
        ref={row}
        onScroll={check}
        className="flex flex-1 justify-between gap-5 md:gap-7 overflow-x-auto [scrollbar-width:none]"
      >
        {Object.entries(categories).map(([name, Icon]) => {
          const value = name === "All Trips" ? "" : name;
          return (
            <button
              key={name}
              aria-pressed={value === category}
              onClick={() => select(value)}
              className="flex shrink-0 flex-col items-center gap-2 border-b-[2.5px] border-transparent px-1 pt-4 pb-3 md:pt-6 md:pb-4 text-[13px] font-medium text-muted hover:text-brand focus-visible:-outline-offset-2 aria-pressed:border-brand aria-pressed:font-semibold aria-pressed:text-brand"
            >
              <Icon size={25} strokeWidth={1.65} />
              {name}
            </button>
          );
        })}
      </div>
      {edges[1] && (
        <button
          className="rounded-full border border-line p-1"
          aria-label="More categories"
          onClick={() =>
            row.current.scrollBy({ left: 300, behavior: "smooth" })
          }
        >
          <ChevronRight size={18} />
        </button>
      )}
    </nav>
  );
}
