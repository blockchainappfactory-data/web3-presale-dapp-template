# Project Architecture

This document outlines every module and file in `web3-presale-dapp-template`.

## 1. Monorepo Layout

```text
web3-presale-dapp-template/
├── contracts/   # Smart contracts, deployment scripts, and unit tests (Hardhat)
└── frontend/    # Web3 DApp UI (Next.js App Router + Wagmi + Viem + RainbowKit)
```

## 2. Smart Contracts (`contracts/`)

- **`contracts/interfaces/`**
  - `IPresaleToken.sol`: ERC-20 interface extensions for mint/burn/supply caps.
  - `ITokenPresale.sol`: Presale stage structs, purchase/claim/admin functions, and events.
- **`contracts/`**
  - `PresaleToken.sol`: Project ERC-20 token starter contract.
  - `TokenPresale.sol`: Core multi-stage presale contract (ETH & ERC-20 payments, caps, vesting, admin controls).
  - `PriceFeedConsumer.sol`: Chainlink USD price oracle consumer starter.
- **`contracts/mocks/`**
  - `MockERC20.sol`: Mock stablecoin (e.g., USDT/USDC) for local testing.
  - `MockAggregatorV3.sol`: Mock Chainlink aggregator for local testing.
- **`deploy/` & `scripts/` & `test/`**
  - Sequential deployment scripts, ABI export script to `frontend/src/abi/`, stage setup, verification, and Mocha/Chai test suites.

## 3. Frontend (`frontend/src/`)

- **`app/`**: App Router pages (`/`, `/claim`, `/dashboard`, `/admin`) and `/api/health`.
- **`config/`**: Typed env validation, chain definitions, Wagmi/RainbowKit setup, contract addresses, and static tokenomics/stage defaults.
- **`abi/`**: Typed contract ABI stubs (`tokenPresale`, `presaleToken`, `erc20`).
- **`types/`**: Domain types for presale stages, contributions, vesting, and wallet transactions.
- **`lib/`**: Formatting helpers, token/USD calculation stubs, and Web3 error parsing.
- **`providers/`**: Root `Web3Provider` composing Wagmi, React Query, and RainbowKit.
- **`hooks/`**: Modular contract read/write hooks (`usePresaleData`, `useBuyTokens`, `useClaimTokens`, `useTokenAllowance`, `useCountdown`, `useAdminActions`).
- **`components/`**: Feature-grouped UI components (`layout`, `web3`, `presale`, `claim`, `dashboard`, `admin`, `ui`).
- **`store/`**: Client-side UI state (`usePresaleStore`).
