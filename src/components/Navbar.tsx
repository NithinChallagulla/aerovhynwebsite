import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export function Demo() {
  return (
    <Link className="action" to="/contact?topic=demo">
      Request a Demo <ArrowUpRight size={17} />
    </Link>
  );
}
export default function Navbar() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) set(false);
      }}
    >
      <div className="wrap bar">
        <Link className="brand" to="/">
          <img alt="" src="/mark.png" />
          AEROVHYN
        </Link>
        <nav className={open ? "opened" : ""}>
          {Object.entries({
            "/": "Home",
            "/products": "Products",
            "/technology": "Technology",
            "/about": "About Us",
            "/contact": "Contact",
          }).map(([path, label]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Demo />
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
