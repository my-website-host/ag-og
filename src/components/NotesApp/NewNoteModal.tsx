import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { X, Feather } from 'lucide-react';

interface NewNoteModalProps {
  onSave: (title: string, body: string) => void;
  onClose: () => void;
}

export function NewNoteModal({ onSave, onClose }: NewNoteModalProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim() || 'Untitled Note';
    const cleanBody = body.trim();
    if (!cleanBody) return;
    onSave(cleanTitle, cleanBody);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 36,
        background: 'rgba(9, 7, 16, 0.8)',
        backdropFilter: 'blur(6px)',
        padding: '48px 14px 22px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <motion.form
        onSubmit={handleSubmit}
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          flex: 1,
          borderRadius: '22px',
          backgroundColor: '#fbf4e4',
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(164, 138, 108, 0.2) 28px)',
          backgroundPosition: '0 76px',
          boxShadow: '0 22px 48px rgba(0, 0, 0, 0.55)',
          color: '#2b211c',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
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

        <div
          style={{
            padding: '14px 16px 10px 38px',
            borderBottom: '1px solid rgba(164, 138, 108, 0.26)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '20px',
              fontWeight: 700,
              color: '#9c4a3b',
            }}
          >
            Write a quick note
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cancel note"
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

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '14px 18px 14px 40px',
            gap: '10px',
          }}
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Catchy title..."
            style={{
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: "'Caveat', cursive",
              fontSize: '25px',
              fontWeight: 700,
              color: '#1f1612',
              padding: 0,
            }}
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Jot something down (temporary for this session only)..."
            required
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              resize: 'none',
              background: 'transparent',
              fontFamily: "'Lora', Georgia, serif",
              fontSize: '14.5px',
              lineHeight: '28px',
              color: '#342721',
              padding: 0,
            }}
          />
        </div>

        <div
          style={{
            padding: '12px 16px 14px 38px',
            borderTop: '1px solid rgba(164, 138, 108, 0.25)',
            background: 'rgba(246, 236, 214, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <span style={{ fontSize: '11px', color: '#7a6555' }}>
            Not saved on reload
          </span>

          <button
            type="submit"
            disabled={!body.trim()}
            style={{
              padding: '9px 16px',
              borderRadius: '12px',
              background: body.trim()
                ? '#9c4a3b'
                : 'rgba(156, 74, 59, 0.35)',
              color: '#fffaf0',
              fontFamily: "'Lora', Georgia, serif",
              fontSize: '13px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Feather size={14} />
            <span>Add Note</span>
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}

