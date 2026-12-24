# AgentTrust
On-chain spending permissions for AI agents: per-payment and daily limits, approved recipients, expiry and revocation.

## Run locally (Node 20.12 or newer)
1. `npm install`
2. `npm test`
3. Terminal 1: `npm run node`
4. Terminal 2: `npm run deploy` then `npm run agent`
5. Dashboard: `npm run web`, open the URL, paste the wallet address from `deployment.json`.

In MetaMask, add network RPC http://127.0.0.1:8545, chain ID 31337, and import the first private key
printed by `npm run node` (public test key: never send real funds to it).

## Deploy to Sepolia
1. `npm run setup:sepolia` creates `.env` with new test-only accounts and prints their addresses.
2. Send about 0.02 Sepolia ETH from a faucet to the **Owner** address.
3. `npm run deploy:sepolia` then `npm run agent:sepolia`
4. Commit `web/sepolia.json`. It holds public addresses only, and makes the hosted dashboard show this wallet.

If the public endpoint is unavailable, set `SEPOLIA_RPC_URL` in `.env` to another one.
To use Allow, Block or Revoke on Sepolia, import the owner key from `.env` into MetaMask.
Revoking is permanent for that wallet contract: deploy again to get an active one.

## Host the dashboard
In the GitHub repo, set Settings > Pages > Source to **GitHub Actions**. Each push to `main` runs the
tests and publishes `web/`.

## Limits
The contract caps the damage; a misled agent can still waste money within the limits.
The demo agent is scripted, not an AI model.
The dashboard lists payments only. The agent does a dry run first, so blocked requests never become transactions.
The contract has not been audited. Use test networks only.
