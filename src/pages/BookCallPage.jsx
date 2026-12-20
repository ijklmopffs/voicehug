import { useState } from "react";
import { CheckCircle2, PhoneCall, Plus, Trash2 } from "lucide-react";
import {
  CALL_TYPES,
  COUNTRIES,
  OCCASIONS,
  RELATIONSHIPS,
  TIME_SLOTS,
  formatNaira,
} from "../data/voicehugData";
import { generateRefCode, saveBooking } from "../utils/bookingStore";

const MAX_MESSAGE_WORDS = 200;

function countWords(text) {
  const trimmed = (text || "").trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function getTomorrowIso() {
  const d = new Date(Date.now() + 86400000);
  return d.toISOString().split("T")[0];
}

function createBlankRecipient(initialOccasionId) {
  return {
    recipientName: "",
    recipientPhone: "",
    country: "Nigeria",
    occasionId: initialOccasionId || "birthday",
    otherOccasion: "",
    date: getTomorrowIso(),
    timeSlot: "10:30 AM",
    relationship: "Friend",
    message: "",
    specialInstruction: "",
    callRecording: "yes",
  };
}

function getRecipientPrice(rec) {
  const regularCall = CALL_TYPES[0];
  return rec.country === "Nigeria"
    ? regularCall.localPrice
    : regularCall.internationalPrice;
}

export default function BookCallPage({
  initialOccasionId = "birthday",
  onOpenManage,
}) {
  const [caller, setCaller] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [recipients, setRecipients] = useState(() => [
    createBlankRecipient(initialOccasionId),
  ]);

  const [error, setError] = useState("");
  const [confirmedList, setConfirmedList] = useState(null);

  const updateRecipient = (idx, key, value) => {
    setError("");
    setRecipients((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [key]: value } : item)),
    );
  };

  const addRecipient = () => {
    setRecipients((prev) => [...prev, createBlankRecipient(initialOccasionId)]);
  };

  const removeRecipient = (idx) => {
    if (recipients.length <= 1) return;
    setRecipients((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!caller.name.trim() || !caller.phone.trim() || !caller.email.trim()) {
      setError("Please fill in your name, WhatsApp number, and email address.");
      return;
    }

    for (let i = 0; i < recipients.length; i += 1) {
      const r = recipients[i];
      const label = recipients.length > 1 ? ` (Recipient ${i + 1})` : "";
      if (
        !r.recipientName.trim() ||
        !r.recipientPhone.trim() ||
        !r.message.trim()
      ) {
        setError(
          `Please complete the recipient name, phone number, and message${label}.`,
        );
        return;
      }
      if (r.occasionId === "other" && !r.otherOccasion.trim()) {
        setError(`Please type the occasion in the "Other" box${label}.`);
        return;
      }
      if (countWords(r.message) > MAX_MESSAGE_WORDS) {
        setError(
          `Your message${label} exceeds ${MAX_MESSAGE_WORDS} words. Please shorten it slightly.`,
        );
        return;
      }
    }

    const regularCall = CALL_TYPES[0];

    const saved = recipients.map((rec) => {
      const matchedOccasion = OCCASIONS.find((o) => o.id === rec.occasionId);
      const customOccasion = rec.otherOccasion.trim();
      const occasionLabel = customOccasion
        ? customOccasion
        : matchedOccasion
          ? matchedOccasion.label
          : "Other";
      const refCode = generateRefCode();

      return saveBooking({
        refCode,
        status: "scheduled",
        occasionId: customOccasion ? "other" : rec.occasionId,
        occasionLabel,
        callTypeId: regularCall.id,
        callTypeName: regularCall.name,
        price: getRecipientPrice(rec),
        country: rec.country,
        callRecording: rec.callRecording === "yes",
        recipientName: rec.recipientName.trim(),
        recipientPhone: rec.recipientPhone.trim(),
        relationship: rec.relationship,
        message: rec.message.trim(),
        specialInstruction: rec.specialInstruction.trim(),
        date: rec.date,
        timeSlot: rec.timeSlot,
        senderName: caller.name.trim(),
        senderPhone: caller.phone.trim(),
        senderEmail: caller.email.trim(),
        createdAt: new Date().toISOString(),
      });
    });

    setConfirmedList(saved);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmedList) {
    const first = confirmedList[0];
    const totalConfirmed = confirmedList.reduce((sum, b) => sum + b.price, 0);

    return (
      <>
        <section className="page-banner">
          <div className="container">
            <span className="section-eyebrow section-eyebrow-dark">
              Booking Confirmed
            </span>
            <h1>Your VoiceHug Is Booked!</h1>
            <p>
              Save your booking reference code below to track, edit, or
              reschedule anytime.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: 680 }}>
            <div
              className="card"
              style={{
                textAlign: "center",
                padding: "38px 30px",
                borderColor: "var(--vh-coral)",
                borderWidth: 2,
              }}
            >
              <CheckCircle2
                size={48}
                color="#FF6B81"
                style={{ margin: "0 auto 14px" }}
              />
              <h2 style={{ fontSize: "1.9rem", marginBottom: 8 }}>
                Thank You, {first.senderName}!
              </h2>
              <p style={{ color: "var(--vh-text-muted)", marginBottom: 22 }}>
                We’ve reserved {confirmedList.length} surprise{" "}
                {confirmedList.length === 1 ? "call" : "calls"} totaling{" "}
                <strong>{formatNaira(totalConfirmed)}</strong>.
              </p>

              <div
                style={{
                  display: "grid",
                  gap: 12,
                  marginBottom: 26,
                  textAlign: "left",
                }}
              >
                {confirmedList.map((b) => (
                  <div
                    key={b.refCode}
                    style={{
                      background: "var(--vh-cream)",
                      border: "1px solid var(--vh-border)",
                      borderRadius: 14,
                      padding: 16,
                      display: "grid",
                      gap: 5,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 8,
                      }}
                    >
                      <strong
                        style={{
                          color: "var(--vh-purple)",
                          fontSize: "1.05rem",
                        }}
                      >
                        {b.refCode} — {b.recipientName}
                      </strong>
                      <strong style={{ color: "var(--vh-coral-deep)" }}>
                        {formatNaira(b.price)}
                      </strong>
                    </div>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--vh-text-muted)",
                      }}
                    >
                      {b.callTypeName} • {b.occasionLabel} • {b.date} at{" "}
                      {b.timeSlot}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  justifyContent: "center",
                }}
              >
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenManage(first.refCode)}
                >
                  Manage Booking
                </button>
                <button
                  type="button"
                  className="btn btn-outline-purple"
                  onClick={() => {
                    setConfirmedList(null);
                    setRecipients([createBlankRecipient(initialOccasionId)]);
                  }}
                >
                  Book Another Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">
            Book a Call
          </span>
          <h1>Send a Surprise VoiceHug</h1>
          <p>
            Nigeria calls are {formatNaira(CALL_TYPES[0].localPrice)} and
            international calls are{" "}
            {formatNaira(CALL_TYPES[0].internationalPrice)} — call recording is
            included.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 24 }}>
            {/* Personal Information */}
            <div className="card">
              <h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>
                Your Information
              </h2>

              <div className="grid-2" style={{ gap: 16 }}>
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label" htmlFor="vh-caller-name">
                    Your Name *
                  </label>
                  <input
                    id="vh-caller-name"
                    className="input"
                    placeholder="Your full name"
                    value={caller.name}
                    onChange={(e) => {
                      setError("");
                      setCaller((p) => ({ ...p, name: e.target.value }));
                    }}
                  />
                </div>

                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label" htmlFor="vh-caller-phone">
                    WhatsApp Number *
                  </label>
                  <input
                    id="vh-caller-phone"
                    type="tel"
                    className="input"
                    placeholder="+234 800 000 0000"
                    value={caller.phone}
                    onChange={(e) => {
                      setError("");
                      setCaller((p) => ({ ...p, phone: e.target.value }));
                    }}
                  />
                </div>
              </div>

              <div
                className="field-group"
                style={{ marginTop: 16, marginBottom: 0 }}
              >
                <label className="field-label" htmlFor="vh-caller-email">
                  Email Address *
                </label>
                <input
                  id="vh-caller-email"
                  type="email"
                  className="input"
                  placeholder="your.email@example.com"
                  value={caller.email}
                  onChange={(e) => {
                    setError("");
                    setCaller((p) => ({ ...p, email: e.target.value }));
                  }}
                />
              </div>
            </div>

            {/* Recipient Sections */}
            {recipients.map((rec, idx) => {
              const words = countWords(rec.message);
              const recPrice = getRecipientPrice(rec);

              return (
                <div className="card" key={idx}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 18,
                    }}
                  >
                    <h2 style={{ fontSize: "1.5rem" }}>
                      {recipients.length > 1
                        ? `Recipient ${idx + 1} Details`
                        : "Recipient Details"}
                    </h2>

                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <span
                        style={{
                          fontWeight: 800,
                          color: "var(--vh-coral-deep)",
                          fontSize: "1rem",
                        }}
                      >
                        {/* {formatNaira(recPrice)} */}
                      </span>
                      {recipients.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-outline-purple btn-sm"
                          onClick={() => removeRecipient(idx)}
                          aria-label={`Remove recipient ${idx + 1}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div className="field-group">
                      <label className="field-label">Recipient Name *</label>
                      <input
                        className="input"
                        placeholder="Who are we calling?"
                        value={rec.recipientName}
                        onChange={(e) =>
                          updateRecipient(idx, "recipientName", e.target.value)
                        }
                      />
                    </div>

                    <div className="field-group">
                      <label className="field-label">Recipient Phone *</label>
                      <input
                        type="tel"
                        className="input"
                        placeholder="+234 800 000 0000"
                        value={rec.recipientPhone}
                        onChange={(e) =>
                          updateRecipient(idx, "recipientPhone", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div className="field-group">
                      <label className="field-label">Recipient Country *</label>
                      <select
                        className="select"
                        value={rec.country}
                        onChange={(e) =>
                          updateRecipient(idx, "country", e.target.value)
                        }
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field-group">
                      <label className="field-label">Relationship *</label>
                      <select
                        className="select"
                        value={rec.relationship}
                        onChange={(e) =>
                          updateRecipient(idx, "relationship", e.target.value)
                        }
                      >
                        {RELATIONSHIPS.map((rel) => (
                          <option key={rel} value={rel}>
                            {rel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div className="field-group">
                      <label className="field-label">Occasion *</label>
                      <select
                        className="select"
                        value={rec.occasionId}
                        onChange={(e) =>
                          updateRecipient(idx, "occasionId", e.target.value)
                        }
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ.id} value={occ.id}>
                            {occ.label}
                          </option>
                        ))}
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="field-group">
                      <label className="field-label">Other</label>
                      <input
                        className="input"
                        placeholder="Type occasion if not listed above"
                        value={rec.otherOccasion}
                        onChange={(e) =>
                          updateRecipient(idx, "otherOccasion", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 16 }}>
                    <div className="field-group">
                      <label className="field-label">Call Date *</label>
                      <input
                        type="date"
                        className="input"
                        value={rec.date}
                        onChange={(e) =>
                          updateRecipient(idx, "date", e.target.value)
                        }
                      />
                    </div>

                    <div className="field-group">
                      <label className="field-label">Preferred Time *</label>
                      <select
                        className="select"
                        value={rec.timeSlot}
                        onChange={(e) =>
                          updateRecipient(idx, "timeSlot", e.target.value)
                        }
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="field-group">
                    <label className="field-label">Want Call Recording?</label>
                    <select
                      className="select"
                      value={rec.callRecording}
                      onChange={(e) =>
                        updateRecipient(idx, "callRecording", e.target.value)
                      }
                    >
                      <option value="yes">
                        Yes, send me the call recording (Included)
                      </option>
                      <option value="no">No recording needed</option>
                    </select>
                  </div>

                  <div className="field-group">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <label className="field-label">Personal Message *</label>
                      <span
                        style={{
                          fontSize: "0.78rem",
                          color:
                            words > MAX_MESSAGE_WORDS
                              ? "var(--vh-coral-deep)"
                              : "var(--vh-text-muted)",
                          fontWeight: words > MAX_MESSAGE_WORDS ? 700 : 500,
                        }}
                      >
                        {words}/{MAX_MESSAGE_WORDS} words
                      </span>
                    </div>
                    <textarea
                      className="textarea"
                      rows={4}
                      placeholder="Write the heartfelt message you want our host to deliver..."
                      value={rec.message}
                      onChange={(e) =>
                        updateRecipient(idx, "message", e.target.value)
                      }
                    />
                  </div>

                  <div className="field-group" style={{ marginBottom: 0 }}>
                    <label className="field-label">
                      Special Instructions (Optional)
                    </label>
                    <input
                      className="input"
                      placeholder="e.g. Name pronunciation or best time to reach them"
                      value={rec.specialInstruction}
                      onChange={(e) =>
                        updateRecipient(
                          idx,
                          "specialInstruction",
                          e.target.value,
                        )
                      }
                    />
                  </div>
                </div>
              );
            })}

            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <button
                type="button"
                className="btn btn-outline-purple btn-sm"
                onClick={addRecipient}
              >
                <Plus size={16} />
                Add Another Recipient
              </button>
            </div>

            {error && (
              <div
                role="alert"
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  background: "var(--vh-coral-soft)",
                  color: "var(--vh-coral-deep)",
                  fontWeight: 600,
                  fontSize: "0.92rem",
                }}
              >
                {error}
              </div>
            )}

            {/* Simple Booking Button (ready for Paystack integration) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                paddingTop: 8,
              }}
            >
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  minWidth: 260,
                  padding: "15px 34px",
                  fontSize: "1.02rem",
                }}
              >
                <PhoneCall size={18} />
                Book Call
              </button>
              <span
                style={{ fontSize: "0.84rem", color: "var(--vh-text-muted)" }}
              >
                You’ll proceed to Paystack checkout next to complete your
                booking.
              </span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
