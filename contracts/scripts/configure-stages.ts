import { ethers } from "hardhat";

/**
 * Starter script to configure initial presale stages and accepted payment tokens.
 */
async function main() {
  const presaleAddress = process.env.PRESALE_CONTRACT_ADDRESS;
  if (!presaleAddress) {
    throw new Error("Missing PRESALE_CONTRACT_ADDRESS in contracts/.env");
  }

  const presale = await ethers.getContractAt("TokenPresale", presaleAddress);
  console.log("Loaded TokenPresale at:", await presale.getAddress());

  // TODO: Call presale.configureStage(...) and presale.setAcceptedPaymentToken(...)
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
