
import { NavLink } from "react-router-dom";
import { CloudSun, LayoutDashboard, Info, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <CloudSun size={29} />
        <span>Weather<span className="brand-highlight">Nepal</span></span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          <LayoutDashboard size={17} />
          Dashboard
        </NavLink>

        <NavLink to="/about">
          <Info size={17} />
          About
        </NavLink>

        <NavLink to="/contact">
          <Mail size={17} />
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
