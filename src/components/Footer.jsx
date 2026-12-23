import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { VoiceHugLogo } from "./Navbar";

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: 14 }}>
              <VoiceHugLogo light />
            </div>
            <p style={{ fontSize: "0.94rem", lineHeight: 1.65, maxWidth: 320 }}>
              Human-delivered surprise phone calls crafted with warmth,
              storytelling, and care, helping you hug someone with your words
              across any distance.
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 18,
                padding: "7px 14px",
                borderRadius: 999,
                background: "rgba(255, 107, 129, 0.18)",
                color: "#FFD3DA",
                fontSize: "0.82rem",
                fontWeight: 600,
              }}
            >
              <Heart size={14} fill="#FF6B81" color="#FF6B81" />
              100% Real Human Voice Hosts
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              {[
                ["home", "Home"],
                ["about", "About VoiceHug"],
                ["services", "Call Packages"],
                ["book", "Book a Call"],
                ["manage", "Manage Booking"],
                ["contact", "Contact Support"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4>Popular Occasions</h4>
            <div className="footer-links">
              {[
                "Birthday Surprise",
                "Valentine's Day",
                "Thank You / Appreciation",
                "Anniversary & Love Note",
                "Mother's & Father's Day",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate("book")}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                fontSize: "0.93rem",
              }}
            >
              <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Mail size={18} color="#FF6B81" style={{ flexShrink: 0 }} />
                <a
                  href="mailto:voicehug975@gmail.com"
                  className="footer-link-btn"
                >
                  voicehug975@gmail.com
                </a>
              </li>

              <li
                style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
              >
                <Phone
                  size={18}
                  color="#FF6B81"
                  style={{ flexShrink: 0, marginTop: 3 }}
                />
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 4 }}
                >
                  <a href="tel:07075783667" className="footer-link-btn">
                    0707 578 3667
                  </a>
                  <a href="tel:09013964974" className="footer-link-btn">
                    0901 396 4974
                  </a>
                </div>
              </li>

              <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <MapPin size={18} color="#FF6B81" style={{ flexShrink: 0 }} />
                <span>Enugu, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} VoiceHug. All rights reserved.
          </span>
          <span>Crafted with Coral Pink, Deep Purple &amp; Cream warmth.</span>
        </div>
      </div>
    </footer>
  );
}
