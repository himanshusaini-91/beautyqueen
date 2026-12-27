export const FREE_SHIPPING_THRESHOLD = 6000;
export const STANDARD_SHIPPING_FEE = 499;
export const EXPRESS_SHIPPING_FEE = 999;

export function calculateShippingFee(
  subtotal: number,
  deliveryMethod: 'standard' | 'express' = 'standard',
): number {
  if (subtotal <= 0) return 0;
  if (deliveryMethod === 'express') return EXPRESS_SHIPPING_FEE;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}
