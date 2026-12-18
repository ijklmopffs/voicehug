import { CalendarCheck, Phone, Sparkles, ArrowRight } from 'lucide-react';
import {
  CALL_TYPES,
  OCCASIONS,
  RECORDING_PRICE,
  formatNaira,
} from '../data/voicehugData';

export default function ServicesPage({ onStartBooking }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow section-eyebrow-dark">Our Services</span>
          <h1>Simple, Heartfelt Call Packages</h1>
          <p>
            Personalized surprise calls for birthdays, appreciation, and every
            moment worth celebrating—priced transparently in Naira.
          </p>
        </div>
      </section>

      {/* Choose Your Call Type (2 clean cards) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Call Formats</span>
            <h2 className="section-title">
              Choose Your <span className="gradient-text">Call Type</span>
            </h2>
            <p className="section-subtitle">
              Select the perfect format for your surprise VoiceHug. Optional call
              recording is available for {formatNaira(RECORDING_PRICE)}.
            </p>
          </div>

          <div
            className="grid-2"
            style={{ maxWidth: 900, margin: '0 auto', alignItems: 'stretch' }}
          >
            {CALL_TYPES.map((type) => {
              const isSpecial = type.id === 'special';
              const Icon = isSpecial ? CalendarCheck : Phone;
              return (
                <div
                  key={type.id}
                  className="card"
                  style={{
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                    padding: '36px 28px',
                    borderColor: isSpecial ? 'var(--vh-coral)' : undefined,
                    borderWidth: isSpecial ? 2 : 1,
                  }}
                >
                  <div
                    className="step-badge"
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 18,
                      marginBottom: 4,
                      background: isSpecial
                        ? 'var(--vh-coral-soft)'
                        : 'var(--vh-purple-soft)',
                      color: isSpecial
                        ? 'var(--vh-coral-deep)'
                        : 'var(--vh-purple)',
                    }}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 style={{ fontSize: '1.65rem' }}>{type.name}</h3>

                  <p style={{ fontSize: '0.96rem', color: 'var(--vh-text-muted)' }}>
                    {type.description}
                  </p>

                  <div
                    style={{
                      width: '100%',
                      background: 'var(--vh-cream)',
                      border: '1px solid var(--vh-border)',
                      borderRadius: 14,
                      padding: '14px 16px',
                      display: 'grid',
                      gap: 6,
                      fontSize: '0.94rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Nigeria Calls</span>
                      <strong style={{ color: 'var(--vh-purple)' }}>
                        {formatNaira(type.localPrice)}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>International Calls</span>
                      <strong style={{ color: 'var(--vh-purple)' }}>
                        {formatNaira(type.internationalPrice)}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn ${isSpecial ? 'btn-primary' : 'btn-purple'}`}
                    style={{ marginTop: 'auto', width: '100%' }}
                    onClick={() => onStartBooking({ callTypeId: type.id })}
                  >
                    Book {type.name} <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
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
              Tap any occasion to jump straight to booking.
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
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: 'var(--vh-coral-deep)',
                  }}
                >
                  <Sparkles size={13} /> {occ.badge}
                </span>
                <h3 style={{ fontSize: '1.22rem' }}>{occ.label}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--vh-text-muted)' }}>
                  {occ.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-purple" style={{ padding: '68px 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 680 }}>
          <h2
            style={{
              fontSize: 'clamp(1.9rem, 3.8vw, 2.8rem)',
              color: '#FFF8F2',
              marginBottom: 14,
            }}
          >
            Ready to Surprise Someone?
          </h2>
          <p
            style={{
              color: 'rgba(255, 248, 242, 0.84)',
              fontSize: '1.05rem',
              marginBottom: 26,
            }}
          >
            Choose your call type and let VoiceHug create an unforgettable moment.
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
