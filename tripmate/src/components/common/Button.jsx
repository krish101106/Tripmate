import { Link } from "react-router-dom";
export default function Button({ to, outline, className = "", ...props }) {
  const Tag = to ? Link : "button";
  return (
    <Tag
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${outline ? "border border-brand text-brand hover:bg-mist" : "bg-brand text-white hover:bg-[#10382c]"} ${className}`}
      {...props}
    />
  );
}
