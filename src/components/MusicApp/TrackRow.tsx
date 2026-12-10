import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import type { AudioTrack } from '../../types/music';
import { TrackArtwork } from './TrackArtwork';

interface TrackRowProps {
  track: AudioTrack;
  isCurrent: boolean;
  isPlaying: boolean;
  onSelect: (track: AudioTrack) => void;
}

export function TrackRow({
  track,
  isCurrent,
  isPlaying,
  onSelect,
}: TrackRowProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onSelect(track)}
      style={{
        width: '100%',
        textAlign: 'left',
        padding: '10px 12px',
        borderRadius: '18px',
        background: isCurrent
          ? 'rgba(124, 92, 255, 0.2)'
          : 'rgba(22, 18, 38, 0.85)',
        border: isCurrent
          ? '1.5px solid rgba(255, 133, 169, 0.55)'
          : '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.24)',
      }}
    >
      <TrackArtwork
        track={track}
        size={48}
        borderRadius={13}
        isPlaying={isCurrent && isPlaying}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14.5px',
            fontWeight: 600,
            color: isCurrent ? '#ff9ebb' : '#ffffff',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {track.title}
        </div>
        <div
          style={{
            fontSize: '11.5px',
            color: '#a89ec9',
            marginTop: '2px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {track.subtitle}
        </div>
      </div>

      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: isCurrent
            ? 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)'
            : 'rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          flexShrink: 0,
        }}
      >
        {isCurrent && isPlaying ? (
          <Pause size={14} fill="#fff" />
        ) : (
          <Play size={14} fill="#fff" style={{ marginLeft: '1px' }} />
        )}
      </div>
    </motion.button>
  );
}

