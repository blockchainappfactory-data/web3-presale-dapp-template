# Web3 Presale DApp Template (Starter Architecture)

A starter-only monorepo template providing the complete folder structure, interfaces, configurations, smart contract skeletons, and frontend component/hook scaffolds for building a Web3 Token Presale DApp.

> **Note:** This repository contains **starter files and architectural stubs** (`TODO` markers) rather than an end-to-end production implementation.

## Architecture Overview

- **`contracts/`** — Hardhat + Solidity + TypeScript smart contract workspace:
  - `PresaleToken.sol`, `TokenPresale.sol`, `PriceFeedConsumer.sol`
  - Interfaces (`IPresaleToken.sol`, `ITokenPresale.sol`) and local test mocks (`MockERC20.sol`, `MockAggregatorV3.sol`)
  - Deployment, ABI export, stage configuration, verification scripts, and test scaffolds
- **`frontend/`** — Next.js (App Router) + TypeScript + Tailwind CSS + Wagmi + Viem + RainbowKit:
  - Pages: `/` (Presale), `/claim` (Vesting & Claim), `/dashboard` (Portfolio & Referrals), `/admin` (Owner Controls)
  - Config, typed ABIs, domain types, Web3 hooks, UI primitives, and feature components

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full file-by-file breakdown.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   - Copy `contracts/.env.example` to `contracts/.env`
   - Copy `frontend/.env.example` to `frontend/.env.local`
3. **Compile contracts (after implementing contract bodies):**
   ```bash
   npm run contracts:compile
   ```
4. **Run frontend development server:**
   ```bash
   npm run dev
   ```

## CI & GitLab Mirroring

- **CI (`.github/workflows/ci.yml`):** Runs `npm ci`, `npx hardhat compile`, and `npx hardhat test` in `contracts/` on pushes to `main` and on pull requests.
- **GitLab Mirror (`.github/workflows/mirror-gitlab.yml`):** Mirrors `main` to `baf-web3/web3-presale-dapp-template` on GitLab whenever commits are pushed to `main` (requires the `GITLAB_TOKEN` repository/organization secret).

