// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title ITokenPresale
 * @notice Interface defining stages, purchases, vesting claims, and admin controls.
 */
interface ITokenPresale {
    struct Stage {
        uint256 tokenPriceUsd; // 18-decimal or 6-decimal USD price per token (define convention)
        uint256 hardCapTokens;
        uint256 tokensSold;
        uint256 startTime;
        uint256 endTime;
        bool active;
    }

    struct UserContribution {
        uint256 totalPurchasedTokens;
        uint256 totalClaimedTokens;
        uint256 usdContributed;
    }

    event TokensPurchased(
        address indexed buyer,
        address indexed paymentToken,
        uint256 paymentAmount,
        uint256 tokenAmount,
        uint256 indexed stageId,
        address referrer
    );

    event TokensClaimed(address indexed buyer, uint256 amount);
    event StageConfigured(uint256 indexed stageId, uint256 tokenPriceUsd, uint256 hardCapTokens);
    event ClaimEnabledUpdated(bool enabled);

    function currentStageId() external view returns (uint256);

    function getStage(uint256 stageId) external view returns (Stage memory);

    function getUserContribution(address user) external view returns (UserContribution memory);

    function buyWithNative(address referrer) external payable;

    function buyWithToken(address paymentToken, uint256 amount, address referrer) external;

    function claimTokens() external;
}
