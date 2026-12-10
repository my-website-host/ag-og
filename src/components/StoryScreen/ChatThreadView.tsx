import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, Sparkles, Film } from 'lucide-react';
import { THEME_CONFIG } from '../../config/themeConfig';
import type {
  ReplyChoice,
  ScriptedMessage,
  StoryConfig,
  StoryStage,
} from '../../types/app';

interface ChatThreadViewProps {
  config: StoryConfig;
  stage: StoryStage;
  hasWatchedReel: boolean;
  messages: ScriptedMessage[];
  isTyping: boolean;
  onWatchReel: () => void;
  onSelectReact: () => void;
  onSelectReply: (choice: ReplyChoice) => void;
  onOpenTransition: () => void;
}

export function ChatThreadView({
  config,
  stage,
  hasWatchedReel,
  messages,
  isTyping,
  onWatchReel,
  onSelectReact,
  onSelectReply,
  onOpenTransition,
}: ChatThreadViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages.length, isTyping, stage]);

  const showReplyChoices = stage === 'chat_reply_prompt';
  const showDoneAction = stage === 'chat_done';

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        background: '#0d0a14',
      }}
    >
      {/* Screen wallpaper background */}
      <img
        src={THEME_CONFIG.screenBgImageSrc}
        alt=""
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle dark readability scrim so bunny plushie stays visible */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10, 8, 18, 0.56) 0%, rgba(10, 8, 18, 0.38) 45%, rgba(10, 8, 18, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Chat header */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '48px 16px 12px',
          background: 'rgba(15, 12, 26, 0.76)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '11px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '14px',
            background: config.chatHeader.avatarGradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            position: 'relative',
            boxShadow: '0 5px 12px rgba(255, 107, 139, 0.32)',
          }}
        >
          {config.chatHeader.avatarInitials}
          <span
            style={{
              position: 'absolute',
              bottom: '-2px',
              right: '-2px',
              width: '11px',
              height: '11px',
              borderRadius: '50%',
              background: '#2ec4b6',
              border: '2px solid #130f21',
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '16px',
              fontWeight: 600,
              color: '#ffffff',
              lineHeight: 1.1,
            }}
          >
            {config.chatHeader.displayName}
          </div>
          <div style={{ fontSize: '11px', color: '#bfb5de', marginTop: '2px' }}>
            {config.chatHeader.statusText} • {config.chatHeader.handle}
          </div>
        </div>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '5px 10px',
            borderRadius: '999px',
            background: 'rgba(255, 92, 138, 0.2)',
            border: '1px solid rgba(255, 133, 169, 0.35)',
            color: '#ff9ebb',
          }}
        >
          DM
        </span>
      </div>

      {/* Scrollable chat feed */}
      <div
        ref={scrollRef}
        className="phone-scroll"
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          overflowY: 'auto',
          padding: '14px 14px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Pre-reel messages (e.g. 18 Sept belated birthday wish) */}
        {config.preReelMessages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {msg.dateDivider && <DateDividerPill label={msg.dateDivider} />}
            <MessageBubble message={msg} />
          </div>
        ))}

        {config.reelDateDivider && (
          <DateDividerPill label={config.reelDateDivider} />
        )}

        {/* Sent Reel Card */}
        <motion.button
          type="button"
          onClick={onWatchReel}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            alignSelf: 'flex-start',
            width: '216px',
            borderRadius: '22px',
            overflow: 'hidden',
            background: '#161024',
            boxShadow: hasWatchedReel
              ? '0 10px 24px rgba(46, 196, 182, 0.25)'
              : '0 14px 30px rgba(255, 92, 138, 0.3)',
            border: hasWatchedReel
              ? '2px solid #2ec4b6'
              : '2px solid #ff7ca3',
            textAlign: 'left',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'relative',
              height: '250px',
              width: '100%',
              background: '#1b132e',
            }}
          >
            {/* Muted preview loop */}
            <video
              src={config.reel.videoSrc}
              muted
              loop
              autoPlay
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.86,
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(16,10,28,0.5) 0%, rgba(16,10,28,0.12) 45%, rgba(16,10,28,0.78) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#fff',
                    background: 'rgba(14, 10, 24, 0.68)',
                    padding: '4px 8px',
                    borderRadius: '999px',
                  }}
                >
                  <Film size={11} />
                  <span>REEL</span>
                </span>

                {hasWatchedReel && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#0e3d38',
                      background: '#7ef2e4',
                      padding: '4px 8px',
                      borderRadius: '999px',
                    }}
                  >
                    <CheckCircle2 size={11} />
                    <span>{config.reel.watchedBadgeLabel}</span>
                  </span>
                )}
              </div>

              {/* Center Play Button */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <motion.div
                  animate={hasWatchedReel ? undefined : { scale: [1, 1.09, 1] }}
                  transition={{ duration: 1.7, repeat: Infinity }}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: hasWatchedReel
                      ? 'rgba(255,255,255,0.24)'
                      : 'linear-gradient(135deg, #ff5c8a 0%, #ff965a 100%)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                  }}
                >
                  <Play size={22} color="#fff" fill="#fff" style={{ marginLeft: '2px' }} />
                </motion.div>
              </div>

              <div style={{ color: '#fff' }}>
                <div style={{ fontSize: '11px', fontWeight: 700 }}>
                  {config.reel.senderLabel}
                </div>
                <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '2px' }}>
                  {hasWatchedReel ? 'Tap to rewatch' : config.reel.tapToWatchLabel}
                </div>
              </div>
            </div>
          </div>
        </motion.button>

        {/* Dynamic follow-up messages */}
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              alignSelf: 'flex-start',
              background: 'rgba(22, 18, 38, 0.84)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '18px 18px 18px 6px',
              padding: '10px 14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.28)',
            }}
          >
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </motion.div>
        )}
      </div>

      {/* Bottom reply tray / prompt */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '10px 14px 20px',
          background: 'rgba(15, 12, 26, 0.82)',
          backdropFilter: 'blur(14px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {stage === 'chat_pre_reel' && (
          <div
            style={{
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: 600,
              color: '#cbbfe8',
              padding: '6px 0',
            }}
          >
            Tap the reel above to watch it first 👆
          </div>
        )}

        {showReplyChoices && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#ff9ebb',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '2px',
              }}
            >
              {config.replyPromptLabel}
            </div>

            {/* Option 1: React to the reel (alternate timeline) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.015, x: 2 }}
              whileTap={{ scale: 0.985 }}
              onClick={onSelectReact}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '10px 13px',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1.5px solid rgba(255, 255, 255, 0.16)',
                fontSize: '13px',
                fontWeight: 600,
                color: '#e3dcf7',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
              }}
            >
              {config.alternateTimeline.buttonLabel}
            </motion.button>

            {/* Option 2: Reply to the reel */}
            {config.replyChoices.map((choice) => (
              <motion.button
                key={choice.id}
                type="button"
                whileHover={{ scale: 1.015, x: 2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectReply(choice)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 13px',
                  borderRadius: '16px',
                  background:
                    'linear-gradient(135deg, rgba(255, 92, 138, 0.16) 0%, rgba(124, 92, 255, 0.18) 100%)',
                  border: '1.5px solid rgba(255, 133, 169, 0.42)',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#f9f7ff',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
                }}
              >
                {choice.label}
              </motion.button>
            ))}
          </motion.div>
        )}

        {stage === 'chat_playing_flow' && (
          <div
            style={{
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: 600,
              color: '#bfb5de',
              padding: '6px 0',
            }}
          >
            Story playing...
          </div>
        )}

        {showDoneAction && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenTransition}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 10px 24px rgba(124, 92, 255, 0.35)',
            }}
          >
            <Sparkles size={16} />
            <span>Unlock the phone</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}

function DateDividerPill({ label }: { label: string }) {
  return (
    <div
      style={{
        alignSelf: 'center',
        margin: '4px 0',
        padding: '3px 10px',
        borderRadius: '999px',
        background: 'rgba(15, 12, 26, 0.72)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        fontSize: '10.5px',
        fontWeight: 600,
        color: '#bfb5de',
      }}
    >
      {label}
    </div>
  );
}

function MessageBubble({ message }: { message: ScriptedMessage }) {
  const isHer = message.sender === 'her';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22 }}
      style={{
        alignSelf: isHer ? 'flex-end' : 'flex-start',
        maxWidth: '80%',
        position: 'relative',
      }}
    >
      <div
        style={{
          padding: '10px 13px',
          borderRadius: isHer ? '18px 18px 5px 18px' : '18px 18px 18px 5px',
          background: isHer
            ? 'linear-gradient(135deg, #ff5c8a 0%, #ff856d 100%)'
            : 'rgba(22, 18, 38, 0.86)',
          backdropFilter: isHer ? undefined : 'blur(10px)',
          color: '#ffffff',
          fontSize: '13.5px',
          lineHeight: 1.4,
          fontWeight: 500,
          boxShadow: isHer
            ? '0 6px 16px rgba(255, 92, 138, 0.3)'
            : '0 4px 14px rgba(0, 0, 0, 0.28)',
          border: isHer ? 'none' : '1px solid rgba(255, 255, 255, 0.14)',
        }}
      >
        {message.text}
      </div>

      {message.reaction && (
        <span
          style={{
            position: 'absolute',
            bottom: '-8px',
            right: isHer ? 'auto' : '-6px',
            left: isHer ? '-6px' : 'auto',
            background: '#1c1630',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: '999px',
            padding: '1px 6px',
            fontSize: '11px',
            boxShadow: '0 3px 8px rgba(0,0,0,0.35)',
          }}
        >
          {message.reaction}
        </span>
      )}
    </motion.div>
  );
}
