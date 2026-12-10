import { motion } from 'framer-motion';
import { X, Plus, Minus, Tag, Sparkles, ArrowRight, Check } from 'lucide-react';
import type { FoodAppConfig, FoodItem } from '../../types/food';
import type { CartState, CartSummary } from './foodUtils';

interface CartSheetModalProps {
  config: FoodAppConfig;
  cart: CartState;
  summary: CartSummary;
  appliedCouponIds: string[];
  onToggleCoupon: (couponId: string) => void;
  onAdd: (item: FoodItem) => void;
  onRemove: (item: FoodItem) => void;
  onClose: () => void;
  onPlaceOrder: () => void;
}

export function CartSheetModal({
  config,
  cart,
  summary,
  appliedCouponIds,
  onToggleCoupon,
  onAdd,
  onRemove,
  onClose,
  onPlaceOrder,
}: CartSheetModalProps) {
  const activeItems = config.items.filter((item) => (cart[item.id] ?? 0) > 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 30,
        background: 'rgba(8, 6, 16, 0.76)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxHeight: '86%',
          borderRadius: '26px 26px 0 0',
          background: '#181329',
          borderTop: '1.5px solid rgba(255, 255, 255, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 -18px 40px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* Sheet Header */}
        <div
          style={{
            padding: '16px 18px 12px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 600,
                color: '#ffffff',
              }}
            >
              Your Cravings Bag
            </div>
            <div style={{ fontSize: '11.5px', color: '#a89ec9' }}>
              {summary.totalCount} {summary.totalCount === 1 ? 'item' : 'items'} •{' '}
              {config.deliveryLabel}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f6f3ff',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable body */}
        <div
          className="phone-scroll"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '14px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {/* Secret Trio Banner — ONLY shown once actually unlocked */}
          {summary.trioUnlocked && (
            <div
              style={{
                padding: '12px 13px',
                borderRadius: '16px',
                background: 'rgba(46, 196, 182, 0.18)',
                border: '1px solid rgba(126, 242, 228, 0.45)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#7ef2e4',
                  marginBottom: '3px',
                }}
              >
                <Sparkles size={14} />
                <span>{config.freeTrioCombo.title}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#e6f7f5', lineHeight: 1.4 }}>
                {config.freeTrioCombo.description} (Saved ₹{summary.trioDiscount})
              </div>
            </div>
          )}

          {/* Line Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {activeItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    paddingBottom: '10px',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '13.5px',
                        fontWeight: 600,
                        color: '#ffffff',
                      }}
                    >
                      {item.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: '#a89ec9' }}>
                      ₹{item.price} each
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '4px 8px',
                      borderRadius: '9px',
                      background: '#241c3d',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#ffffff',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onRemove(item)}
                      aria-label={`Decrease ${item.name}`}
                    >
                      <Minus size={12} color="#ff85a9" />
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => onAdd(item)}
                      aria-label={`Increase ${item.name}`}
                    >
                      <Plus size={12} color="#ff85a9" />
                    </button>
                  </div>

                  <div
                    style={{
                      minWidth: '46px',
                      textAlign: 'right',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#ffffff',
                    }}
                  >
                    ₹{item.price * qty}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Coupons Section */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#ff9ebb',
                marginBottom: '8px',
              }}
            >
              <Tag size={12} />
              <span>Coupons & Perks (Tap to apply)</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {config.billCoupons.map((coupon) => {
                const isApplied = appliedCouponIds.includes(coupon.id);
                return (
                  <button
                    key={coupon.id}
                    type="button"
                    onClick={() => onToggleCoupon(coupon.id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '14px',
                      background: isApplied
                        ? 'rgba(46, 196, 182, 0.15)'
                        : 'rgba(13, 10, 20, 0.58)',
                      border: isApplied
                        ? '1px solid rgba(126, 242, 228, 0.5)'
                        : '1px dashed rgba(255, 255, 255, 0.18)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          marginBottom: '2px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '12.5px',
                            fontWeight: 700,
                            color: isApplied ? '#7ef2e4' : '#ffd166',
                          }}
                        >
                          {coupon.title}
                        </span>
                        <span
                          style={{
                            fontSize: '9.5px',
                            fontWeight: 700,
                            padding: '1px 6px',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.08)',
                            color: '#bdb3db',
                          }}
                        >
                          {coupon.code}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          color: isApplied ? '#e4faf7' : '#bdb3db',
                          lineHeight: 1.3,
                        }}
                      >
                        {isApplied ? coupon.appliedBadge : coupon.subtitle}
                      </div>
                    </div>

                    <span
                      style={{
                        padding: '5px 10px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 700,
                        background: isApplied
                          ? '#2ec4b6'
                          : 'rgba(255, 92, 138, 0.2)',
                        color: isApplied ? '#0b2926' : '#ff9ebb',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        flexShrink: 0,
                      }}
                    >
                      {isApplied ? (
                        <>
                          <Check size={12} strokeWidth={3} />
                          <span>APPLIED</span>
                        </>
                      ) : (
                        <span>APPLY</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bill Breakdown */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '16px',
              background: 'rgba(13, 10, 20, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '12.5px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#bdb3db' }}>
              <span>Item Total</span>
              <span>₹{summary.subtotal}</span>
            </div>

            {summary.trioDiscount > 0 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#7ef2e4',
                  fontWeight: 600,
                }}
              >
                <span>Secret Trio Unlocked</span>
                <span>-₹{summary.trioDiscount}</span>
              </div>
            )}

            {summary.couponDiscount > 0 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#7ef2e4',
                  fontWeight: 600,
                }}
              >
                <span>Coupon Discount</span>
                <span>-₹{summary.couponDiscount}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#bdb3db' }}>
              <span>Delivery Fee</span>
              {summary.deliveryFee === 0 ? (
                <span style={{ color: '#7ef2e4', fontWeight: 600 }}>FREE</span>
              ) : (
                <span>₹{summary.deliveryFee}</span>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#bdb3db' }}>
              <span>{config.handlingFeeNote}</span>
              <span style={{ color: '#7ef2e4', fontWeight: 600 }}>FREE</span>
            </div>

            {summary.hasCashbackPromise && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#ffd166',
                  fontWeight: 600,
                }}
              >
                <span>Cute Voice Note Cashback</span>
                <span>100% post-VN</span>
              </div>
            )}

            <div
              style={{
                borderTop: '1px dashed rgba(255, 255, 255, 0.18)',
                paddingTop: '8px',
                marginTop: '2px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
              }}
            >
              <span>To Pay</span>
              <span style={{ color: summary.finalTotal === 0 ? '#7ef2e4' : '#ffd166' }}>
                ₹{summary.finalTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Place Order CTA */}
        <div
          style={{
            padding: '12px 18px 20px',
            background: '#130e21',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={onPlaceOrder}
            style={{
              width: '100%',
              padding: '13px 16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
              color: '#ffffff',
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 10px 24px rgba(124, 92, 255, 0.35)',
            }}
          >
            <span>
              {summary.finalTotal === 0
                ? 'Claim Free Order ✨'
                : `Place Order • ₹${summary.finalTotal}`}
            </span>
            <ArrowRight size={17} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
