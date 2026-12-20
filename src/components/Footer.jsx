import { useState } from "react";
import { Heart, Mail, CheckCircle2 } from "lucide-react";
import { VoiceHugLogo } from "./Navbar";

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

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
              storytelling, and care—helping you hug someone with your words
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
            <h4>Never Miss a Birthday</h4>
            <p
              style={{
                fontSize: "0.88rem",
                marginBottom: 14,
                color: "rgba(255,248,242,0.75)",
              }}
            >
              Get seasonal celebration ideas and gentle reminder prompts before
              big dates.
            </p>
            {subscribed ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 14px",
                  borderRadius: 12,
                  background: "rgba(255, 248, 242, 0.12)",
                  color: "#FFF8F2",
                  fontSize: "0.88rem",
                }}
              >
                <CheckCircle2 size={18} color="#FF6B81" />
                You’re on the VoiceHug reminder list!
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                style={{ display: "flex", gap: 8 }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for VoiceHug reminders"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: "10px 13px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,248,242,0.25)",
                    background: "rgba(255,248,242,0.1)",
                    color: "#FFF8F2",
                    fontSize: "0.88rem",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  aria-label="Subscribe"
                >
                  <Mail size={16} />
                </button>
              </form>
            )}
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
