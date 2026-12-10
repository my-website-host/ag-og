import { motion } from 'framer-motion';
import { Bell, Lock, Sparkles } from 'lucide-react';
import type { StoryConfig } from '../../types/app';

interface LockScreenViewProps {
  config: StoryConfig;
  isOnTable: boolean;
  onOpenNotification: () => void;
}

export function LockScreenView({
  config,
  isOnTable,
  onOpenNotification,
}: LockScreenViewProps) {
  const { lockScreen, chatHeader } = config;

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        padding: '62px 20px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background:
          'radial-gradient(circle at 22% 18%, rgba(255, 92, 138, 0.32) 0%, transparent 45%), radial-gradient(circle at 82% 28%, rgba(124, 92, 255, 0.35) 0%, transparent 50%), linear-gradient(165deg, #0d0a16 0%, #1c1233 52%, #29163c 100%)',
        color: '#ffffff',
        position: 'relative',
      }}
    >
      {/* Top clock */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.16)',
            backdropFilter: 'blur(8px)',
            fontSize: '11px',
            fontWeight: 600,
            marginBottom: '12px',
          }}
        >
          <Lock size={11} />
          <span>{lockScreen.date}</span>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '64px',
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            textShadow: '0 8px 24px rgba(18, 8, 38, 0.28)',
          }}
        >
          {lockScreen.time}
        </div>
      </motion.div>

      {/* Center notification card */}
      <div style={{ width: '100%', marginTop: '-24px' }}>
        <motion.button
          type="button"
          onClick={isOnTable ? undefined : onOpenNotification}
          whileHover={isOnTable ? undefined : { scale: 1.02, y: -2 }}
          whileTap={isOnTable ? undefined : { scale: 0.98 }}
          initial={{ opacity: 0, y: 18, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, type: 'spring', stiffness: 220, damping: 20 }}
          style={{
            width: '100%',
            textAlign: 'left',
            padding: '15px 16px',
            borderRadius: '24px',
            background: 'rgba(20, 16, 36, 0.84)',
            backdropFilter: 'blur(18px)',
            boxShadow:
              '0 18px 40px rgba(0, 0, 0, 0.45), 0 0 0 1.5px rgba(255, 255, 255, 0.16) inset',
            color: '#f6f3ff',
            display: 'flex',
            alignItems: 'center',
            gap: '13px',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '16px',
              background: chatHeader.avatarGradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: 700,
              flexShrink: 0,
              position: 'relative',
              boxShadow: '0 6px 14px rgba(255, 107, 139, 0.35)',
            }}
          >
            {chatHeader.avatarInitials}
            <span
              style={{
                position: 'absolute',
                right: '-4px',
                bottom: '-4px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#ff5c8a',
                border: '2px solid #181329',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Bell size={9} color="#fff" />
            </span>
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2px',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#ff85a9',
                }}
              >
                {lockScreen.appLabel}
              </span>
              <span style={{ fontSize: '11px', color: '#a89ec9', fontWeight: 600 }}>
                {lockScreen.notificationTime}
              </span>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 600,
                color: '#ffffff',
                lineHeight: 1.25,
              }}
            >
              {lockScreen.notificationTitle}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: '#cdc4e8',
                marginTop: '3px',
                lineHeight: 1.3,
              }}
            >
              {lockScreen.notificationBody}
            </div>
          </div>
        </motion.button>
      </div>

      {/* Bottom hint */}
      <motion.div
        animate={{ opacity: [0.65, 1, 0.65], y: [0, -3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          fontSize: '12px',
          fontWeight: 600,
          color: 'rgba(255,255,255,0.92)',
          paddingBottom: '8px',
        }}
      >
        <Sparkles size={14} />
        <span>{isOnTable ? config.intro.tapPrompt : lockScreen.tapHint}</span>
      </motion.div>
    </div>
  );
}

