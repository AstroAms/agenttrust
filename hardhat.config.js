require("@nomicfoundation/hardhat-toolbox");
const fs = require("fs");
if (fs.existsSync(".env")) process.loadEnvFile(".env"); // Node 20.12+

const { SEPOLIA_RPC_URL, OWNER_PRIVATE_KEY, AGENT_PRIVATE_KEY, SHOP_PRIVATE_KEY } = process.env;
const keys = [OWNER_PRIVATE_KEY, AGENT_PRIVATE_KEY, SHOP_PRIVATE_KEY];

module.exports = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
      chainId: 11155111,
      accounts: keys.every(Boolean) ? keys : [],
    },
  },
};
