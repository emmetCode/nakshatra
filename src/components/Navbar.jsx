import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Home() {
  const [todayBS, setTodayBS] = React.useState("");

  React.useEffect(() => {
    // Nepali date using Intl API
    const date = new Intl.DateTimeFormat("ne-NP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date());
    setTodayBS(date);
  }, []);
  return (
    <div className="home">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-symbol">✦</span>
          <span className="logo-text">
            <span className="logo-nep">नक्षत्र</span>
            {/* <span className="logo-eng">NAKSHATRA NEPAL</span> */}
          </span>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className="nav-link ">
              गृहपृष्ठ
            </NavLink>
          </li>
          <li>
            <NavLink to="/panchange" className="nav-link">
              पञ्चाङ्ग
            </NavLink>
          </li>
          <li>
            <NavLink to="/milan" className="nav-link">
              अष्टकूट वधू–वर मिलान चक्र
            </NavLink>
          </li>
        </ul>
        <div className="nav-cta">
          <span className="cta-btn">{todayBS}</span>
        </div>
      </nav>
    </div>
  );
}
