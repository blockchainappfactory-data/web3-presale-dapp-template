// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title MockAggregatorV3
 * @notice Minimal Chainlink AggregatorV3 mock for local Hardhat testing.
 */
contract MockAggregatorV3 {
    uint8 public decimals;
    int256 private _latestAnswer;
    uint256 private _updatedAt;

    constructor(uint8 decimals_, int256 initialAnswer_) {
        decimals = decimals_;
        _latestAnswer = initialAnswer_;
        _updatedAt = block.timestamp;
    }

    function setPrice(int256 newAnswer) external {
        _latestAnswer = newAnswer;
        _updatedAt = block.timestamp;
    }

    function latestRoundData()
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        )
    {
        return (1, _latestAnswer, _updatedAt, _updatedAt, 1);
    }
}
