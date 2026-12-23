import { TOKEN_METADATA } from "@/config/presale";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 text-center text-xs text-gray-400">
      <div className="mx-auto max-w-6xl px-4">
        <p>
          {TOKEN_METADATA.name} ({TOKEN_METADATA.symbol}) — Web3 Presale DApp Starter Template
        </p>
        {/* TODO: Add contract explorer link, whitepaper, audit badge, and social links */}
      </div>
    </footer>
  );
}
