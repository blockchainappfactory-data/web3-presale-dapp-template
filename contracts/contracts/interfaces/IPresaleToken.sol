// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title IPresaleToken
 * @notice Interface for the project ERC-20 token distributed during the presale.
 */
interface IPresaleToken is IERC20 {
    function maxSupply() external view returns (uint256);

    function mint(address to, uint256 amount) external;

    function burn(uint256 amount) external;
}
