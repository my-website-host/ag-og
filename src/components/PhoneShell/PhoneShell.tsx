import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Wifi, BatteryCharging, Signal } from 'lucide-react';

interface PhoneShellProps {
  children: ReactNode;
  statusBarTime: string;
  isOnTable?: boolean;
  isDarkStatusBar?: boolean;
  onTapTablePhone?: () => void;
}

function useIsMobileViewport(breakpoint = 520): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);

  return isMobile;
}

export function PhoneShell({
  children,
  statusBarTime,
  isOnTable = false,
  isDarkStatusBar = false,
  onTapTablePhone,
}: PhoneShellProps) {
  const isMobile = useIsMobileViewport(520);
  const isFullScreenMobile = isMobile && !isOnTable;
  const statusColor = isDarkStatusBar ? '#ffffff' : '#1e1633';

  return (
    <div
      style={{
        position: 'relative',
        perspective: '900px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: isFullScreenMobile ? '100vw' : 'auto',
        height: isOnTable
          ? isMobile
            ? '340px'
            : '440px'
          : isFullScreenMobile
            ? '100dvh'
            : 'auto',
      }}
    >
      {/* Glowing aura beneath the vibrating phone during the intro */}
      {isOnTable && (
        <div
          aria-hidden
          className="table-glow-pulse"
          style={{
            position: 'absolute',
            width: isMobile ? '240px' : '300px',
            height: isMobile ? '350px' : '430px',
            borderRadius: '64px',
            background:
              'radial-gradient(circle, rgba(255, 92, 138, 0.42) 0%, rgba(124, 92, 255, 0.25) 48%, transparent 72%)',
            transform: 'rotateX(46deg) rotateZ(-10deg) translateY(14px)',
            filter: 'blur(22px)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Outer motion wrapper owns ONLY the 3D tilted-to-upright pose */}
      <motion.div
        initial={false}
        animate={
          isOnTable
            ? {
                rotateX: 46,
                rotateZ: -10,
                scale: isMobile ? 0.54 : 0.65,
                y: 0,
              }
            : {
                rotateX: 0,
                rotateZ: 0,
                scale: 1,
                y: 0,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 165,
          damping: 20,
          mass: 0.9,
        }}
        style={{
          position: 'relative',
          transformStyle: 'preserve-3d',
          width: isFullScreenMobile ? '100%' : 'auto',
          height: isFullScreenMobile ? '100%' : 'auto',
        }}
      >
        {/* Inner wrapper owns the buzz vibration + ringing arcs */}
        <div
          onClick={isOnTable ? onTapTablePhone : undefined}
          className={isOnTable ? 'buzz-animation' : undefined}
          style={{
            width: isFullScreenMobile ? '100vw' : 'min(368px, 90vw)',
            height: isFullScreenMobile ? '100dvh' : 'min(720px, 84dvh)',
            borderRadius: isFullScreenMobile ? '0px' : '46px',
            padding: isFullScreenMobile ? '0px' : '11px',
            background: isFullScreenMobile
              ? '#0d0a14'
              : 'linear-gradient(145deg, #2d2346 0%, #171127 100%)',
            boxShadow: isFullScreenMobile
              ? 'none'
              : isOnTable
                ? '0 22px 28px -6px rgba(0, 0, 0, 0.65), 0 0 0 2px rgba(255,255,255,0.28) inset'
                : '0 28px 70px -15px rgba(0, 0, 0, 0.65), 0 0 0 2px rgba(255,255,255,0.2) inset',
            cursor: isOnTable ? 'pointer' : 'default',
            position: 'relative',
          }}
        >
          {isOnTable && (
            <>
              <RingWaveArcs side="left" />
              <RingWaveArcs side="right" />
            </>
          )}

          {/* Side hardware buttons (hidden in full-screen mobile mode) */}
          {!isFullScreenMobile && (
            <>
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '-3px',
                  top: '130px',
                  width: '3px',
                  height: '44px',
                  borderRadius: '4px 0 0 4px',
                  background: '#ff85a9',
                }}
              />
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '-3px',
                  top: '188px',
                  width: '3px',
                  height: '44px',
                  borderRadius: '4px 0 0 4px',
                  background: '#ff85a9',
                }}
              />
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  right: '-3px',
                  top: '155px',
                  width: '3px',
                  height: '64px',
                  borderRadius: '0 4px 4px 0',
                  background: '#a68eff',
                }}
              />
            </>
          )}

          {/* Inner screen */}
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: isFullScreenMobile ? '0px' : '36px',
              overflow: 'hidden',
              position: 'relative',
              background: '#0d0a14',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Status bar + Dynamic Island (shown on desktop frame & intro phone graphic) */}
            {!isFullScreenMobile && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '44px',
                  padding: '0 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  zIndex: 30,
                  pointerEvents: 'none',
                  color: statusColor,
                  transition: 'color 0.25s ease',
                }}
              >
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                  }}
                >
                  {statusBarTime}
                </span>

                <div
                  style={{
                    width: '94px',
                    height: '24px',
                    borderRadius: '999px',
                    background: '#130e20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: '8px',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#2a2042',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Signal size={13} strokeWidth={2.4} />
                  <Wifi size={13} strokeWidth={2.4} />
                  <BatteryCharging size={15} strokeWidth={2.4} />
                </div>
              </div>
            )}

            {/* Screen content */}
            <div
              style={{
                flex: 1,
                width: '100%',
                height: '100%',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {children}
            </div>

            {/* Home indicator */}
            {!isFullScreenMobile && (
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  bottom: '7px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '112px',
                  height: '4px',
                  borderRadius: '999px',
                  background: isDarkStatusBar
                    ? 'rgba(255, 255, 255, 0.5)'
                    : 'rgba(30, 22, 51, 0.2)',
                  zIndex: 30,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function RingWaveArcs({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <motion.div
      aria-hidden
      animate={{
        opacity: [0.15, 0.95, 0.95, 0.15],
        scale: [0.92, 1.06, 1.12, 0.92],
      }}
      transition={{
        duration: 2.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        position: 'absolute',
        top: '38%',
        left: isLeft ? '-66px' : 'auto',
        right: isLeft ? 'auto' : '-66px',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      <svg
        width="56"
        height="96"
        viewBox="0 0 56 96"
        fill="none"
        style={{
          transform: isLeft ? undefined : 'scaleX(-1)',
        }}
      >
        <path
          d="M44 26C36 36 36 60 44 70"
          stroke="#ff5c8a"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M30 16C18 33 18 63 30 80"
          stroke="#ff856d"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <path
          d="M16 8C2 30 2 66 16 88"
          stroke="#7c5cff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </svg>
    </motion.div>
  );
}
