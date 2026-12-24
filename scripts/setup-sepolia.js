// Creates .env with three fresh, test-only accounts. Prints addresses, never keys.
const fs = require("fs");
const { Wallet } = require("ethers");

const [owner, agent, shop] = [0, 1, 2].map(() => Wallet.createRandom());
const env = `# TEST-ONLY accounts. Never send real funds to them. Never commit this file.
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
OWNER_PRIVATE_KEY=${owner.privateKey}
AGENT_PRIVATE_KEY=${agent.privateKey}
SHOP_PRIVATE_KEY=${shop.privateKey}
`;
try {
  fs.writeFileSync(".env", env, { flag: "wx" }); // "wx" refuses to overwrite existing keys
} catch (err) {
  if (err.code !== "EEXIST") throw err;
  console.error(".env already exists, so nothing was changed.");
  process.exit(1);
}
console.log("Created .env\nOwner (send faucet ETH here):", owner.address);
console.log("Agent:", agent.address, "\nShop: ", shop.address);
