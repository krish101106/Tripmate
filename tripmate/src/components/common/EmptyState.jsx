import { Compass } from "lucide-react";
export default function EmptyState({ title, children }) {
  return (
    <div className="py-16 text-center">
      <Compass className="mx-auto mb-4 text-brand" size={38} />
      <h2 className="mb-5">{title}</h2>
      {children}
    </div>
  );
}
