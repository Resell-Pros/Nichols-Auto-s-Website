/** Active shop coupon codes. Matching is case-insensitive; stored values keep this spelling. */
export const couponCodes = ['Brakes299', '10%off', 'Health123', 'Fluids123', 'Brakes123'] as const;

export type CouponCode = (typeof couponCodes)[number];

export function matchCoupon(value: string | null | undefined): CouponCode | undefined {
  if (!value) return undefined;
  const needle = value.trim().toLowerCase();
  return couponCodes.find(code => code.toLowerCase() === needle);
}

export function couponBookingPath(code: string) {
  return `/appointments/?coupon=${encodeURIComponent(code)}`;
}
