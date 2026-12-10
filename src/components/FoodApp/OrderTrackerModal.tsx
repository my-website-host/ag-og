import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, RotateCcw, Sparkles } from 'lucide-react';
import type { OrderOutcomeCopy } from '../../types/food';

interface OrderTrackerModalProps {
  outcome: OrderOutcomeCopy;
  finalTotal: number;
  hasCashbackPromise?: boolean;
  onOrderMore: () => void;
}

export function OrderTrackerModal({
  outcome,
  finalTotal,
  hasCashbackPromise = false,
  onOrderMore,
}: OrderTrackerModalProps) {
  const [completedStep, setCompletedStep] = useState(0);

  useEffect(() => {
    setCompletedStep(0);
    const t1 = window.setTimeout(() => setCompletedStep(1), 650);
    const t2 = window.setTimeout(() => setCompletedStep(2), 1450);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [outcome.id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        background:
          'radial-gradient(circle at 50% 25%, rgba(255, 92, 138, 0.24) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(124, 92, 255, 0.22) 0%, transparent 48%), linear-gradient(170deg, #0d0a16 0%, #19122b 60%, #100c1d 100%)',
        padding: '54px 20px 26px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      <div style={{ textAlign: 'center', marginTop: '8px' }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '22px',
            background: 'rgba(255, 92, 138, 0.16)',
            border: '1.5px solid rgba(255, 133, 169, 0.4)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px',
          }}
        >
          <Sparkles size={32} color="#ffd166" />
        </motion.div>

        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              padding: '4px 11px',
              borderRadius: '999px',
              background:
                finalTotal === 0
                  ? 'rgba(46, 196, 182, 0.2)'
                  : 'rgba(255, 209, 102, 0.16)',
              border:
                finalTotal === 0
                  ? '1px solid rgba(126, 242, 228, 0.45)'
                  : '1px solid rgba(255, 209, 102, 0.35)',
              color: finalTotal === 0 ? '#7ef2e4' : '#ffd166',
              marginBottom: '10px',
            }}
          >
            {outcome.badge}
          </span>
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '25px',
            fontWeight: 600,
            lineHeight: 1.15,
            margin: '0 0 8px',
            color: '#ffffff',
          }}
        >
          {outcome.title}
        </h2>

        <p
          style={{
            margin: '0 auto 12px',
            maxWidth: '280px',
            fontSize: '13px',
            lineHeight: 1.45,
            color: '#d1c8eb',
          }}
        >
          {outcome.subtitle}
        </p>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ff9ebb',
          }}
        >
          <Clock size={13} />
          <span>{outcome.etaLabel}</span>
        </div>
      </div>

      {/* Live Tracker Timeline */}
      <div
        style={{
          padding: '16px',
          borderRadius: '20px',
          background: 'rgba(22, 18, 38, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {outcome.trackerSteps.map((step, idx) => {
          const isDone = idx <= completedStep;
          return (
            <motion.div
              key={step}
              initial={{ opacity: 0.4, x: -6 }}
              animate={{ opacity: isDone ? 1 : 0.45, x: 0 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <CheckCircle2
                size={18}
                color={isDone ? '#7ef2e4' : '#655a85'}
                fill={isDone ? 'rgba(126, 242, 228, 0.16)' : 'none'}
              />
              <span
                style={{
                  fontSize: '12.5px',
                  fontWeight: isDone ? 600 : 400,
                  color: isDone ? '#ffffff' : '#9d92bd',
                }}
              >
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Footer & Reset */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffd166',
            textAlign: 'center',
          }}
        >
          {hasCashbackPromise
            ? 'P.S. 100% cashback unlocks as soon as you send that cute voice note!'
            : outcome.footerNote}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOrderMore}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            fontSize: '14.5px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <RotateCcw size={15} />
          <span>Order Something Else</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
