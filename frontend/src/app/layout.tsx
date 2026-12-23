import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NetworkBanner } from "@/components/layout/NetworkBanner";
import { TransactionToast } from "@/components/web3/TransactionToast";
import { env } from "@/config/env";
import { Web3Provider } from "@/providers/Web3Provider";
import "./globals.css";

export const metadata: Metadata = {
  title: env.appName,
  description: "Starter architecture for a Web3 Token Presale DApp",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Web3Provider>
          <NetworkBanner />
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
            {children}
          </main>
          <Footer />
          <TransactionToast />
        </Web3Provider>
      </body>
    </html>
  );
}
