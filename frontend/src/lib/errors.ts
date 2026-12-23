/**
 * Starter Web3 error parser for mapping Viem/Wagmi revert reasons into user-friendly text.
 * TODO: Map custom Solidity error signatures from TokenPresale.sol.
 */
export function parseWeb3Error(error: unknown): string {
  if (!error) return "Unknown transaction error";
  if (error instanceof Error) {
    if (error.message.includes("User rejected")) {
      return "Transaction was rejected in your wallet.";
    }
    return error.message;
  }
  return String(error);
}
