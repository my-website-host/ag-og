import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import type { NoteEntry } from '../../types/notes';

interface NoteReaderModalProps {
  note: NoteEntry;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function NoteReaderModal({
  note,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onClose,
}: NoteReaderModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 35,
        background: 'rgba(9, 7, 16, 0.8)',
        backdropFilter: 'blur(6px)',
        padding: '48px 14px 22px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Ruled Paper Sheet */}
      <motion.div
        key={note.id}
        initial={{ y: 24, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          flex: 1,
          borderRadius: '22px',
          backgroundColor: '#fbf4e4',
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(164, 138, 108, 0.2) 28px)',
          backgroundPosition: '0 76px',
          boxShadow:
            '0 22px 48px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(214, 194, 160, 0.7) inset',
          color: '#2b211c',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Subtle notebook left margin line */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '28px',
            width: '1.5px',
            background: 'rgba(217, 95, 86, 0.3)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Paper Header */}
        <div
          style={{
            padding: '14px 16px 10px 38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(164, 138, 108, 0.26)',
            background: 'rgba(251, 244, 228, 0.92)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: '18px',
                fontWeight: 700,
                color: '#9c4a3b',
              }}
            >
              {note.displayDate}
            </span>

            {note.tag && (
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'rgba(156, 74, 59, 0.12)',
                  color: '#8f3f31',
                }}
              >
                {note.tag}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: 'rgba(43, 33, 28, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2b211c',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Note Content */}
        <div
          className="phone-scroll"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 18px 20px 40px',
          }}
        >
          <h2
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '27px',
              fontWeight: 700,
              lineHeight: 1.15,
              margin: '0 0 14px',
              color: '#1f1612',
            }}
          >
            {note.title}
          </h2>

          <p
            style={{
              fontFamily: "'Lora', Georgia, serif",
              fontSize: '14.5px',
              lineHeight: '28px',
              margin: 0,
              color: '#342721',
              whiteSpace: 'pre-wrap',
            }}
          >
            {note.body}
          </p>
        </div>

        {/* Bottom Paper Footer: Read-only badge + Page Flip */}
        <div
          style={{
            padding: '10px 14px 12px 38px',
            borderTop: '1px solid rgba(164, 138, 108, 0.25)',
            background: 'rgba(246, 236, 214, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '11px',
              fontWeight: 600,
              color: '#7a6555',
            }}
          >
            <Lock size={11} />
            <span>
              {note.isUserCreated ? 'Session note (temporary)' : 'Read-only note'}
            </span>
          </span>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onPrev}
              aria-label="Previous note"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: hasPrev
                  ? 'rgba(43, 33, 28, 0.1)'
                  : 'rgba(43, 33, 28, 0.04)',
                color: hasPrev ? '#2b211c' : '#b8a898',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: hasPrev ? 'pointer' : 'default',
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={onNext}
              aria-label="Next note"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: hasNext
                  ? 'rgba(43, 33, 28, 0.1)'
                  : 'rgba(43, 33, 28, 0.04)',
                color: hasNext ? '#2b211c' : '#b8a898',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: hasNext ? 'pointer' : 'default',
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

