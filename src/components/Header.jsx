import { useState } from "react";
import { Link } from "react-router-dom";
import LogoImg from "../assets/images/Logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <img src={LogoImg} alt="Logo" className="logo" />

        <div className="header-right">
          <nav className={`nav ${menuOpen ? "open" : ""}`}>
            <ul>
              <li>
                <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              </li>
              <li>
                <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
              </li>
              <li>
                <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
              </li>
              <li>
                <Link to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
              </li>
              <li>
                <Link to="/faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
              </li>
            </ul>
          </nav>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          <Link to="/quote" className="pill btn-quote">Get a Quote</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
