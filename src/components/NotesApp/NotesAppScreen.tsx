import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpDown, Plus, BookOpen } from 'lucide-react';
import type { NoteEntry, NotesAppConfig } from '../../types/notes';
import { soundFx } from '../../utils/soundEffects';
import { NoteReaderModal } from './NoteReaderModal';
import { NewNoteModal } from './NewNoteModal';

interface NotesAppScreenProps {
  config: NotesAppConfig;
  onBackHome: () => void;
}

type SortOrder = 'newest' | 'oldest';

export function NotesAppScreen({ config, onBackHome }: NotesAppScreenProps) {
  const [userNotes, setUserNotes] = useState<NoteEntry[]>([]);
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isWritingNew, setIsWritingNew] = useState(false);

  const sortedNotes = useMemo(() => {
    const combined = [...config.notes, ...userNotes];
    combined.sort((a, b) => {
      const cmp = a.isoDate.localeCompare(b.isoDate);
      return sortOrder === 'newest' ? -cmp : cmp;
    });
    return combined;
  }, [config.notes, userNotes, sortOrder]);

  const selectedIndex = useMemo(
    () => sortedNotes.findIndex((n) => n.id === selectedNoteId),
    [sortedNotes, selectedNoteId],
  );
  const selectedNote = selectedIndex >= 0 ? sortedNotes[selectedIndex] : null;

  const handleAddSessionNote = (title: string, body: string) => {
    soundFx.playMessageSent();
    const now = new Date();
    const newNote: NoteEntry = {
      id: `session-${now.getTime()}`,
      title,
      isoDate: now.toISOString(),
      displayDate: 'Just now',
      tag: 'Your Note',
      body,
      isUserCreated: true,
    };
    setUserNotes((prev) => [newNote, ...prev]);
    setIsWritingNew(false);
    setSelectedNoteId(newNote.id);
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
          'linear-gradient(180deg, #161028 0%, #100c1d 45%, #0d0a14 100%)',
        color: '#f6f3ff',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          padding: '48px 14px 12px',
          background: 'rgba(18, 14, 32, 0.92)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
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
                {config.subtitle}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsWritingNew(true)}
            style={{
              padding: '6px 11px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #ffc75f 0%, #ff9671 100%)',
              color: '#251710',
              fontSize: '11.5px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>Write</span>
          </button>
        </div>

        {/* Sort Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: '#bdb3db',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <BookOpen size={12} color="#ffd166" />
            <span>{sortedNotes.length} notes</span>
          </span>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
            }
            style={{
              padding: '5px 10px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#ffd166',
              fontSize: '11px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <ArrowUpDown size={11} />
            <span>{sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Paper Note Cards */}
      <div
        className="phone-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '14px 14px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
        }}
      >
        {sortedNotes.map((note, idx) => (
          <motion.button
            key={note.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              soundFx.playNotificationPop();
              setSelectedNoteId(note.id);
            }}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '13px 15px 13px 22px',
              borderRadius: '16px',
              backgroundColor: '#fbf4e4',
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 23px, rgba(164, 138, 108, 0.16) 24px)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
              border: '1px solid rgba(214, 194, 160, 0.65)',
              color: '#2b211c',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Tiny red notebook margin line */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '13px',
                width: '1.5px',
                background: 'rgba(217, 95, 86, 0.35)',
              }}
            />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                marginBottom: '4px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#9c4a3b',
                }}
              >
                {note.displayDate}
              </span>

              {note.tag && (
                <span
                  style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: '999px',
                    background: 'rgba(156, 74, 59, 0.12)',
                    color: '#8f3f31',
                  }}
                >
                  {note.tag}
                </span>
              )}
            </div>

            <div
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: '21px',
                fontWeight: 700,
                color: '#1f1612',
                lineHeight: 1.15,
              }}
            >
              {note.title}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Paper Reader Modal */}
      <AnimatePresence>
        {selectedNote && (
          <NoteReaderModal
            note={selectedNote}
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < sortedNotes.length - 1}
            onPrev={() => setSelectedNoteId(sortedNotes[selectedIndex - 1].id)}
            onNext={() => setSelectedNoteId(sortedNotes[selectedIndex + 1].id)}
            onClose={() => setSelectedNoteId(null)}
          />
        )}
      </AnimatePresence>

      {/* Ephemeral New Note Composer */}
      <AnimatePresence>
        {isWritingNew && (
          <NewNoteModal
            onSave={handleAddSessionNote}
            onClose={() => setIsWritingNew(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

