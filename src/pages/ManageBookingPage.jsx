import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Edit3,
  PhoneCall,
  Search,
  XCircle,
} from "lucide-react";
import { TIME_SLOTS, formatNaira } from "../data/voicehugData";
import {
  findBookings,
  getBookings,
  updateBooking,
} from "../utils/bookingStore";

const STATUS_LABELS = {
  scheduled: { text: "Scheduled", cls: "status-scheduled" },
  crafting: { text: "Script Crafting", cls: "status-crafting" },
  completed: { text: "Call Delivered", cls: "status-completed" },
  cancelled: { text: "Cancelled", cls: "status-cancelled" },
};

export default function ManageBookingPage({
  initialRefCode = "",
  onStartBooking,
}) {
  const [query, setQuery] = useState(initialRefCode || "VH-202601");
  const [allBookings, setAllBookings] = useState(() => getBookings());
  const [results, setResults] = useState(() =>
    findBookings(initialRefCode || "VH-202601"),
  );
  const [editingCode, setEditingCode] = useState(null);
  const [editDate, setEditDate] = useState("");
  const [editSlot, setEditSlot] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  const runSearch = (q) => {
    setFeedback("");
    setEditingCode(null);
    setResults(findBookings(q));
  };

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  const startEdit = (booking) => {
    setEditingCode(booking.refCode);
    setEditDate(booking.date);
    setEditSlot(booking.timeSlot);
    setEditMessage(booking.message);
    setFeedback("");
  };

  const handleSaveEdit = (refCode) => {
    updateBooking(refCode, {
      date: editDate,
      timeSlot: editSlot,
      message: editMessage,
    });
    setAllBookings(getBookings());
    setResults(findBookings(query));
    setEditingCode(null);
    setFeedback(`Updated booking ${refCode} successfully.`);
  };

  const handleCancelBooking = (refCode) => {
    updateBooking(refCode, { status: "cancelled" });
    setAllBookings(getBookings());
    setResults(findBookings(query));
    setFeedback(`Booking ${refCode} has been cancelled.`);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">
            Booking Lookup
          </span>
          <h1>Manage Your VoiceHug Booking</h1>
          <p>
            Look up your reservation by reference code, email, or recipient name
            to check call status, update your note, or reschedule.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {/* Search Bar */}
          <div className="card" style={{ marginBottom: 24 }}>
            <form
              onSubmit={handleSubmitSearch}
              style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
            >
              <input
                type="text"
                className="input"
                style={{ flex: 1, minWidth: 220 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Reference Code (e.g. VH-202601), Email, or Name..."
                aria-label="Search bookings"
              />
              <button type="submit" className="btn btn-primary">
                <Search size={17} />
                Find Booking
              </button>
            </form>

            {/* Quick demo / saved chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
                marginTop: 14,
              }}
            >
              <span
                style={{ fontSize: "0.82rem", color: "var(--vh-text-muted)" }}
              >
                Quick lookup:
              </span>
              {allBookings.slice(0, 4).map((b) => (
                <button
                  key={b.refCode}
                  type="button"
                  className="btn btn-outline-purple btn-sm"
                  style={{ padding: "5px 12px", fontSize: "0.8rem" }}
                  onClick={() => {
                    setQuery(b.refCode);
                    runSearch(b.refCode);
                  }}
                >
                  {b.refCode} ({b.recipientName.split(" ")[0]})
                </button>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 16px",
                borderRadius: 14,
                background: "#E5F6EC",
                color: "#176B3A",
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              <CheckCircle2 size={18} />
              {feedback}
            </div>
          )}

          {results.length === 0 ? (
            <div className="card" style={{ textAlign: "center", padding: 42 }}>
              <h3 style={{ fontSize: "1.35rem", marginBottom: 8 }}>
                No matching booking found
              </h3>
              <p style={{ color: "var(--vh-text-muted)", marginBottom: 20 }}>
                Double-check your reference code (like{" "}
                <strong>VH-202601</strong>) or create a brand-new surprise call
                booking.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onStartBooking()}
              >
                <PhoneCall size={16} />
                Book a New VoiceHug
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 20 }}>
              {results.map((booking) => {
                const st =
                  STATUS_LABELS[booking.status] || STATUS_LABELS.scheduled;
                const isEditing = editingCode === booking.refCode;
                const isActionable =
                  booking.status !== "completed" &&
                  booking.status !== "cancelled";

                return (
                  <div className="card" key={booking.refCode}>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                        paddingBottom: 16,
                        borderBottom: "1px solid var(--vh-border)",
                        marginBottom: 18,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            color: "var(--vh-coral-deep)",
                            letterSpacing: "0.05em",
                          }}
                        >
                          REF: {booking.refCode}
                        </div>
                        <h2 style={{ fontSize: "1.45rem" }}>
                          {booking.occasionLabel} for {booking.recipientName}
                        </h2>
                      </div>

                      <span className={`status-pill ${st.cls}`}>{st.text}</span>
                    </div>

                    <div
                      className="grid-2"
                      style={{ gap: 14, fontSize: "0.94rem", marginBottom: 18 }}
                    >
                      <div>
                        <strong>Call Type:</strong>{" "}
                        {booking.callTypeName || booking.packageName} (
                        {formatNaira(booking.price)})
                      </div>
                      <div>
                        <strong>Recipient Phone:</strong>{" "}
                        {booking.recipientPhone}
                      </div>
                      <div>
                        <strong>Scheduled:</strong> {booking.date} at{" "}
                        {booking.timeSlot}
                        {booking.country ? ` • ${booking.country}` : ""}
                      </div>
                      <div>
                        <strong>Booked By:</strong> {booking.senderName} (
                        {booking.senderEmail})
                      </div>
                    </div>

                    {isEditing ? (
                      <div
                        style={{
                          background: "var(--vh-cream)",
                          padding: 18,
                          borderRadius: 14,
                          border: "1px solid var(--vh-border)",
                          marginBottom: 16,
                        }}
                      >
                        <div className="grid-2" style={{ gap: 12 }}>
                          <div className="field-group">
                            <label className="field-label">New Date</label>
                            <input
                              type="date"
                              className="input"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                            />
                          </div>
                          <div className="field-group">
                            <label className="field-label">New Time Slot</label>
                            <select
                              className="select"
                              value={editSlot}
                              onChange={(e) => setEditSlot(e.target.value)}
                            >
                              {TIME_SLOTS.map((slot) => (
                                <option key={slot}>{slot}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="field-group">
                          <label className="field-label">
                            Personal Script Note
                          </label>
                          <textarea
                            className="textarea"
                            rows={3}
                            value={editMessage}
                            onChange={(e) => setEditMessage(e.target.value)}
                          />
                        </div>

                        <div style={{ display: "flex", gap: 10 }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleSaveEdit(booking.refCode)}
                          >
                            Save Changes
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-purple btn-sm"
                            onClick={() => setEditingCode(null)}
                          >
                            Discard
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          background: "var(--vh-cream)",
                          padding: "14px 16px",
                          borderRadius: 12,
                          border: "1px solid var(--vh-border)",
                          fontSize: "0.93rem",
                          marginBottom: 18,
                        }}
                      >
                        <strong>Message to Speak:</strong> “{booking.message}”
                      </div>
                    )}

                    {isActionable && !isEditing && (
                      <div
                        style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
                      >
                        <button
                          type="button"
                          className="btn btn-outline-purple btn-sm"
                          onClick={() => startEdit(booking)}
                        >
                          <Edit3 size={15} />
                          <Calendar size={15} />
                          Reschedule / Edit Note
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{
                            background: "var(--vh-coral-soft)",
                            color: "var(--vh-coral-deep)",
                          }}
                          onClick={() => handleCancelBooking(booking.refCode)}
                        >
                          <XCircle size={15} />
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
