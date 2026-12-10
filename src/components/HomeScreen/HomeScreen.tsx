import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { THEME_CONFIG } from '../../config/themeConfig';
import type { AppId, AppShortcut, PhoneConfig } from '../../types/app';

interface HomeScreenProps {
  config: PhoneConfig;
  onReplayStory: () => void;
  onOpenApp: (appId: AppId) => void;
}

export function HomeScreen({
  config,
  onReplayStory,
  onOpenApp,
}: HomeScreenProps) {
  const [selectedUpcomingApp, setSelectedUpcomingApp] =
    useState<AppShortcut | null>(null);

  const handleAppClick = (app: AppShortcut) => {
    if (app.id === 'story') {
      onReplayStory();
      return;
    }
    if (app.status === 'ready') {
      onOpenApp(app.id);
      return;
    }
    setSelectedUpcomingApp(app);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        padding: '54px 18px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0d0a14',
        position: 'relative',
      }}
    >
      {/* Home screen wallpaper background */}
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

      {/* Subtle dark readability scrim */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10, 8, 18, 0.52) 0%, rgba(10, 8, 18, 0.34) 48%, rgba(10, 8, 18, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Greeting Widget */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          style={{
            padding: '15px 18px',
            borderRadius: '24px',
            background: 'rgba(16, 13, 28, 0.72)',
            backdropFilter: 'blur(14px)',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.32)',
            border: '1.5px solid rgba(255, 255, 255, 0.14)',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#ff9ebb',
              marginBottom: '4px',
            }}
          >
            <Sparkles size={11} />
            <span>{config.deviceOwnerLabel}</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '21px',
              margin: '0 0 4px',
              color: '#ffffff',
            }}
          >
            {config.homeGreetingTitle}
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '12.5px',
              lineHeight: 1.4,
              color: '#d1c8eb',
            }}
          >
            {config.homeGreetingSubtitle}
          </p>
        </motion.div>

        {/* App Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '12px',
          }}
        >
          {config.apps.map((app, idx) => (
            <motion.button
              key={app.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.05 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAppClick(app)}
              style={{
                textAlign: 'left',
                padding: '13px',
                borderRadius: '22px',
                background: 'rgba(16, 13, 28, 0.74)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(255, 255, 255, 0.14)',
                boxShadow: '0 10px 22px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    background: app.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '21px',
                    boxShadow: '0 6px 14px rgba(0, 0, 0, 0.28)',
                  }}
                >
                  {app.emoji}
                </div>

                {app.badge && (
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '3px 7px',
                      borderRadius: '999px',
                      background: 'rgba(124, 92, 255, 0.26)',
                      border: '1px solid rgba(166, 142, 255, 0.35)',
                      color: '#dcd3ff',
                    }}
                  >
                    {app.badge}
                  </span>
                )}
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '14.5px',
                    fontWeight: 600,
                    color: '#ffffff',
                  }}
                >
                  {app.name}
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: '#bdb3db',
                    lineHeight: 1.3,
                    marginTop: '2px',
                  }}
                >
                  {app.subtitle}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Upcoming Screen Preview Sheet */}
      <AnimatePresence>
        {selectedUpcomingApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedUpcomingApp(null)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(8, 6, 16, 0.65)',
              backdropFilter: 'blur(6px)',
              zIndex: 25,
              display: 'flex',
              alignItems: 'flex-end',
              padding: '16px',
            }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                borderRadius: '26px',
                background: '#181329',
                border: '1.5px solid rgba(255, 255, 255, 0.14)',
                padding: '20px',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.5)',
                color: '#f6f3ff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '13px',
                      background: selectedUpcomingApp.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                    }}
                  >
                    {selectedUpcomingApp.emoji}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '17px',
                        fontWeight: 600,
                        color: '#ffffff',
                      }}
                    >
                      {selectedUpcomingApp.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#a89ec9' }}>
                      Next module to build
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedUpcomingApp(null)}
                  aria-label="Close"
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#e3dcf7',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <p
                style={{
                  margin: '0 0 14px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#cdc4e8',
                }}
              >
                {selectedUpcomingApp.subtitle}. This app slot is wired and ready
                for its dedicated screen next!
              </p>

              <button
                type="button"
                onClick={() => setSelectedUpcomingApp(null)}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                Got it ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
