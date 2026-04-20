import { NavLink } from "react-router-dom";

const links = [
  { to: "/",          label: "HOME" },
  { to: "/generator", label: "GENERATE" },
  { to: "/history",   label: "HISTORY" },
  { to: "/about",     label: "ABOUT" },
];

export default function Navbar() {
  return (
    <nav style={{
      borderBottom: "1px solid #1a1a30",
      padding: "0 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 56,
      background: "#0a0a0f",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <style>{`
        .nav-logo {
          color: #00ff9d;
          font-size: 13px;
          letter-spacing: 4px;
          font-weight: 700;
          text-decoration: none;
          animation: flicker 8s infinite;
        }
        .nav-link {
          color: #2a4a3a;
          font-size: 10px;
          letter-spacing: 3px;
          text-decoration: none;
          padding: 6px 12px;
          border: 1px solid transparent;
          transition: all 0.2s;
        }
        .nav-link:hover {
          color: #00ff9d88;
          border-color: #00ff9d22;
        }
        .nav-link.active {
          color: #00ff9d;
          border-color: #00ff9d44;
          background: #00ff9d08;
        }
        .nav-links { display: flex; gap: 4px; }
      `}</style>

      <NavLink to="/" className="nav-logo">⬡ STRGEN</NavLink>

      <div className="nav-links">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className="nav-link"
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}