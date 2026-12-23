// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IPresaleToken} from "./interfaces/IPresaleToken.sol";

/**
 * @title PresaleToken
 * @notice Starter ERC-20 token contract for the presale DApp template.
 * @dev Implement supply cap enforcement, minting permissions, or tax/vesting hooks as needed.
 */
contract PresaleToken is ERC20, ERC20Burnable, Ownable, IPresaleToken {
    uint256 public immutable override maxSupply;

    error MaxSupplyExceeded();

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply_,
        uint256 maxSupply_,
        address initialOwner_
    ) ERC20(name_, symbol_) Ownable(initialOwner_) {
        require(initialSupply_ <= maxSupply_, "Initial supply exceeds max");
        maxSupply = maxSupply_;
        if (initialSupply_ > 0) {
            _mint(initialOwner_, initialSupply_);
        }
    }

    /// @notice Mint additional tokens up to `maxSupply`.
    function mint(address to, uint256 amount) external override onlyOwner {
        // TODO: Add role-based minter support (e.g. AccessControl) if presale mints on claim
        if (totalSupply() + amount > maxSupply) revert MaxSupplyExceeded();
        _mint(to, amount);
    }

    function burn(uint256 amount) public override(ERC20Burnable, IPresaleToken) {
        super.burn(amount);
    }
}
