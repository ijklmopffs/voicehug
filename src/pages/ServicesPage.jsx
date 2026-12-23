import { Phone, Sparkles, ArrowRight } from "lucide-react";
import { CALL_TYPES, OCCASIONS, formatNaira } from "../data/voicehugData";

export default function ServicesPage({ onStartBooking }) {
  const regularCall = CALL_TYPES[0];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">
            Our Services
          </span>
          <h1>Simple, Heartfelt Voice Calls</h1>
          <p>
            Personalized surprise calls for birthdays, appreciation, and every
            moment worth celebrating, with call recording included.
          </p>
        </div>
      </section>

      {/* Single Call Type: Regular Call */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Call Format</span>
            <h2 className="section-title">
              Our <span className="gradient-text">Regular Call</span> Package
            </h2>
            <p className="section-subtitle">
              One straightforward, heartfelt call package. Call recording is
              included in the price at no extra charge.
            </p>
          </div>

          <div style={{ maxWidth: 520, margin: "0 auto" }}>
            <div
              className="card"
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                padding: "38px 30px",
                borderColor: "var(--vh-coral)",
                borderWidth: 2,
              }}
            >
              <div
                className="step-badge"
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  marginBottom: 4,
                  background: "var(--vh-coral-soft)",
                  color: "var(--vh-coral-deep)",
                }}
              >
                <Phone size={28} />
              </div>

              <h3 style={{ fontSize: "1.75rem" }}>{regularCall.name}</h3>

              <p style={{ fontSize: "0.96rem", color: "var(--vh-text-muted)" }}>
                {regularCall.description}
              </p>

              <div
                style={{
                  width: "100%",
                  background: "var(--vh-cream)",
                  border: "1px solid var(--vh-border)",
                  borderRadius: 14,
                  padding: "16px 18px",
                  display: "grid",
                  gap: 8,
                  fontSize: "0.98rem",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span>Nigeria Calls</span>
                  <strong
                    style={{ color: "var(--vh-purple)", fontSize: "1.08rem" }}
                  >
                    {formatNaira(regularCall.localPrice)}
                  </strong>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span>International Calls</span>
                  <strong
                    style={{ color: "var(--vh-purple)", fontSize: "1.08rem" }}
                  >
                    {formatNaira(regularCall.internationalPrice)}
                  </strong>
                </div>
                <div
                  style={{
                    paddingTop: 8,
                    borderTop: "1px dashed var(--vh-border)",
                    fontSize: "0.84rem",
                    color: "var(--vh-coral-deep)",
                    fontWeight: 700,
                  }}
                >
                  Call recording included at no extra cost
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: 4 }}
                onClick={() => onStartBooking({ callTypeId: regularCall.id })}
              >
                Book {regularCall.name} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Occasions Grid */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Occasions</span>
            <h2 className="section-title">
              Moments We <span className="gradient-text">Celebrate</span>
            </h2>
            <p className="section-subtitle">
              Tap any occasion to jump straight to booking, or type your own
              under Other.
            </p>
          </div>

          <div className="grid-3">
            {OCCASIONS.map((occ) => (
              <button
                key={occ.id}
                type="button"
                className="card"
                onClick={() => onStartBooking({ occasionId: occ.id })}
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "var(--vh-coral-deep)",
                  }}
                >
                  <Sparkles size={13} /> {occ.badge}
                </span>
                <h3 style={{ fontSize: "1.22rem" }}>{occ.label}</h3>
                <p
                  style={{ fontSize: "0.9rem", color: "var(--vh-text-muted)" }}
                >
                  {occ.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-purple" style={{ padding: "68px 0" }}>
        <div
          className="container"
          style={{ textAlign: "center", maxWidth: 680 }}
        >
          <h2
            style={{
              fontSize: "clamp(1.9rem, 3.8vw, 2.8rem)",
              color: "#FFF8F2",
              marginBottom: 14,
            }}
          >
            Ready to Surprise Someone?
          </h2>
          <p
            style={{
              color: "rgba(255, 248, 242, 0.84)",
              fontSize: "1.05rem",
              marginBottom: 26,
            }}
          >
            Book a Regular Call today and let VoiceHug create an unforgettable
            moment.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onStartBooking()}
          >
            Book Now
          </button>
        </div>
      </section>
    </>
  );
}
