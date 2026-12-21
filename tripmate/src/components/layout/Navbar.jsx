import { Link, NavLink } from "react-router-dom";
import { CircleUserRound, Menu, X, Heart } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Button from "../common/Button";
export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-1.5 font-display text-[28px] font-extrabold tracking-[-.06em] text-brand"
    >
      <img src="/mark.svg" alt="" width="40" />
      tripmate.
    </Link>
  );
}
export default function Navbar() {
  const [open, set] = useState("");
  const header = useRef();

  useEffect(() => {
    function close(e) {
      if (!header.current.contains(e.target) || e.key === "Escape") set("");
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const links = [
    ["/", "Explore Trips"],
    ["/mates", "Find Travel Mates"],
    ["/my-trips", "My Trips"],
    ["/create-group", "Create a Group"],
  ].map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        "relative py-2 hover:text-brand " +
        (isActive
          ? "text-brand font-semibold lg:after:absolute lg:after:inset-x-0 lg:after:-bottom-1 lg:after:h-0.5 lg:after:bg-brand"
          : "")
      }
    >
      {label}
    </NavLink>
  ));
  const auth = (
    <>
      <Link to="/login" className="py-2 font-semibold">
        Login
      </Link>
      <Button to="/register" className="py-2.5">
        Sign Up
      </Button>
    </>
  );
  return (
    <header
      onClick={(e) => {
        if (e.target.closest("a")) set("");
      }}
      ref={header}
      className="sticky top-0 z-40 border-b border-line bg-white text-sm font-medium"
    >
      <div className="wrap-page relative flex h-17 items-center justify-between lg:h-20">
        <Logo />
        <nav className="hidden gap-9 lg:flex">{links}</nav>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-6 lg:flex">{auth}</div>
          {["profile", "menu"].map((name) => (
            <button
              key={name}
              className={name === "menu" ? "lg:hidden" : "text-brand"}
              aria-label={name}
              aria-expanded={open === name}
              onClick={() => set(open === name ? "" : name)}
            >
              {name === "profile" ? (
                <CircleUserRound size={28} strokeWidth={1.6} />
              ) : open === name ? (
                <X />
              ) : (
                <Menu />
              )}
            </button>
          ))}
        </div>
        {open && (
          <nav className="panels absolute right-0 top-full flex w-64 flex-col gap-3 shadow-lg">
            {open === "menu" && links}
            <Link to="/saved" className="flex items-center gap-2 py-2">
              <Heart size={18} /> Saved Trips
            </Link>
            {auth}
          </nav>
        )}
      </div>
    </header>
  );
}
