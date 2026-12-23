/**
 * Starter helpers for presale token/USD math and progress percentage calculations.
 * TODO: Replace placeholder native USD price with live on-chain oracle price feed data.
 */

export function calculateTokensForPayment(
  paymentAmount: number,
  paymentUsdPrice: number,
  tokenUsdPrice: number
): number {
  if (paymentAmount <= 0 || paymentUsdPrice <= 0 || tokenUsdPrice <= 0) {
    return 0;
  }
  return (paymentAmount * paymentUsdPrice) / tokenUsdPrice;
}

export function calculateStageProgress(sold: bigint, hardCap: bigint): number {
  if (hardCap <= 0n) return 0;
  const ratio = Number((sold * 10000n) / hardCap) / 100;
  return Math.min(100, Math.max(0, ratio));
}
