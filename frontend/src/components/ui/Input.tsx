import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-foreground placeholder:text-gray-500 focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  );
}
