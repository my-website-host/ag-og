import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, Music, AudioLines } from 'lucide-react';
import type { AudioTrack, MusicAppConfig } from '../../types/music';
import { TrackRow } from './TrackRow';
import { TrackArtwork } from './TrackArtwork';
import { AudioPlayerModal } from './AudioPlayerModal';

interface MusicAppScreenProps {
  config: MusicAppConfig;
  onBackHome: () => void;
}

type MusicTab = 'all' | 'songs' | 'notes';

export function MusicAppScreen({ config, onBackHome }: MusicAppScreenProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeTab, setActiveTab] = useState<MusicTab>('all');
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  const songs = useMemo(
    () => config.tracks.filter((t) => t.kind === 'song'),
    [config.tracks],
  );
  const voiceNotes = useMemo(
    () => config.tracks.filter((t) => t.kind === 'voice_note'),
    [config.tracks],
  );

  // Clean up audio on unmount
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const playTrack = (track: AudioTrack, openModal = true) => {
    const audio = audioRef.current;
    setHasError(false);

    if (currentTrack?.id === track.id && audio) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        void audio.play().catch(() => setHasError(true));
        setIsPlaying(true);
      }
      if (openModal) setIsPlayerOpen(true);
      return;
    }

    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    if (openModal) setIsPlayerOpen(true);

    if (audio) {
      audio.src = track.audioSrc;
      audio.load();
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setHasError(true);
        });
    }
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    }
  };

  const handleStepTrack = (direction: -1 | 1) => {
    if (!currentTrack || config.tracks.length === 0) return;
    const idx = config.tracks.findIndex((t) => t.id === currentTrack.id);
    const nextIdx =
      (idx + direction + config.tracks.length) % config.tracks.length;
    playTrack(config.tracks[nextIdx], false);
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        background:
          'linear-gradient(180deg, #161028 0%, #100c1d 48%, #0d0a14 100%)',
        color: '#f6f3ff',
      }}
    >
      {/* Hidden HTML5 Audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={() => handleStepTrack(1)}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      {/* Header */}
      <div
        style={{
          padding: '48px 14px 12px',
          background: 'rgba(18, 14, 32, 0.92)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to phone home"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={16} color="#ffffff" />
          </button>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 600,
                color: '#ffffff',
                lineHeight: 1.1,
              }}
            >
              {config.appName}
            </div>
            <div style={{ fontSize: '11px', color: '#a89ec9', marginTop: '2px' }}>
              {config.headerSubtitle}
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div style={{ display: 'flex', gap: '7px' }}>
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'songs', label: `Favorites (${songs.length})` },
              { id: 'notes', label: `Voice Notes (${voiceNotes.length})` },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: active
                    ? 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)'
                    : 'rgba(22, 18, 38, 0.85)',
                  border: active
                    ? 'none'
                    : '1px solid rgba(255, 255, 255, 0.14)',
                  color: active ? '#ffffff' : '#bdb3db',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Track Sections */}
      <div
        className="phone-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: currentTrack ? '14px 14px 92px' : '14px 14px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {(activeTab === 'all' || activeTab === 'songs') && (
          <section>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#ff9ebb',
                marginBottom: '10px',
              }}
            >
              <Music size={13} />
              <span>{config.songsSectionTitle}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {songs.map((track) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  isCurrent={currentTrack?.id === track.id}
                  isPlaying={isPlaying}
                  onSelect={(t) => playTrack(t, true)}
                />
              ))}
            </div>
          </section>
        )}

        {(activeTab === 'all' || activeTab === 'notes') && (
          <section>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#7ef2e4',
                marginBottom: '10px',
              }}
            >
              <AudioLines size={13} />
              <span>{config.notesSectionTitle}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {voiceNotes.map((track) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  isCurrent={currentTrack?.id === track.id}
                  isPlaying={isPlaying}
                  onSelect={(t) => playTrack(t, true)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mini Player Bar when minimized */}
      <AnimatePresence>
        {currentTrack && !isPlayerOpen && (
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            style={{
              position: 'absolute',
              left: '12px',
              right: '12px',
              bottom: '16px',
              zIndex: 20,
              padding: '8px 10px',
              borderRadius: '18px',
              background: 'rgba(26, 20, 44, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 133, 169, 0.35)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <button
              type="button"
              onClick={() => setIsPlayerOpen(true)}
              style={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textAlign: 'left',
              }}
            >
              <TrackArtwork
                track={currentTrack}
                size={40}
                borderRadius={11}
                isPlaying={isPlaying}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: '#ffffff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentTrack.title}
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: '#a89ec9',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentTrack.subtitle}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              {isPlaying ? (
                <Pause size={15} fill="#fff" />
              ) : (
                <Play size={15} fill="#fff" style={{ marginLeft: '2px' }} />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple Audio Player Modal */}
      <AnimatePresence>
        {currentTrack && isPlayerOpen && (
          <AudioPlayerModal
            track={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            hasError={hasError}
            onTogglePlay={handleTogglePlay}
            onPrev={() => handleStepTrack(-1)}
            onNext={() => handleStepTrack(1)}
            onSeek={handleSeek}
            onClose={() => setIsPlayerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

