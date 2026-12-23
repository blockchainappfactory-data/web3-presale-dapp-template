import { ethers } from "hardhat";

/**
 * Starter deployment script for TokenPresale.
 * TODO: Pass deployed PresaleToken address and network-specific Chainlink price feed.
 */
async function main() {
  const [deployer] = await ethers.getSigners();
  const saleTokenAddress = process.env.PRESALE_TOKEN_ADDRESS || ethers.ZeroAddress;
  const priceFeedAddress = process.env.NATIVE_USD_PRICE_FEED || ethers.ZeroAddress;

  console.log("Deploying TokenPresale with account:", deployer.address);

  const PresaleFactory = await ethers.getContractFactory("TokenPresale");
  const presale = await PresaleFactory.deploy(saleTokenAddress, priceFeedAddress, deployer.address);
  await presale.waitForDeployment();

  console.log("TokenPresale deployed to:", await presale.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
