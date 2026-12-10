import { motion } from 'framer-motion';
import { ChevronDown, Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import type { AudioTrack } from '../../types/music';
import { TrackArtwork } from './TrackArtwork';

interface AudioPlayerModalProps {
  track: AudioTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  hasError: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (nextTime: number) => void;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayerModal({
  track,
  isPlaying,
  currentTime,
  duration,
  hasError,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onClose,
}: AudioPlayerModalProps) {
  const safeDuration = duration > 0 ? duration : 0;
  const progressPercent =
    safeDuration > 0 ? Math.min(100, (currentTime / safeDuration) * 100) : 0;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        background:
          'radial-gradient(circle at 50% 25%, rgba(255, 92, 138, 0.24) 0%, transparent 48%), radial-gradient(circle at 80% 80%, rgba(124, 92, 255, 0.22) 0%, transparent 50%), linear-gradient(175deg, #161028 0%, #0d0a16 100%)',
        padding: '48px 22px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#ffffff',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Minimize player"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          <ChevronDown size={20} />
        </button>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#ff9ebb',
          }}
        >
          {track.kind === 'voice_note' ? 'Voice Note' : 'Favorite Song'}
        </span>

        <div style={{ width: '36px' }} />
      </div>

      {/* Center Artwork & Info */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <motion.div
          animate={isPlaying ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ marginBottom: '24px' }}
        >
          <TrackArtwork
            track={track}
            size={210}
            borderRadius={28}
            isPlaying={isPlaying}
          />
        </motion.div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '23px',
            fontWeight: 600,
            margin: '0 0 6px',
            color: '#ffffff',
            lineHeight: 1.2,
          }}
        >
          {track.title}
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: '13px',
            color: '#bdb3db',
            maxWidth: '260px',
            lineHeight: 1.4,
          }}
        >
          {track.subtitle}
        </p>

        {hasError && (
          <div
            style={{
              marginTop: '10px',
              fontSize: '11.5px',
              color: '#ff9ebb',
              background: 'rgba(255, 92, 138, 0.15)',
              padding: '5px 10px',
              borderRadius: '10px',
            }}
          >
            Could not play this audio format in your browser.
          </div>
        )}
      </div>

      {/* Bottom Seek Bar & Simple Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {/* Progress slider */}
        <div>
          <input
            type="range"
            min={0}
            max={safeDuration || 100}
            step={0.1}
            value={safeDuration ? Math.min(currentTime, safeDuration) : 0}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Seek audio"
            style={{
              width: '100%',
              accentColor: '#ff5c8a',
              cursor: 'pointer',
              height: '4px',
              background: `linear-gradient(90deg, #ff5c8a ${progressPercent}%, rgba(255,255,255,0.18) ${progressPercent}%)`,
            }}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#a89ec9',
              marginTop: '6px',
              fontWeight: 600,
            }}
          >
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(safeDuration)}</span>
          </div>
        </div>

        {/* Simple Prev / Play-Pause / Next */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '26px',
          }}
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onPrev}
            aria-label="Previous track"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <SkipBack size={20} fill="#fff" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            style={{
              width: '66px',
              height: '66px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 12px 28px rgba(255, 92, 138, 0.38)',
            }}
          >
            {isPlaying ? (
              <Pause size={26} fill="#fff" />
            ) : (
              <Play size={26} fill="#fff" style={{ marginLeft: '3px' }} />
            )}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onNext}
            aria-label="Next track"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <SkipForward size={20} fill="#fff" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

