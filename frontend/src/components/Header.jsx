import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-mark">P</div>
        <div>
          <div className="brand-title">Philoxenia Lite</div>
          <div className="brand-subtitle">Boutique rental management</div>
        </div>
      </div>
      <nav className="nav">
        <NavLink to="/" className="nav-link">
          Properties
        </NavLink>
        <NavLink to="/admin" className="nav-link">
          Admin
        </NavLink>
      </nav>
    </header>
  );
}
