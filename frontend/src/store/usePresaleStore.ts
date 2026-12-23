import { create } from "zustand";
import type { PaymentSymbol, TransactionState } from "@/types";

interface PresaleUIState {
  selectedPayment: PaymentSymbol;
  payAmount: string;
  referrerAddress: string;
  txState: TransactionState;
  setSelectedPayment: (symbol: PaymentSymbol) => void;
  setPayAmount: (amount: string) => void;
  setReferrerAddress: (address: string) => void;
  setTxState: (txState: TransactionState) => void;
  resetTxState: () => void;
}

export const usePresaleStore = create<PresaleUIState>((set) => ({
  selectedPayment: "ETH",
  payAmount: "",
  referrerAddress: "",
  txState: { status: "idle" },
  setSelectedPayment: (selectedPayment) => set({ selectedPayment }),
  setPayAmount: (payAmount) => set({ payAmount }),
  setReferrerAddress: (referrerAddress) => set({ referrerAddress }),
  setTxState: (txState) => set({ txState }),
  resetTxState: () => set({ txState: { status: "idle" } }),
}));
