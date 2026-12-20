import { useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "book", label: "Book a Call" },
  { id: "manage", label: "Manage Booking" },
  { id: "contact", label: "Contact" },
];

export function VoiceHugLogo({ light = false }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="vhNavGrad"
            x1="6"
            y1="6"
            x2="58"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#563A73" />
            <stop offset="100%" stopColor="#FF6B81" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#vhNavGrad)" />
        <path
          d="M32 48.5C32 48.5 14 37.6 14 24.8C14 19.3 18.3 15 23.8 15C27.2 15 30.2 16.7 32 19.3C33.8 16.7 36.8 15 40.2 15C45.7 15 50 19.3 50 24.8C50 37.6 32 48.5 32 48.5Z"
          fill="#FFF8F2"
          fillOpacity="0.96"
        />
        <path
          d="M23 28.5V31.5M27.5 25V35M32 22.5V37.5M36.5 25V35M41 28.5V31.5"
          stroke="#563A73"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="brand-wordmark"
        style={light ? { color: "#FFF8F2" } : undefined}
      >
        Voice<span>Hug</span>
      </span>
    </span>
  );
}

export default function Navbar({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-link"
          onClick={() => handleNav("home")}
          aria-label="VoiceHug Home"
        >
          <VoiceHugLogo />
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? "active" : ""}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleNav("book")}
          >
            <PhoneCall size={16} />
            Send a Hug
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${currentPage === item.id ? "active" : ""}`}
            style={{ textAlign: "left", padding: "11px 14px" }}
            onClick={() => handleNav(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: 8, width: "100%" }}
          onClick={() => handleNav("book")}
        >
          <PhoneCall size={17} />
          Book a Surprise Call
        </button>
      </div>
    </header>
  );
}
