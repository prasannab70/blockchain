import hre from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  console.log("Deploying RelayChain contract...");

  const RelayChain = await hre.ethers.getContractFactory("RelayChain");
  const relayChain = await RelayChain.deploy();
  await relayChain.waitForDeployment();

  const address = await relayChain.getAddress();
  console.log(`RelayChain deployed to: ${address}`);

  // Save deployed address to JSON for backend use
  const deployedData = {
    address: address,
    network: hre.network.name,
    deployedAt: new Date().toISOString(),
  };

  const outputPath = path.join(__dirname, "..", "deployedAddress.json");
  fs.writeFileSync(outputPath, JSON.stringify(deployedData, null, 2));
  console.log(`Contract address saved to ${outputPath}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
