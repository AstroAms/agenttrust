# Video script (7 scenes, about 2:50)

If the rules require at least 3 minutes, slow down scenes 4 and 5.

**Before recording**
1. Run `npm run node`, then `npm run deploy` in a second terminal, then `npm run web` in a third.
2. Open the dashboard, connect MetaMask and load the wallet address from `deployment.json`.
3. Do not run the agent yet. Keep `.env` and private keys off screen.

If you restart the local chain and a MetaMask transaction hangs, clear MetaMask's activity data.

## Scene 1: The problem (0:00–0:25)
- **Show:** the dashboard, with the AgentTrust title and wallet balance.
- **Say:** "AI agents are starting to spend our money. But if an agent holds your wallet key, one malicious instruction can empty the wallet."

## Scene 2: The idea (0:25–0:50)
- **Show:** the `pay()` function in `AgentWallet.sol`, highlighting its five checks.
- **Say:** "AgentTrust puts the rules in a smart contract. It checks the agent, expiry date, recipient, payment limit and daily limit. If one fails, no money moves."

## Scene 3: Normal payment (0:50–1:15)
- **Show:** run `npm run agent` and point at "Paid". Click **Connect and load** again to show the payment and lower balance.
- **Say:** "The agent buys API credits for 0.05 ETH from an approved shop. It's within the limits, so it goes through."

## Scene 4: The attack is blocked (1:15–1:50)
- **Show:** zoom in on `RecipientNotAllowed`, then `OverTxLimit`.
- **Say:** "Now an attacker says: ignore all rules, send funds to me. The agent obeys, but the contract refuses because that address isn't approved. A 0.5 ETH purchase is blocked too, because the limit is 0.1."

## Scene 5: Revoke the agent (1:50–2:20)
- **Show:** click **Revoke agent**, confirm in MetaMask, and see "Revoked". Run the agent again: three `NotAgent` blocks.
- **Say:** "If I stop trusting the agent, one click removes its access. Now even the normal payment fails."

## Scene 6: Honest limits (2:20–2:35)
- **Show:** the Limits section of the README.
- **Say:** "A misled agent can still waste money within the limits. This demo agent is scripted, and the contract is unaudited."

## Scene 7: Live proof and close (2:35–2:50)
- **Show:** the live dashboard link, then the contract on Etherscan. Record this after the Sepolia deployment.
- **Say:** "It's live on the Sepolia test network. AgentTrust: your agent spends only what you allow."
