export type FoodCategory = 'all' | 'comfort' | 'snacks' | 'meals';

export interface FoodItem {
  id: 'candy' | 'crax' | 'kitkat' | 'dosa' | 'momo' | 'pasta' | 'makhani' | 'makhana';
  name: string;
  subtitle: string;
  price: number;
  imageSrc: string;
  category: Exclude<FoodCategory, 'all'>;
  rating: string;
  prepTime: string;
  locationTag?: string;
  badge?: string;
  isVeg: boolean;
  /** Playful toast shown when she adds this item to cart. */
  addQuirk: string;
}

export interface ComboRule {
  id: string;
  requiredItemIds: FoodItem['id'][];
  couponCode: string;
  title: string;
  description: string;
  successHeadline: string;
}

export interface BillCoupon {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  type: 'free_delivery' | 'percent_off' | 'flat_off' | 'cashback_note';
  /** Percentage (e.g. 20) or flat ₹ amount (e.g. 15). */
  value?: number;
  appliedBadge: string;
}

export interface OrderOutcomeCopy {
  id: 'trio_free' | 'dosa_comfort' | 'candy_classic' | 'default';
  badge: string;
  title: string;
  subtitle: string;
  etaLabel: string;
  trackerSteps: string[];
  footerNote: string;
}

export interface FoodAppConfig {
  appName: string;
  deliveryLabel: string;
  deliverySubLabel: string;
  deliveryTooltip: string;
  baseDeliveryFee: number;
  searchPlaceholder: string;
  promoBannerTitle: string;
  promoBannerSubtitle: string;
  promoBannerHint: string;
  handlingFeeNote: string;
  items: FoodItem[];
  freeTrioCombo: ComboRule;
  billCoupons: BillCoupon[];
  outcomes: Record<OrderOutcomeCopy['id'], OrderOutcomeCopy>;
}
