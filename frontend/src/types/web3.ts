import type { Address, Hash } from "viem";

export type TxLifecycleStatus =
  | "idle"
  | "approving"
  | "confirming"
  | "pending"
  | "success"
  | "error";

export interface TransactionState {
  status: TxLifecycleStatus;
  hash?: Hash;
  errorMessage?: string;
}

export interface ContractAddresses {
  presale: Address;
  saleToken: Address;
  usdt: Address;
  usdc: Address;
}
