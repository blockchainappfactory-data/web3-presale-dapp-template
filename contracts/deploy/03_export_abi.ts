import fs from "fs";
import path from "path";

/**
 * Starter script to export compiled ABIs into `frontend/src/abi/`.
 * TODO: Read Hardhat artifacts after `npm run contracts:compile` and emit typed TS modules.
 */
async function main() {
  const artifactsDir = path.resolve(__dirname, "../artifacts/contracts");
  const targetDir = path.resolve(__dirname, "../../frontend/src/abi");

  console.log("ABI source:", artifactsDir);
  console.log("ABI destination:", targetDir);
  console.log("TODO: Implement artifact JSON -> frontend TypeScript ABI export.");

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
