import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { THEME_CONFIG } from '../../config/themeConfig';

interface DeskSceneProps {
  children: ReactNode;
  isOnTable: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  showReplayButton?: boolean;
  onReplayStory?: () => void;
}

const AMBIENT_SPARKLES = [
  { top: '12%', left: '14%', size: 4, delay: 0 },
  { top: '20%', right: '18%', size: 5, delay: 0.7 },
  { top: '38%', left: '9%', size: 3, delay: 1.4 },
  { top: '65%', right: '12%', size: 4, delay: 0.4 },
  { top: '78%', left: '16%', size: 5, delay: 1.1 },
  { top: '84%', right: '22%', size: 3, delay: 1.8 },
];

export function DeskScene({
  children,
  isOnTable,
  isMuted,
  onToggleMute,
  showReplayButton = false,
  onReplayStory,
}: DeskSceneProps) {
  return (
    <div
      className={isOnTable ? 'stage-shell stage-shell-intro' : 'stage-shell'}
      style={{
        minHeight: '100dvh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: THEME_CONFIG.stageBackground,
        overflow: 'hidden',
      }}
    >
      {/* Subtle atmospheric glow & floating stars */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <motion.div
          animate={{
            opacity: isOnTable ? [0.45, 0.75, 0.45] : 0.28,
            scale: isOnTable ? [1, 1.08, 1] : 1,
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '54%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255, 92, 138, 0.22) 0%, rgba(124, 92, 255, 0.14) 48%, transparent 72%)',
            filter: 'blur(36px)',
          }}
        />

        {AMBIENT_SPARKLES.map((dot, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.2, 0.85, 0.2], scale: [0.9, 1.25, 0.9] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: dot.delay,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: dot.top,
              left: dot.left,
              right: dot.right,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              borderRadius: '50%',
              background: '#ffd8e6',
              boxShadow: '0 0 10px rgba(255, 165, 200, 0.7)',
            }}
          />
        ))}
      </div>

      {/* Top-right controls */}
      <div
        style={{
          position: 'fixed',
          top: '10px',
          right: '12px',
          zIndex: 50,
          display: 'flex',
          gap: '8px',
        }}
      >
        {showReplayButton && onReplayStory && (
          <button
            type="button"
            onClick={onReplayStory}
            title="Replay opening story"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 12px',
              borderRadius: '999px',
              background: 'rgba(18, 14, 32, 0.78)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
              border: '1px solid rgba(255,255,255,0.16)',
              fontSize: '12px',
              fontWeight: 600,
              color: '#f4f0ff',
            }}
          >
            <RotateCcw size={13} />
            <span>Replay</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute UI sounds' : 'Mute UI sounds'}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            background: 'rgba(18, 14, 32, 0.78)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255,255,255,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f4f0ff',
          }}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      {/* Main centered content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: isOnTable ? 'auto' : '100%',
        }}
      >
        {children}
      </div>

      <style>{`
        .stage-shell {
          padding: 16px 14px;
        }
        @media (max-width: 520px) {
          .stage-shell:not(.stage-shell-intro) {
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}
