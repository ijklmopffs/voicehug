import { Pause, Play, Volume2 } from 'lucide-react';

const BAR_HEIGHTS = [38, 68, 52, 88, 64, 96, 48, 76, 90, 56, 72, 42, 82, 60, 44];

export default function SampleMomentCard({
  sample,
  isPlaying,
  progress,
  onTogglePlay,
}) {
  const filledBars = Math.round((progress / 100) * BAR_HEIGHTS.length);
  const currentLine =
    progress > 52 && sample.lines[1] ? sample.lines[1] : sample.lines[0];

  return (
    <article className="sample-card">
      <div className="sample-media">
        <img src={sample.image} alt={sample.imageAlt} loading="lazy" />
        <span className="sample-pill">{sample.category}</span>
      </div>

      <div className="sample-body">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <h3 style={{ fontSize: '1.28rem' }}>{sample.title}</h3>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: '0.78rem',
              fontWeight: 700,
              color: 'var(--vh-coral-deep)',
            }}
          >
            <Volume2 size={14} />
            {sample.durationLabel}
          </span>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--vh-text-muted)' }}>
          {sample.lines[0]}
        </p>

        <div className="audio-player-box">
          <div className="audio-controls">
            <button
              type="button"
              className="play-btn"
              onClick={() => onTogglePlay(sample)}
              aria-label={isPlaying ? `Pause ${sample.title}` : `Play ${sample.title}`}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} style={{ marginLeft: 2 }} />}
            </button>

            <div className="waveform" aria-hidden="true">
              {BAR_HEIGHTS.map((height, idx) => (
                <span
                  key={idx}
                  className={`wave-bar ${idx < filledBars ? 'filled' : ''} ${
                    isPlaying ? 'playing' : ''
                  }`}
                  style={{
                    height: `${height}%`,
                    animationDelay: `${idx * 0.05}s`,
                  }}
                />
              ))}
            </div>

            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--vh-purple)',
                minWidth: 36,
                textAlign: 'right',
              }}
            >
              {isPlaying ? `${progress}%` : 'Play'}
            </span>
          </div>

          {isPlaying && (
            <div className="transcript-caption">
              <strong style={{ fontStyle: 'normal', color: 'var(--vh-coral-deep)' }}>
                Live snippet:{' '}
              </strong>
              {currentLine}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
