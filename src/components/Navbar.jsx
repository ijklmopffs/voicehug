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
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 44,
          height: 44,
          borderRadius: 12,
          background: light ? "#FFFFFF" : "transparent",
          padding: light ? 3 : 0,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <img
          src="/logo.jpg"
          alt="VoiceHug logo"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            mixBlendMode: light ? "normal" : "multiply",
          }}
        />
      </span>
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
