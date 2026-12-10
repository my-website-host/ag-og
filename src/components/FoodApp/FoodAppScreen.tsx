import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import type { FoodAppConfig, FoodCategory, FoodItem } from '../../types/food';
import { soundFx } from '../../utils/soundEffects';
import { summarizeCart, type CartState } from './foodUtils';
import { FoodItemCard } from './FoodItemCard';
import { CartSheetModal } from './CartSheetModal';
import { OrderTrackerModal } from './OrderTrackerModal';

interface FoodAppScreenProps {
  config: FoodAppConfig;
  onBackHome: () => void;
}

const CATEGORIES: { id: FoodCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'comfort', label: 'Comfort' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'meals', label: 'Meals' },
];

export function FoodAppScreen({ config, onBackHome }: FoodAppScreenProps) {
  const [cart, setCart] = useState<CartState>({});
  const [appliedCouponIds, setAppliedCouponIds] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<FoodCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddressTooltip, setShowAddressTooltip] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const summary = useMemo(
    () => summarizeCart(cart, config, appliedCouponIds),
    [cart, config, appliedCouponIds],
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return config.items.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        (item.badge?.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesQuery;
    });
  }, [config.items, activeCategory, searchQuery]);

  const triggerToast = (msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastText(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 3000);
  };

  const handleAddItem = (item: FoodItem) => {
    soundFx.playMessageSent();
    const nextCart: CartState = {
      ...cart,
      [item.id]: (cart[item.id] ?? 0) + 1,
    };
    setCart(nextCart);

    const nextSummary = summarizeCart(nextCart, config, appliedCouponIds);
    if (!summary.trioUnlocked && nextSummary.trioUnlocked) {
      soundFx.playUnlockSparkle();
      triggerToast(config.freeTrioCombo.successHeadline);
    } else {
      triggerToast(item.addQuirk);
    }
  };

  const handleRemoveItem = (item: FoodItem) => {
    const current = cart[item.id] ?? 0;
    if (current <= 0) return;
    const nextCart: CartState = {
      ...cart,
      [item.id]: current - 1,
    };
    setCart(nextCart);
  };

  const handleToggleCoupon = (couponId: string) => {
    soundFx.playNotificationPop();
    setAppliedCouponIds((prev) =>
      prev.includes(couponId)
        ? prev.filter((id) => id !== couponId)
        : [...prev, couponId],
    );
  };

  const handlePlaceOrder = () => {
    soundFx.playUnlockSparkle();
    setIsCartOpen(false);
    setIsOrderPlaced(true);
  };

  const handleOrderMore = () => {
    setCart({});
    setAppliedCouponIds([]);
    setIsOrderPlaced(false);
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
      {/* Top Delivery Header */}
      <div
        style={{
          padding: '48px 14px 12px',
          background: 'rgba(18, 14, 32, 0.92)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          position: 'relative',
          zIndex: 5,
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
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

            <button
              type="button"
              onClick={() => setShowAddressTooltip((v) => !v)}
              style={{ textAlign: 'left', minWidth: 0 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14.5px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                <MapPin size={14} color="#ff5c8a" />
                <span>{config.deliveryLabel}</span>
              </div>
              <div
                style={{
                  fontSize: '10.5px',
                  color: '#a89ec9',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {showAddressTooltip
                  ? config.deliveryTooltip
                  : config.deliverySubLabel}
              </div>
            </button>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '14px',
              color: '#ff9ebb',
              letterSpacing: '0.02em',
            }}
          >
            {config.appName}
          </span>
        </div>

        {/* Search bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            borderRadius: '12px',
            background: '#0d0a14',
            border: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <Search size={14} color="#ff85a9" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={config.searchPlaceholder}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: '#ffffff',
              fontSize: '12.5px',
              fontFamily: 'inherit',
            }}
          />
        </div>
      </div>

      {/* Scrollable menu */}
      <div
        className="phone-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 14px 90px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {/* Mystery Combination Hint Banner (no coupon spoiler!) */}
        <div
          style={{
            padding: '12px 13px',
            borderRadius: '16px',
            background: summary.trioUnlocked
              ? 'linear-gradient(135deg, rgba(46, 196, 182, 0.22) 0%, rgba(22, 18, 38, 0.92) 100%)'
              : 'linear-gradient(135deg, rgba(255, 92, 138, 0.16) 0%, rgba(124, 92, 255, 0.16) 100%)',
            border: summary.trioUnlocked
              ? '1px solid rgba(126, 242, 228, 0.45)'
              : '1px solid rgba(255, 133, 169, 0.34)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 700,
              color: summary.trioUnlocked ? '#7ef2e4' : '#ff9ebb',
              marginBottom: '3px',
            }}
          >
            <Sparkles size={13} />
            <span>
              {summary.trioUnlocked
                ? config.freeTrioCombo.successHeadline
                : config.promoBannerTitle}
            </span>
          </div>

          <div style={{ fontSize: '11.5px', color: '#d1c8eb', lineHeight: 1.38 }}>
            {summary.trioUnlocked
              ? config.freeTrioCombo.description
              : config.promoBannerSubtitle}
          </div>

          {!summary.trioUnlocked && (
            <div
              style={{
                marginTop: '6px',
                fontSize: '11px',
                fontWeight: 600,
                color: '#ffd166',
                lineHeight: 1.35,
              }}
            >
              {config.promoBannerHint}
            </div>
          )}
        </div>

        {/* Category filter pills */}
        <div style={{ display: 'flex', gap: '7px', overflowX: 'auto' }}>
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '6px 13px',
                  borderRadius: '999px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: active
                    ? 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)'
                    : 'rgba(22, 18, 38, 0.85)',
                  border: active
                    ? 'none'
                    : '1px solid rgba(255, 255, 255, 0.14)',
                  color: active ? '#ffffff' : '#bdb3db',
                  flexShrink: 0,
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Food Cards */}
        {filteredItems.map((item) => (
          <FoodItemCard
            key={item.id}
            item={item}
            quantity={cart[item.id] ?? 0}
            onAdd={handleAddItem}
            onRemove={handleRemoveItem}
          />
        ))}

        {filteredItems.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '28px 16px',
              color: '#9d92bd',
              fontSize: '13px',
            }}
          >
            Nothing matched that search—try "dosa" or "candy"!
          </div>
        )}
      </div>

      {/* Playful floating add-to-cart quirk toast */}
      <AnimatePresence>
        {toastText && !isCartOpen && !isOrderPlaced && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            style={{
              position: 'absolute',
              left: '14px',
              right: '14px',
              bottom: summary.totalCount > 0 ? '76px' : '20px',
              zIndex: 20,
              padding: '9px 13px',
              borderRadius: '13px',
              background: 'rgba(24, 19, 41, 0.95)',
              border: '1px solid rgba(255, 133, 169, 0.45)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
              fontSize: '12px',
              fontWeight: 600,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            {toastText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Cart Bar */}
      <AnimatePresence>
        {summary.totalCount > 0 && !isCartOpen && !isOrderPlaced && (
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            style={{
              position: 'absolute',
              left: '14px',
              right: '14px',
              bottom: '16px',
              zIndex: 22,
            }}
          >
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '16px',
                background: summary.trioUnlocked
                  ? 'linear-gradient(135deg, #1e8f86 0%, #2ec4b6 100%)'
                  : 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
                boxShadow: '0 12px 26px rgba(0, 0, 0, 0.5)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShoppingBag size={17} />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 700 }}>
                    {summary.totalCount}{' '}
                    {summary.totalCount === 1 ? 'item' : 'items'} •{' '}
                    {summary.trioDiscount + summary.couponDiscount > 0 && (
                      <span
                        style={{
                          textDecoration: 'line-through',
                          opacity: 0.72,
                          marginRight: '5px',
                        }}
                      >
                        ₹{summary.subtotal}
                      </span>
                    )}
                    <span>₹{summary.finalTotal}</span>
                  </div>
                  {summary.trioUnlocked && (
                    <div style={{ fontSize: '10px', opacity: 0.92 }}>
                      Secret trio unlocked • Free treat!
                    </div>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '13.5px',
                  fontWeight: 600,
                }}
              >
                <span>View Cart</span>
                <ChevronRight size={16} />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Bottom Sheet */}
      <AnimatePresence>
        {isCartOpen && (
          <CartSheetModal
            config={config}
            cart={cart}
            summary={summary}
            appliedCouponIds={appliedCouponIds}
            onToggleCoupon={handleToggleCoupon}
            onAdd={handleAddItem}
            onRemove={handleRemoveItem}
            onClose={() => setIsCartOpen(false)}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
      </AnimatePresence>

      {/* Live Order Tracker Confirmation */}
      <AnimatePresence>
        {isOrderPlaced && (
          <OrderTrackerModal
            outcome={summary.outcome}
            finalTotal={summary.finalTotal}
            hasCashbackPromise={summary.hasCashbackPromise}
            onOrderMore={handleOrderMore}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
