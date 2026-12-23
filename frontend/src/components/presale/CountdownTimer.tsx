"use client";

import { useCountdown } from "@/hooks/useCountdown";

export function CountdownTimer({ endTime }: { endTime: number }) {
  const { days, hours, minutes, seconds } = useCountdown(endTime);

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Mins", value: minutes },
    { label: "Secs", value: seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {units.map((unit) => (
        <div key={unit.label} className="rounded-xl border border-gray-800 bg-gray-900 p-2">
          <p className="text-lg font-bold tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </p>
          <p className="text-[11px] text-gray-400">{unit.label}</p>
        </div>
      ))}
    </div>
  );
}
