import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { SUPPORTED_CHAINS } from "./chains";
import { env } from "./env";

/**
 * Wagmi + RainbowKit configuration starter.
 * TODO: Configure custom RPC transports via `http(rpcUrl)` for production reliability.
 */
export const wagmiConfig = getDefaultConfig({
  appName: env.appName,
  projectId: env.walletConnectProjectId,
  chains: SUPPORTED_CHAINS,
  ssr: true,
});
