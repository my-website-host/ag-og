import { motion, type PanInfo } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Link2 } from 'lucide-react';
import type { GalleryItem } from '../../types/gallery';

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  items,
  currentIndex,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const item = items[currentIndex];
  if (!item) return null;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < items.length - 1;

  const linkedSiblings = item.linkedGroupId
    ? items
      .map((candidate, idx) => ({ candidate, idx }))
      .filter(({ candidate }) => candidate.linkedGroupId === item.linkedGroupId)
    : [];

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50 && hasNext) {
      onChangeIndex(currentIndex + 1);
    } else if (info.offset.x > 50 && hasPrev) {
      onChangeIndex(currentIndex - 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 40,
        background: 'rgba(8, 6, 14, 0.96)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 12px 22px',
        color: '#ffffff',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 4px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#bdb3db' }}>
            {currentIndex + 1} / {items.length}
          </span>

          {item.linkedLabel && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '10.5px',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '999px',
                background: 'rgba(255, 92, 138, 0.2)',
                border: '1px solid rgba(255, 133, 169, 0.45)',
                color: '#ff9ebb',
              }}
            >
              <Link2 size={11} />
              <span>Linked • {item.linkedLabel}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          <X size={17} />
        </button>
      </div>

      {/* Swipeable Media Stage */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '10px 0',
          overflow: 'hidden',
        }}
      >
        {hasPrev && (
          <button
            type="button"
            onClick={() => onChangeIndex(currentIndex - 1)}
            aria-label="Previous item"
            style={{
              position: 'absolute',
              left: '4px',
              zIndex: 5,
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(13, 10, 20, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <ChevronLeft size={18} />
          </button>
        )}

        <motion.div
          key={item.id}
          drag={item.type === 'image' ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: item.type === 'image' ? 'grab' : 'default',
          }}
        >
          {item.type === 'image' ? (
            <img
              src={item.src}
              alt={item.caption ?? 'Gallery item'}
              draggable={false}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '14px',
                userSelect: 'none',
              }}
            />
          ) : item.type === 'youtube' ? (
            <iframe
              key={item.src}
              src={item.src}
              title={item.caption ?? 'YouTube video'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                border: 'none',
                borderRadius: '14px',
                background: '#000',
                width: item.aspectRatio === '9/16' ? 'auto' : '100%',
                height: item.aspectRatio === '9/16' ? '100%' : 'auto',
                maxWidth: '100%',
                maxHeight: '100%',
                aspectRatio: item.aspectRatio === '9/16' ? '9 / 16' : '16 / 9',
              }}
            />
          ) : (
            <video
              key={item.src}
              src={item.src}
              controls
              autoPlay
              playsInline
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '14px',
                background: '#000',
              }}
            />
          )}
        </motion.div>

        {hasNext && (
          <button
            type="button"
            onClick={() => onChangeIndex(currentIndex + 1)}
            aria-label="Next item"
            style={{
              position: 'absolute',
              right: '4px',
              zIndex: 5,
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(13, 10, 20, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {/* Bottom Caption + Linked Pair Quick-Switch Strip */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          textAlign: 'center',
        }}
      >
        {item.caption && (
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15.5px',
              fontWeight: 600,
              color: '#ffffff',
            }}
          >
            {item.caption}
          </div>
        )}

        {linkedSiblings.length > 1 && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 10px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 133, 169, 0.3)',
            }}
          >
            <Link2 size={12} color="#ff9ebb" />
            {linkedSiblings.map(({ candidate, idx }) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={candidate.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '10px',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: active
                      ? 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)'
                      : 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                  }}
                >
                  {candidate.linkedLabel ?? `Part ${idx + 1}`}
                </button>
              );
            })}
          </div>
        )}

        <div style={{ fontSize: '11px', color: '#8d82ad' }}>
          Swipe left or right to browse
        </div>
      </div>
    </motion.div>
  );
}

