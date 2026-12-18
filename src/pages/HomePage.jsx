import { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  Gift,
  Headphones,
  Heart,
  Mic,
  PhoneCall,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
} from "lucide-react";
import {
  CALL_SAMPLES,
  OCCASIONS,
  TESTIMONIALS,
  UNSPLASH_IMAGES,
} from "../data/voicehugData";
import SampleMomentCard from "../components/SampleMomentCard";
import { previewPlayer } from "../utils/audioPreview";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pick an Occasion",
    desc: "Choose a birthday surprise, gratitude note, anniversary dedication, or spontaneous check-in.",
    Icon: Gift,
  },
  {
    step: "02",
    title: "Share Their Story",
    desc: "Add their name, phone number, inside jokes, and the personal message you want spoken aloud.",
    Icon: Heart,
  },
  {
    step: "03",
    title: "We make the calls",
    desc: "A host dials at your chosen time with warmth, music, or heartfelt pacing.",
    Icon: PhoneCall,
  },
  {
    step: "04",
    title: "Hear the Joy",
    desc: "They get an unforgettable surprise, and you receive delivery confirmation plus optional recorded audio.",
    Icon: Smile,
  },
];

const WHY_VOICEHUG = [
  {
    title: "Warm Human Callers",
    desc: "Never a robot or generic script—every VoiceHug is voiced live by an empathetic storyteller.",
    Icon: Mic,
  },
  {
    title: "Same-Day Express",
    desc: "Forgot a big date or feeling spontaneous? Book a same-day surprise call in minutes.",
    Icon: Clock,
  },
  {
    title: "Recorded Audio Clip",
    desc: "Save their laughter and reaction forever with a downloadable MP3 recording after the call.",
    Icon: Headphones,
  },
  {
    title: "Private & Respectful",
    desc: "Phone numbers and personal messages stay encrypted and are never shared outside your booking.",
    Icon: ShieldCheck,
  },
];

export default function HomePage({ onNavigate, onStartBooking }) {
  const [playingId, setPlayingId] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      previewPlayer.stop();
    };
  }, []);

  const handleTogglePlay = (sample) => {
    if (playingId === sample.id) {
      previewPlayer.stop(() => {
        setPlayingId(null);
        setProgress(0);
      });
      return;
    }

    setPlayingId(sample.id);
    setProgress(5);
    previewPlayer.start(
      sample.id,
      sample.notes,
      (pct) => setProgress(pct),
      () => {
        setPlayingId(null);
        setProgress(0);
      },
    );
  };

  const scrollToSamples = () => {
    const el = document.getElementById("voicehug-samples");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <Sparkles size={15} color="#FF6B81" />
              Live Surprise Call Gifting
            </div>

            <h1 className="hero-title">
              Send a Warm <span className="accent">Voice Hug</span> Across Any
              Distance.
            </h1>

            <p className="hero-lead">
              Book personalized, live phone calls delivered by hosts for
              birthdays, thank-yous, anniversaries, and moments when a text
              message just isn’t enough.
            </p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onStartBooking()}
              >
                <PhoneCall size={18} />
                Book a Surprise Call
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={scrollToSamples}
              >
                <Headphones size={18} />
                Listen to Call Moments
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-frame">
              <img
                src={UNSPLASH_IMAGES.heroSmileCall}
                alt="Woman smiling warmly while enjoying a surprise phone call outdoors"
              />
            </div>

            <div className="hero-float-tag">
              <Star size={15} fill="#FF6B81" color="#FF6B81" />
              98% Happy Tears Rate
            </div>

            <div className="hero-float-card">
              <div className="hero-float-icon">
                <Heart size={20} fill="#FFF8F2" color="#FFF8F2" />
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    color: "var(--vh-purple)",
                  }}
                >
                  “Best birthday gift ever!”
                </div>
                <div
                  style={{ fontSize: "0.8rem", color: "var(--vh-text-muted)" }}
                >
                  Birthday call delivered in 4 mins • Keepsake saved
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Simple 4-Step Flow</span>
            <h2 className="section-title">
              How <span className="gradient-text">VoiceHug</span> Works
            </h2>
            <p className="section-subtitle">
              From picking the moment to hearing their smile, booking a
              thoughtful surprise call takes less than three minutes.
            </p>
          </div>

          <div className="grid-4">
            {HOW_IT_WORKS.map(({ step, title, desc, Icon }) => (
              <div className="card" key={step}>
                <div className="step-number">Step {step}</div>
                <div className="step-badge">
                  <Icon size={23} />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: 10 }}>
                  {title}
                </h3>
                <p
                  style={{ fontSize: "0.94rem", color: "var(--vh-text-muted)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions Quick Launcher */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Every Reason to Reach Out</span>
            <h2 className="section-title">
              Choose Their <span className="gradient-text">Special Moment</span>
            </h2>
            <p className="section-subtitle">
              Select an occasion below to jump straight into the VoiceHug
              booking studio with tailored tone prompts.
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
                  gap: 10,
                }}
              >
                <span
                  style={{
                    alignSelf: "flex-start",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    padding: "4px 11px",
                    borderRadius: 999,
                    background: "var(--vh-purple-soft)",
                    color: "var(--vh-purple)",
                  }}
                >
                  {occ.badge}
                </span>
                <h3 style={{ fontSize: "1.25rem" }}>{occ.label}</h3>
                <p
                  style={{ fontSize: "0.93rem", color: "var(--vh-text-muted)" }}
                >
                  {occ.tagline}
                </p>
                <span
                  style={{
                    marginTop: "auto",
                    paddingTop: 8,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    color: "var(--vh-coral-deep)",
                  }}
                >
                  Book this occasion <ArrowRight size={15} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VoiceHug */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why VoiceHug</span>
            <h2 className="section-title">
              Crafted for{" "}
              <span className="gradient-text">Authentic Connection</span>
            </h2>
            <p className="section-subtitle">
              We treat every phone call like a handcrafted gift—personal,
              punctual, and deeply human.
            </p>
          </div>

          <div className="grid-4">
            {WHY_VOICEHUG.map(({ title, desc, Icon }) => (
              <div className="card" key={title} style={{ textAlign: "center" }}>
                <div
                  className="step-badge"
                  style={{
                    margin: "0 auto 18px",
                    background: "var(--vh-purple-soft)",
                    color: "var(--vh-purple)",
                  }}
                >
                  <Icon size={23} />
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 10 }}>
                  {title}
                </h3>
                <p
                  style={{ fontSize: "0.93rem", color: "var(--vh-text-muted)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Loved Worldwide</span>
            <h2 className="section-title">
              Stories From <span className="gradient-text">Happy Senders</span>
            </h2>
            <p className="section-subtitle">
              See how people use VoiceHug to celebrate family, friends, and
              partners across time zones.
            </p>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((item) => (
              <div
                className="card"
                key={item.id}
                style={{ display: "flex", flexDirection: "column", gap: 18 }}
              >
                <div style={{ display: "flex", gap: 4 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FF6B81" color="#FF6B81" />
                  ))}
                </div>

                <p style={{ fontSize: "0.96rem", color: "var(--vh-text)" }}>
                  “{item.quote}”
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginTop: "auto",
                    paddingTop: 12,
                    borderTop: "1px solid var(--vh-border)",
                  }}
                >
                  <img
                    src={item.avatar}
                    alt={item.name}
                    loading="lazy"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid var(--vh-coral-soft)",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "0.94rem",
                        color: "var(--vh-purple)",
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--vh-text-muted)",
                      }}
                    >
                      {item.occasion} • {item.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="section section-purple" style={{ padding: "72px 0" }}>
        <div
          className="container"
          style={{ textAlign: "center", maxWidth: 740 }}
        >
          <span className="section-eyebrow section-eyebrow-dark">
            Ready When You Are
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#FFF8F2",
              marginBottom: 16,
            }}
          >
            Make Someone’s Whole Week With One Unforgettable Ring.
          </h2>
          <p
            style={{
              color: "rgba(255, 248, 242, 0.84)",
              fontSize: "1.06rem",
              marginBottom: 30,
            }}
          >
            Reserve your preferred date and time slot today, or look up an
            existing reservation in seconds.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartBooking()}
            >
              <PhoneCall size={18} />
              Book Your VoiceHug Now
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onNavigate("services")}
            >
              Explore Packages
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
