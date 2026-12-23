import { expect } from "chai";
import { ethers } from "hardhat";

describe("TokenPresale (Starter Tests)", function () {
  it("should deploy and reference the sale token", async function () {
    const [owner] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("PresaleToken");
    const token = await Token.deploy(
      "Presale Token",
      "PRE",
      ethers.parseEther("1000"),
      ethers.parseEther("10000"),
      owner.address
    );

    const Presale = await ethers.getContractFactory("TokenPresale");
    const presale = await Presale.deploy(await token.getAddress(), ethers.ZeroAddress, owner.address);

    expect(await presale.saleToken()).to.equal(await token.getAddress());
  });

  // TODO: Add tests for stage configuration, buyWithNative, buyWithToken, claimTokens, and admin withdrawals
});
