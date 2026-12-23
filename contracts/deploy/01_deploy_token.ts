import { ethers } from "hardhat";

/**
 * Starter deployment script for PresaleToken.
 * TODO: Persist deployed address to deployments/<network>.json or .env.
 */
async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying PresaleToken with account:", deployer.address);

  const name = "Presale Token";
  const symbol = "PRE";
  const initialSupply = ethers.parseEther("100000000");
  const maxSupply = ethers.parseEther("1000000000");

  const TokenFactory = await ethers.getContractFactory("PresaleToken");
  const token = await TokenFactory.deploy(name, symbol, initialSupply, maxSupply, deployer.address);
  await token.waitForDeployment();

  console.log("PresaleToken deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
