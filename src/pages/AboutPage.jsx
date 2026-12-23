import { Heart, Mic2, Globe, Sparkles, ArrowRight } from "lucide-react";
import { UNSPLASH_IMAGES } from "../data/voicehugData";

const VALUES = [
  {
    title: "Real Voices, Zero Bots",
    desc: "Every call is hosted by a real human communicator trained in warm pacing, active listening, and joyful delivery.",
    Icon: Mic2,
  },
  {
    title: "Distance-Free Hugs",
    desc: "Whether your loved one is across town or across five time zones, we bridge the gap with an intimate phone moment.",
    Icon: Globe,
  },
  {
    title: "Thoughtfully Scripted",
    desc: "We weave your inside jokes, nicknames, and favorite memories into a natural conversation. It's never stiff or generic.",
    Icon: Sparkles,
  },
  {
    title: "Built on Kindness",
    desc: "VoiceHug exists to help busy people show up emotionally when flowers or text messages don’t feel personal enough.",
    Icon: Heart,
  },
];

export default function AboutPage({ onStartBooking }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">
            Our Story
          </span>
          <h1>Why We Built VoiceHug</h1>
          <p>
            A spoken voice carries warmth that emojis and greeting cards simply
            cannot match. We turn your heartfelt words into live surprise calls.
          </p>
        </div>
      </section>

      <section className="section">
        <div
          className="container grid-2"
          style={{ alignItems: "center", gap: 44 }}
        >
          <div
            style={{
              borderRadius: 26,
              overflow: "hidden",
              boxShadow: "var(--shadow-lg)",
              border: "5px solid #fff",
              aspectRatio: "4 / 3.4",
            }}
          >
            <img
              src={UNSPLASH_IMAGES.studioMic}
              alt="Warm podcast and voice recording microphone inside a quiet studio"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div>
            <span className="section-eyebrow">Human Connection First</span>
            <h2 className="section-title" style={{ fontSize: "2.2rem" }}>
              More Personal Than Flowers. More Memorable Than a Text.
            </h2>
            <p
              style={{
                color: "var(--vh-text-muted)",
                marginBottom: 16,
                fontSize: "1.02rem",
              }}
            >
              VoiceHug began with a simple realization: the moments we remember
              most are the ones where someone paused to tell us out loud why we
              matter.
            </p>
            <p
              style={{
                color: "var(--vh-text-muted)",
                marginBottom: 26,
                fontSize: "1.02rem",
              }}
            >
              Our team of warm voice hosts helps you surprise parents, partners,
              best friends, and teammates with live celebratory calls, heartfelt
              thank-yous, and keepsake recordings they can replay for years.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartBooking()}
            >
              Send Your First VoiceHug <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What Guides Every Call</span>
            <h2 className="section-title">
              The <span className="gradient-text">VoiceHug Promise</span>
            </h2>
          </div>

          <div className="grid-4">
            {VALUES.map(({ title, desc, Icon }) => (
              <div className="card" key={title}>
                <div className="step-badge">
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: "1.22rem", marginBottom: 10 }}>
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

      <section className="section">
        <div
          className="container grid-2"
          style={{ alignItems: "center", gap: 44 }}
        >
          <div>
            <span className="section-eyebrow">Global Celebrations</span>
            <h2 className="section-title" style={{ fontSize: "2.15rem" }}>
              Designed for Long-Distance Families &amp; Busy Friends
            </h2>
            <p
              style={{
                color: "var(--vh-text-muted)",
                marginBottom: 18,
                fontSize: "1.02rem",
              }}
            >
              Whether you’re working late across continents or planning a
              surprise while traveling, our flexible time-zone scheduling and
              pronunciation notes guarantee your call lands naturally and right
              on time.
            </p>
            <div
              style={{
                padding: 20,
                borderRadius: 18,
                background: "var(--vh-cream-deep)",
                borderLeft: "4px solid var(--vh-coral)",
                fontFamily: "var(--font-hand)",
                fontSize: "1.45rem",
                color: "var(--vh-purple)",
              }}
            >
              “Every ring is an invitation to make someone feel deeply seen.”
            </div>
          </div>

          <div
            style={{
              borderRadius: 26,
              overflow: "hidden",
              boxShadow: "var(--shadow-lg)",
              border: "5px solid #fff",
              aspectRatio: "4 / 3.2",
            }}
          >
            <img
              src={UNSPLASH_IMAGES.groupConversation}
              alt="Happy Nigerian family sharing warm smiles outdoors"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
