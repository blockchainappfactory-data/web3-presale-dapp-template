import Link from "next/link";
import { ConnectWalletButton } from "@/components/web3/ConnectWalletButton";
import { env } from "@/config/env";

const NAV_LINKS = [
  { href: "/", label: "Presale" },
  { href: "/claim", label: "Claim" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" },
];

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          {env.appName}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <ConnectWalletButton />
      </div>
    </header>
  );
}
