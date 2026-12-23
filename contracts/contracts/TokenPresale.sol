// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {ITokenPresale} from "./interfaces/ITokenPresale.sol";
import {PriceFeedConsumer} from "./PriceFeedConsumer.sol";

/**
 * @title TokenPresale
 * @notice Starter skeleton for a multi-stage Web3 token presale contract.
 * @dev Contains state structure, function signatures, and TODOs for end-to-end logic.
 */
contract TokenPresale is ITokenPresale, PriceFeedConsumer, Ownable, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable saleToken;

    uint256 public override currentStageId;
    uint256 public totalStages;
    uint256 public totalUsdRaised;
    uint256 public totalTokensSold;
    bool public claimEnabled;

    mapping(uint256 => Stage) private _stages;
    mapping(address => bool) public acceptedPaymentTokens;
    mapping(address => UserContribution) private _contributions;

    error PresaleNotActive();
    error UnsupportedPaymentToken();
    error ClaimNotEnabled();
    error NotImplementedYet();

    constructor(
        address saleToken_,
        address nativePriceFeed_,
        address initialOwner_
    ) Ownable(initialOwner_) {
        saleToken = IERC20(saleToken_);
        if (nativePriceFeed_ != address(0)) {
            _setNativePriceFeed(nativePriceFeed_);
        }
    }

    /// @inheritdoc ITokenPresale
    function getStage(uint256 stageId) external view override returns (Stage memory) {
        return _stages[stageId];
    }

    /// @inheritdoc ITokenPresale
    function getUserContribution(address user) external view override returns (UserContribution memory) {
        return _contributions[user];
    }

    /// @inheritdoc ITokenPresale
    function buyWithNative(address referrer) external payable override whenNotPaused nonReentrant {
        // TODO: Validate active stage, convert msg.value to USD via PriceFeedConsumer,
        // compute token allocation, enforce hard cap & min/max limits, update state & emit TokensPurchased.
        (referrer);
        revert NotImplementedYet();
    }

    /// @inheritdoc ITokenPresale
    function buyWithToken(
        address paymentToken,
        uint256 amount,
        address referrer
    ) external override whenNotPaused nonReentrant {
        if (!acceptedPaymentTokens[paymentToken]) revert UnsupportedPaymentToken();
        // TODO: Transfer paymentToken using SafeERC20, calculate token allocation based on token decimals,
        // update user contribution and stage totals, and emit TokensPurchased.
        (amount, referrer);
        revert NotImplementedYet();
    }

    /// @inheritdoc ITokenPresale
    function claimTokens() external override nonReentrant {
        if (!claimEnabled) revert ClaimNotEnabled();
        // TODO: Compute claimable vested amount, update totalClaimedTokens, transfer saleToken, emit TokensClaimed.
        revert NotImplementedYet();
    }

    // --- Admin / Owner Starter Functions ---

    function configureStage(
        uint256 stageId,
        uint256 tokenPriceUsd,
        uint256 hardCapTokens,
        uint256 startTime,
        uint256 endTime,
        bool active
    ) external onlyOwner {
        _stages[stageId] = Stage({
            tokenPriceUsd: tokenPriceUsd,
            hardCapTokens: hardCapTokens,
            tokensSold: _stages[stageId].tokensSold,
            startTime: startTime,
            endTime: endTime,
            active: active
        });
        if (stageId >= totalStages) {
            totalStages = stageId + 1;
        }
        emit StageConfigured(stageId, tokenPriceUsd, hardCapTokens);
    }

    function setCurrentStage(uint256 stageId) external onlyOwner {
        currentStageId = stageId;
    }

    function setAcceptedPaymentToken(address token, bool accepted) external onlyOwner {
        acceptedPaymentTokens[token] = accepted;
    }

    function setClaimEnabled(bool enabled) external onlyOwner {
        claimEnabled = enabled;
        emit ClaimEnabledUpdated(enabled);
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    function withdrawNative(address payable recipient) external onlyOwner {
        // TODO: Transfer contract ETH balance safely to recipient
        (recipient);
        revert NotImplementedYet();
    }

    function withdrawERC20(address token, address recipient, uint256 amount) external onlyOwner {
        IERC20(token).safeTransfer(recipient, amount);
    }
}
