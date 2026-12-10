import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Plus, Minus } from 'lucide-react';
import type { FoodItem } from '../../types/food';

interface FoodItemCardProps {
  item: FoodItem;
  quantity: number;
  onAdd: (item: FoodItem) => void;
  onRemove: (item: FoodItem) => void;
}

export function FoodItemCard({
  item,
  quantity,
  onAdd,
  onRemove,
}: FoodItemCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        gap: '12px',
        padding: '13px',
        borderRadius: '20px',
        background: 'rgba(22, 18, 38, 0.88)',
        border:
          quantity > 0
            ? '1.5px solid rgba(255, 92, 138, 0.55)'
            : '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
      }}
    >
      {/* Left details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Veg indicator + badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            marginBottom: '5px',
          }}
        >
          <span
            aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
            style={{
              width: '13px',
              height: '13px',
              borderRadius: '3px',
              border: `1.5px solid ${item.isVeg ? '#2ec4b6' : '#ff5c8a'}`,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: item.isVeg ? '#2ec4b6' : '#ff5c8a',
              }}
            />
          </span>

          {item.badge && (
            <span
              style={{
                fontSize: '9.5px',
                fontWeight: 700,
                letterSpacing: '0.04em',
                padding: '2px 7px',
                borderRadius: '999px',
                background:
                  item.id === 'dosa' || item.id === 'candy'
                    ? 'rgba(255, 92, 138, 0.2)'
                    : 'rgba(124, 92, 255, 0.22)',
                border:
                  item.id === 'dosa' || item.id === 'candy'
                    ? '1px solid rgba(255, 133, 169, 0.4)'
                    : '1px solid rgba(166, 142, 255, 0.35)',
                color:
                  item.id === 'dosa' || item.id === 'candy'
                    ? '#ff9ebb'
                    : '#dcd3ff',
              }}
            >
              {item.badge}
            </span>
          )}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '15.5px',
            fontWeight: 600,
            margin: '0 0 2px',
            color: '#ffffff',
            lineHeight: 1.2,
          }}
        >
          {item.name}
        </h3>

        <div
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#ffd166',
            marginBottom: '4px',
          }}
        >
          ₹{item.price}
        </div>

        {/* Rating + time + location */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            fontSize: '11px',
            color: '#bdb3db',
            marginBottom: '5px',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              color: '#7ef2e4',
              fontWeight: 700,
            }}
          >
            <Star size={11} fill="#7ef2e4" />
            <span>{item.rating}</span>
          </span>

          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <Clock size={10} color="#9d92bd" />
            <span>{item.prepTime}</span>
          </span>

          {item.locationTag && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                color: '#ff9ebb',
              }}
            >
              <MapPin size={10} />
              <span>{item.locationTag}</span>
            </span>
          )}
        </div>

        <p
          style={{
            margin: 0,
            fontSize: '11.5px',
            lineHeight: 1.35,
            color: '#a89ec9',
          }}
        >
          {item.subtitle}
        </p>
      </div>

      {/* Right food photo + overlapping ADD / stepper */}
      <div
        style={{
          width: '104px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '104px',
            height: '94px',
            borderRadius: '15px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            background: '#110d1b',
          }}
        >
          <img
            src={item.imageSrc}
            alt={item.name}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div style={{ marginTop: '-16px', zIndex: 2 }}>
          {quantity <= 0 ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => onAdd(item)}
              style={{
                minWidth: '84px',
                padding: '6px 14px',
                borderRadius: '11px',
                background: '#201936',
                border: '1.5px solid rgba(255, 133, 169, 0.65)',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.05em',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                boxShadow: '0 6px 14px rgba(0, 0, 0, 0.45)',
              }}
            >
              <span>ADD</span>
              <Plus size={13} color="#ff85a9" />
            </motion.button>
          ) : (
            <div
              style={{
                minWidth: '84px',
                padding: '4px 6px',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #ff5c8a 0%, #ff856d 100%)',
                color: '#ffffff',
                fontSize: '12.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '6px',
                boxShadow: '0 6px 14px rgba(255, 92, 138, 0.4)',
              }}
            >
              <button
                type="button"
                aria-label={`Remove one ${item.name}`}
                onClick={() => onRemove(item)}
                style={{ padding: '2px 4px', display: 'flex' }}
              >
                <Minus size={13} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label={`Add one ${item.name}`}
                onClick={() => onAdd(item)}
                style={{ padding: '2px 4px', display: 'flex' }}
              >
                <Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
