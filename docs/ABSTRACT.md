# AgentTrust: on-chain spending permissions for AI agents

AI agents are starting to make payments for people, but giving an agent a wallet key gives it
everything in the wallet. An agent can be misled by a malicious instruction hidden in content it
reads, and a rule written in its prompt can be overridden the same way.

AgentTrust moves the spending rules out of the agent and into a smart contract. The user's funds sit in
an AgentWallet contract. The agent has its own key, which can only request payments, and the contract
checks every request against rules set by the owner: approved recipients, a per-payment limit, a daily
limit and an expiry date. The owner can revoke the agent with one transaction. Because the contract
enforces the rules, they hold even if the agent is fully compromised.

The prototype has a Solidity contract with automated tests, a scripted agent and a web dashboard. In
the demo, a normal purchase succeeds, a prompt-injection-style request to an unapproved address is
rejected, and an oversized purchase is rejected. After the owner revokes the agent, every request fails.

AgentTrust limits damage rather than preventing every mistake: a misled agent can still waste money
with approved recipients, up to the limits. The demo agent is scripted so that results are repeatable,
and the contract is an unaudited prototype for test networks. Next steps are connecting a real AI agent,
supporting stablecoins and setting a separate limit for each recipient.

**Built with:** Solidity, Hardhat, ethers.js, JavaScript
