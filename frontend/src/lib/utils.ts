import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatUnits } from "viem";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shortenAddress(address?: string, chars = 4): string {
  if (!address) return "";
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatTokenAmount(
  amount: bigint | undefined,
  decimals = 18,
  maxFractionDigits = 2
): string {
  if (!amount) return "0";
  const parsed = Number(formatUnits(amount, decimals));
  return parsed.toLocaleString("en-US", { maximumFractionDigits: maxFractionDigits });
}
