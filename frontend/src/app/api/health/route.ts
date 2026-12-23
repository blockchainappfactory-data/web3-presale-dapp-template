import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "web3-presale-dapp-template",
    timestamp: new Date().toISOString(),
  });
}
