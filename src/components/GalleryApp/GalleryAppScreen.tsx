import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Link2, Images } from 'lucide-react';
import type {
  GalleryAppConfig,
  GalleryFolderId,
  GalleryItem,
} from '../../types/gallery';
import { soundFx } from '../../utils/soundEffects';
import { GalleryLightbox } from './GalleryLightbox';

interface GalleryAppScreenProps {
  config: GalleryAppConfig;
  onBackHome: () => void;
}

type FolderFilter = 'all' | GalleryFolderId;

export function GalleryAppScreen({
  config,
  onBackHome,
}: GalleryAppScreenProps) {
  const [activeFolder, setActiveFolder] = useState<FolderFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFolder === 'all') return config.items;
    return config.items.filter((item) => item.folder === activeFolder);
  }, [config.items, activeFolder]);

  // Group linked items together in the grid so linked screenshots stay visually connected
  const renderBlocks = useMemo(() => {
    const blocks: Array<
      | { kind: 'single'; item: GalleryItem; index: number }
      | { kind: 'linked'; groupId: string; entries: { item: GalleryItem; index: number }[] }
    > = [];
    const seenGroups = new Set<string>();

    visibleItems.forEach((item, index) => {
      if (item.linkedGroupId) {
        if (seenGroups.has(item.linkedGroupId)) return;
        seenGroups.add(item.linkedGroupId);
        const entries = visibleItems
          .map((candidate, idx) => ({ item: candidate, index: idx }))
          .filter(({ item: c }) => c.linkedGroupId === item.linkedGroupId);
        blocks.push({ kind: 'linked', groupId: item.linkedGroupId, entries });
      } else {
        blocks.push({ kind: 'single', item, index });
      }
    });

    return blocks;
  }, [visibleItems]);

  const folderCounts = useMemo(() => {
    const counts: Record<FolderFilter, number> = {
      all: config.items.length,
      photos: 0,
      screenshots: 0,
      videos: 0,
      youtube: 0,
    };
    for (const item of config.items) {
      counts[item.folder] += 1;
    }
    return counts;
  }, [config.items]);

  const openItemAt = (idx: number) => {
    soundFx.playNotificationPop();
    setLightboxIndex(idx);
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
      {/* Header */}
      <div
        style={{
          padding: '48px 14px 12px',
          background: 'rgba(18, 14, 32, 0.92)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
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

          <div style={{ flex: 1 }}>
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

          <Images size={18} color="#ff85a9" />
        </div>

        {/* Folder Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '7px',
            overflowX: 'auto',
            paddingBottom: '2px',
          }}
        >
          {(
            [
              { id: 'all', label: `All (${folderCounts.all})` },
              ...config.folders.map((f) => ({
                id: f.id,
                label: `${f.name} (${folderCounts[f.id]})`,
              })),
            ] as { id: FolderFilter; label: string }[]
          ).map((tab) => {
            const active = activeFolder === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFolder(tab.id);
                  setLightboxIndex(null);
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: active
                    ? 'linear-gradient(135deg, #ff7eb3 0%, #ff758c 100%)'
                    : 'rgba(22, 18, 38, 0.85)',
                  border: active
                    ? 'none'
                    : '1px solid rgba(255, 255, 255, 0.14)',
                  color: active ? '#ffffff' : '#bdb3db',
                  flexShrink: 0,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Media Grid */}
      <div
        className="phone-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '14px 14px 28px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '11px',
          }}
        >
          {renderBlocks.map((block) => {
            if (block.kind === 'linked') {
              return (
                <div
                  key={block.groupId}
                  style={{
                    gridColumn: '1 / -1',
                    padding: '11px',
                    borderRadius: '20px',
                    background: 'rgba(24, 19, 42, 0.92)',
                    border: '1.5px solid rgba(255, 133, 169, 0.42)',
                    boxShadow: '0 10px 24px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: '#ff9ebb',
                      marginBottom: '8px',
                    }}
                  >
                    <Link2 size={12} />
                    <span>Linked Screenshots ({block.entries.length} parts)</span>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '9px',
                    }}
                  >
                    {block.entries.map(({ item, index }) => (
                      <MediaTile
                        key={item.id}
                        item={item}
                        onClick={() => openItemAt(index)}
                      />
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <MediaTile
                key={block.item.id}
                item={block.item}
                onClick={() => openItemAt(block.index)}
              />
            );
          })}
        </div>
      </div>

      {/* Swipeable Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <GalleryLightbox
            items={visibleItems}
            currentIndex={lightboxIndex}
            onChangeIndex={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MediaTile({
  item,
  onClick,
}: {
  item: GalleryItem;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        width: '100%',
        textAlign: 'left',
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'rgba(22, 18, 38, 0.88)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 18px rgba(0, 0, 0, 0.25)',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1 / 1',
          background: '#0d0a14',
          overflow: 'hidden',
        }}
      >
        {item.type === 'image' ? (
          <img
            src={item.src}
            alt={item.caption ?? 'Gallery photo'}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : item.type === 'youtube' && item.youtubeId ? (
          <>
            <img
              src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
              alt={item.caption ?? 'YouTube video'}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(13, 10, 20, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '30px',
                  borderRadius: '9px',
                  background: '#ff0033',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 14px rgba(0, 0, 0, 0.45)',
                }}
              >
                <Play size={15} color="#fff" fill="#fff" style={{ marginLeft: '1px' }} />
              </div>
            </div>
          </>
        ) : (
          <>
            <video
              src={item.src}
              preload="metadata"
              muted
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(13, 10, 20, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(18, 14, 32, 0.82)',
                  border: '1.5px solid rgba(255, 255, 255, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={18} color="#fff" fill="#fff" style={{ marginLeft: '2px' }} />
              </div>
            </div>
          </>
        )}

        {item.linkedLabel && (
          <span
            style={{
              position: 'absolute',
              top: '7px',
              left: '7px',
              fontSize: '9.5px',
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: '999px',
              background: 'rgba(13, 10, 20, 0.78)',
              color: '#ff9ebb',
            }}
          >
            {item.linkedLabel}
          </span>
        )}
      </div>

      {item.caption && (
        <div
          style={{
            padding: '8px 10px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#f6f3ff',
            lineHeight: 1.3,
          }}
        >
          {item.caption}
        </div>
      )}
    </motion.button>
  );
}

