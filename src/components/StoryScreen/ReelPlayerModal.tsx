import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  Music2,
} from 'lucide-react';
import type { StoryConfig } from '../../types/app';

interface ReelPlayerModalProps {
  config: StoryConfig;
  onFinish: () => void;
  onCloseEarly: () => void;
}

export function ReelPlayerModal({
  config,
  onFinish,
  onCloseEarly,
}: ReelPlayerModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback if browser blocks unmuted autoplay
        setNeedsTapToPlay(true);
      });
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleVideoEnded = () => {
    setHasEnded(true);
    setProgress(100);
    window.setTimeout(() => {
      onFinish();
    }, 450);
  };

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setNeedsTapToPlay(false);
    void video.play();
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasEnded(false);
    setProgress(0);
    video.currentTime = 0;
    void video.play();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      style={{
        position: 'absolute',
        inset: 0,
        background: '#0f0a1a',
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#ffffff',
      }}
    >
      {/* Video layer */}
      <video
        ref={videoRef}
        src={config.reel.videoSrc}
        playsInline
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnded}
        onClick={needsTapToPlay ? handleManualPlay : undefined}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Top & bottom readability scrims */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15,10,26,0.65) 0%, transparent 25%, transparent 65%, rgba(15,10,26,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top bar + progress */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '48px 16px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: '4px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.25)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #ff5c8a 0%, #ffd166 100%)',
              transition: 'width 0.12s linear',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={onCloseEarly}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.16)',
              backdropFilter: 'blur(8px)',
              fontSize: '12px',
              fontWeight: 600,
              color: '#fff',
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to chat</span>
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay reel"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>
      </div>

      {/* Center tap-to-play overlay if browser blocked autoplay */}
      {needsTapToPlay && (
        <div
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <button
            type="button"
            onClick={handleManualPlay}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #ff5c8a 0%, #ff965a 100%)',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 600,
              boxShadow: '0 10px 25px rgba(255, 92, 138, 0.45)',
            }}
          >
            <Play size={18} fill="#fff" />
            <span>Tap to play reel</span>
          </button>
        </div>
      )}

      {/* Bottom caption */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '16px 18px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: config.chatHeader.avatarGradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            {config.chatHeader.avatarInitials}
          </div>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>
            {config.chatHeader.displayName}
          </span>
          {hasEnded && (
            <span
              style={{
                marginLeft: 'auto',
                fontSize: '11px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: 'rgba(46, 196, 182, 0.25)',
                border: '1px solid rgba(46, 196, 182, 0.6)',
              }}
            >
              Returning to chat...
            </span>
          )}
        </div>

        <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.4, opacity: 0.95 }}>
          {config.reel.caption}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            opacity: 0.8,
          }}
        >
          <Music2 size={12} />
          <span>{config.reel.audioLabel}</span>
        </div>
      </div>
    </motion.div>
  );
}

