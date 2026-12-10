import type {
  BillCoupon,
  FoodAppConfig,
  FoodItem,
  OrderOutcomeCopy,
} from '../../types/food';

export type CartState = Partial<Record<FoodItem['id'], number>>;

export interface CartSummary {
  totalCount: number;
  subtotal: number;
  trioDiscount: number;
  couponDiscount: number;
  deliveryFee: number;
  finalTotal: number;
  trioUnlocked: boolean;
  hasCashbackPromise: boolean;
  appliedCouponObjects: BillCoupon[];
  outcome: OrderOutcomeCopy;
}

export function summarizeCart(
  cart: CartState,
  config: FoodAppConfig,
  appliedCouponIds: string[] = [],
): CartSummary {
  const itemMap = new Map(config.items.map((item) => [item.id, item]));

  let totalCount = 0;
  let subtotal = 0;

  for (const [id, qty] of Object.entries(cart)) {
    if (!qty || qty <= 0) continue;
    const item = itemMap.get(id as FoodItem['id']);
    if (!item) continue;
    totalCount += qty;
    subtotal += item.price * qty;
  }

  const requiredIds = config.freeTrioCombo.requiredItemIds;
  const requiredQuantities = requiredIds.map((id) => cart[id] ?? 0);
  const freeTrioSets =
    requiredQuantities.length > 0 ? Math.min(...requiredQuantities) : 0;
  const trioUnlocked = freeTrioSets > 0;

  const singleTrioCost = requiredIds.reduce((sum, id) => {
    const item = itemMap.get(id);
    return sum + (item ? item.price : 0);
  }, 0);

  const trioDiscount = freeTrioSets * singleTrioCost;
  const afterTrio = Math.max(0, subtotal - trioDiscount);

  const appliedCouponObjects = config.billCoupons.filter((c) =>
    appliedCouponIds.includes(c.id),
  );

  const hasFreeDeliveryCoupon = appliedCouponObjects.some(
    (c) => c.type === 'free_delivery',
  );
  const hasCashbackPromise = appliedCouponObjects.some(
    (c) => c.type === 'cashback_note',
  );

  let couponDiscount = 0;
  for (const coupon of appliedCouponObjects) {
    if (coupon.type === 'percent_off' && coupon.value) {
      couponDiscount += Math.round((afterTrio * coupon.value) / 100);
    } else if (coupon.type === 'flat_off' && coupon.value) {
      couponDiscount += coupon.value;
    }
  }
  couponDiscount = Math.min(afterTrio, couponDiscount);

  const deliveryFee =
    totalCount === 0 || (trioUnlocked && afterTrio === 0) || hasFreeDeliveryCoupon
      ? 0
      : config.baseDeliveryFee;

  const finalTotal = Math.max(0, afterTrio - couponDiscount) + deliveryFee;

  let outcome: OrderOutcomeCopy = config.outcomes.default;
  if (trioUnlocked) {
    outcome = config.outcomes.trio_free;
  } else if ((cart.dosa ?? 0) > 0) {
    outcome = config.outcomes.dosa_comfort;
  } else if ((cart.candy ?? 0) > 0) {
    outcome = config.outcomes.candy_classic;
  }

  return {
    totalCount,
    subtotal,
    trioDiscount,
    couponDiscount,
    deliveryFee,
    finalTotal,
    trioUnlocked,
    hasCashbackPromise,
    appliedCouponObjects,
    outcome,
  };
}
