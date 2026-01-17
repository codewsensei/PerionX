import { NavLink } from "react-router-dom";
import img from "../assets/logo.png"

export default function Navbar() {
  return (
    <header className="border-b border-zinc-800 bg-black/60 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO + BRAND */}
        <div className="flex items-center gap-3">
          <img
            src={img}
            alt="PerionX Logo"
            className="h-8 w-auto"
          />
          {/* <span className="text-white font-bold text-lg tracking-wide">
            PerionX
          </span> */}
        </div>

        {/* NAV LINKS */}
        <nav className="flex gap-6 text-sm text-zinc-400">
          {[
            ["Home", "/"],
            ["Trade", "/trade"],
            ["Markets", "/markets"],
            ["Portfolio", "/portfolio"],
          ].map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive
                  ? "text-white"
                  : "hover:text-white transition"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
