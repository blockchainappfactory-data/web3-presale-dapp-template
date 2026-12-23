import { run } from "hardhat";

/**
 * Starter script to verify deployed contracts on Etherscan-compatible explorers.
 */
async function main() {
  const tokenAddress = process.env.PRESALE_TOKEN_ADDRESS;
  const presaleAddress = process.env.PRESALE_CONTRACT_ADDRESS;

  console.log("Verification targets:", { tokenAddress, presaleAddress });
  // TODO: Invoke `await run("verify:verify", { address, constructorArguments })`
  void run;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
