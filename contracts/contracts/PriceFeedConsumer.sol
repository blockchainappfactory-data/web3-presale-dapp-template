// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AggregatorV3Interface} from "@chainlink/contracts/src/v0.8/shared/interfaces/AggregatorV3Interface.sol";

/**
 * @title PriceFeedConsumer
 * @notice Starter Chainlink price feed helper for converting native/token amounts to USD.
 */
abstract contract PriceFeedConsumer {
    AggregatorV3Interface public nativeUsdPriceFeed;

    error InvalidOraclePrice();

    function _setNativePriceFeed(address feedAddress) internal {
        nativeUsdPriceFeed = AggregatorV3Interface(feedAddress);
    }

    /**
     * @notice Returns the latest native token price in USD with 8 decimals (Chainlink standard).
     * @dev TODO: Add staleness check (updatedAt / roundId) before using in production.
     */
    function getLatestNativeUsdPrice() public view returns (uint256 price, uint8 decimals) {
        if (address(nativeUsdPriceFeed) == address(0)) revert InvalidOraclePrice();
        (, int256 answer, , , ) = nativeUsdPriceFeed.latestRoundData();
        if (answer <= 0) revert InvalidOraclePrice();
        return (uint256(answer), nativeUsdPriceFeed.decimals());
    }
}
