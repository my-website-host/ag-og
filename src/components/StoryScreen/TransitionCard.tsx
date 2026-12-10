import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { StoryConfig } from '../../types/app';

interface TransitionCardProps {
  config: StoryConfig;
  onEnterPhone: () => void;
}

export function TransitionCard({ config, onEnterPhone }: TransitionCardProps) {
  const { endingCard } = config;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 28,
        padding: '28px 22px',
        background:
          'radial-gradient(circle at 20% 20%, rgba(255, 209, 102, 0.6) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(46, 196, 182, 0.45) 0%, transparent 48%), linear-gradient(160deg, #ff5c8a 0%, #7c5cff 100%)',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ scale: 0.7, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '24px',
          background: 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px',
          boxShadow: '0 14px 30px rgba(20, 8, 45, 0.2)',
        }}
      >
        <Sparkles size={34} color="#ffd166" />
      </motion.div>

      <span
        style={{
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.14em',
          opacity: 0.88,
          marginBottom: '10px',
        }}
      >
        {endingCard.eyebrow}
      </span>

      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '28px',
          lineHeight: 1.15,
          margin: '0 0 12px',
        }}
      >
        {endingCard.title}
      </h2>

      <p
        style={{
          fontSize: '14px',
          lineHeight: 1.55,
          opacity: 0.94,
          margin: '0 0 28px',
          maxWidth: '270px',
        }}
      >
        {endingCard.subtitle}
      </p>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onEnterPhone}
        style={{
          padding: '14px 22px',
          borderRadius: '999px',
          background: '#ffffff',
          color: '#251742',
          fontFamily: 'var(--font-display)',
          fontSize: '15px',
          fontWeight: 600,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 14px 30px rgba(18, 8, 38, 0.25)',
        }}
      >
        <span>{endingCard.ctaLabel}</span>
        <ArrowRight size={17} />
      </motion.button>
    </motion.div>
  );
}

