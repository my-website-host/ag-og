import { AudioLines, Music2 } from 'lucide-react';
import type { AudioTrack } from '../../types/music';

interface TrackArtworkProps {
  track: AudioTrack;
  size: number;
  borderRadius?: number;
  isPlaying?: boolean;
}

export function TrackArtwork({
  track,
  size,
  borderRadius = 14,
  isPlaying = false,
}: TrackArtworkProps) {
  const iconSize = Math.round(size * 0.44);

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${borderRadius}px`,
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        background:
          track.accentGradient ??
          'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
      }}
    >
      {track.thumbnailSrc ? (
        <img
          src={track.thumbnailSrc}
          alt={track.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            opacity: 0.94,
          }}
        >
          {track.kind === 'voice_note' ? (
            <AudioLines size={iconSize} strokeWidth={2.2} />
          ) : (
            <Music2 size={iconSize} strokeWidth={2.2} />
          )}
        </div>
      )}

      {/* Subtle playing badge */}
      {isPlaying && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(13, 10, 20, 0.36)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: '3px',
            paddingBottom: `${Math.max(6, Math.round(size * 0.12))}px`,
          }}
        >
          <span className="typing-dot" style={{ width: '4px', height: '10px', borderRadius: '2px', background: '#fff' }} />
          <span className="typing-dot" style={{ width: '4px', height: '14px', borderRadius: '2px', background: '#fff' }} />
          <span className="typing-dot" style={{ width: '4px', height: '8px', borderRadius: '2px', background: '#fff' }} />
        </div>
      )}
    </div>
  );
}

