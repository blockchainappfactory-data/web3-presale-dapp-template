import { expect } from "chai";
import { ethers } from "hardhat";

describe("PresaleToken (Starter Tests)", function () {
  it("should deploy with expected name, symbol, and maxSupply", async function () {
    const [owner] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("PresaleToken");
    const initialSupply = ethers.parseEther("1000");
    const maxSupply = ethers.parseEther("10000");

    const token = await Token.deploy("Presale Token", "PRE", initialSupply, maxSupply, owner.address);
    expect(await token.name()).to.equal("Presale Token");
    expect(await token.symbol()).to.equal("PRE");
    expect(await token.maxSupply()).to.equal(maxSupply);
  });

  // TODO: Add tests for minting limits, burning, and ownership restrictions
});
