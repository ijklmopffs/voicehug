import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MessageCircleHeart,
  Send,
} from "lucide-react";
import { FAQS } from "../data/voicehugData";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Custom Group Celebration",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({
      name: "",
      email: "",
      topic: "Custom Group Celebration",
      message: "",
    });
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">
            We’re Here to Help
          </span>
          <h1>Contact VoiceHug Care</h1>
          <p>
            Planning a corporate appreciation wave, multilingual tribute, or
            need help with an urgent surprise? Reach out anytime.
          </p>
        </div>
      </section>

      <section className="section">
        <div
          className="container grid-2"
          style={{ alignItems: "start", gap: 36 }}
        >
          {/* Contact Form */}
          <div className="card">
            <h2 style={{ fontSize: "1.7rem", marginBottom: 8 }}>
              Send Us a Message
            </h2>
            <p style={{ color: "var(--vh-text-muted)", marginBottom: 22 }}>
              Our concierge team responds within 2 hours during calling hours.
            </p>

            {sent ? (
              <div
                style={{
                  padding: 28,
                  borderRadius: 18,
                  background: "var(--vh-cream)",
                  border: "1px solid var(--vh-coral)",
                  textAlign: "center",
                }}
              >
                <CheckCircle2
                  size={40}
                  color="#FF6B81"
                  style={{ margin: "0 auto 12px" }}
                />
                <h3 style={{ fontSize: "1.35rem", marginBottom: 8 }}>
                  Message Received!
                </h3>
                <p style={{ color: "var(--vh-text-muted)", marginBottom: 18 }}>
                  Thank you for reaching out to VoiceHug. We’ll reply to your
                  inbox shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-outline-purple btn-sm"
                  onClick={() => setSent(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field-group">
                  <label className="field-label" htmlFor="vh-contact-name">
                    Your Name *
                  </label>
                  <input
                    id="vh-contact-name"
                    required
                    className="input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="vh-contact-email">
                    Email Address *
                  </label>
                  <input
                    id="vh-contact-email"
                    type="email"
                    required
                    className="input"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="alex@example.com"
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="vh-contact-topic">
                    Topic
                  </label>
                  <select
                    id="vh-contact-topic"
                    className="select"
                    value={form.topic}
                    onChange={(e) =>
                      setForm({ ...form, topic: e.target.value })
                    }
                  >
                    <option>Custom Group Celebration</option>
                    <option>Existing Booking Support</option>
                    <option>Multilingual / Regional Caller Request</option>
                    <option>Corporate &amp; Team Gifting</option>
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="vh-contact-msg">
                    How Can We Help? *
                  </label>
                  <textarea
                    id="vh-contact-msg"
                    required
                    rows={4}
                    className="textarea"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your surprise idea or question..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Support Info + FAQ */}
          <div style={{ display: "grid", gap: 22 }}>
            <div className="card">
              <h3 style={{ fontSize: "1.35rem", marginBottom: 14 }}>
                Care Desk Details
              </h3>
              <div style={{ display: "grid", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="step-badge" style={{ marginBottom: 0 }}>
                    <Mail size={19} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>voicehug975@gmail.com</div>
                    <div
                      style={{
                        fontSize: "0.84rem",
                        color: "var(--vh-text-muted)",
                      }}
                    >
                      Concierge &amp; custom script help
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="step-badge" style={{ marginBottom: 0 }}>
                    <Clock size={19} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      Daily 8:00 AM – 10:00 PM
                    </div>
                    <div
                      style={{
                        fontSize: "0.84rem",
                        color: "var(--vh-text-muted)",
                      }}
                    >
                      Global time-zone call scheduling
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="step-badge" style={{ marginBottom: 0 }}>
                    <MessageCircleHeart size={19} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      Team &amp; Event Bundles
                    </div>
                    <div
                      style={{
                        fontSize: "0.84rem",
                        color: "var(--vh-text-muted)",
                      }}
                    >
                      Send 10+ appreciation hugs at once
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: "1.35rem", marginBottom: 14 }}>
                Frequently Asked Questions
              </h3>
              <div style={{ display: "grid", gap: 10 }}>
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      style={{
                        borderRadius: 14,
                        border: "1px solid var(--vh-border)",
                        background: isOpen ? "var(--vh-cream)" : "#fff",
                        overflow: "hidden",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        style={{
                          width: "100%",
                          background: "none",
                          border: "none",
                          padding: "13px 15px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                          textAlign: "left",
                          fontWeight: 700,
                          color: "var(--vh-purple)",
                          cursor: "pointer",
                        }}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={17}
                          style={{
                            flexShrink: 0,
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            padding: "0 15px 14px",
                            fontSize: "0.9rem",
                            color: "var(--vh-text-muted)",
                          }}
                        >
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
