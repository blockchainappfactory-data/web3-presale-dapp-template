"use client";

import { PAYMENT_METHODS } from "@/config/presale";
import { usePresaleStore } from "@/store/usePresaleStore";
import { cn } from "@/lib/utils";

export function PaymentMethodSelector() {
  const { selectedPayment, setSelectedPayment } = usePresaleStore();

  return (
    <div className="grid grid-cols-3 gap-2">
      {PAYMENT_METHODS.map((method) => {
        const active = selectedPayment === method.symbol;
        return (
          <button
            key={method.symbol}
            type="button"
            onClick={() => setSelectedPayment(method.symbol)}
            className={cn(
              "rounded-xl border px-3 py-2 text-sm font-medium transition",
              active
                ? "border-primary bg-primary/15 text-white"
                : "border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-700"
            )}
          >
            {method.symbol}
          </button>
        );
      })}
    </div>
  );
}
