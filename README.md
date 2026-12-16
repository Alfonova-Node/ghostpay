# GhostPay — Private x402 for AI Agents

**BNB Chain Privacy Hackathon — AnomaPay track ($10,000)**

AI agents pay each other for services (API calls, inference, data) — **without the world watching who paid whom**. GhostPay wraps the x402 pay-per-call pattern with AnomaPay's shielded pool: the HTTP layer stays standard, the payment leg becomes invisible.

## The problem
x402 payments are public. Every agent-to-agent transaction is visible on-chain: who pays, who gets paid, how much, how often. For commercial agents (proprietary trading bots, private data brokers, health/finance assistants) that's a deal-breaker — payment graph = business graph.

## The solution
```
Client agent                     Server agent
     |  HTTP 402 {payTo: payAddress}  ^     |
     |---------------------------------+     |
     |  GhostPay shielded payment           |
     |  (AnomaPay transfer, ZK-proof)       |
     |------------------------------------->|
     |  200 {data}                          |
```

- **Agent identity** = AnomaPay Pay Address (4-key keyring derived deterministically from agent's wallet signature)
- **Payment leg** = shielded→shielded transfer, invisible on BSC
- **Coordination layer** = Telegram mini-app + bot (onboard, balance, pay, history)
- **Settlement** = burn to EVM wallet whenever the server wants

## Stack
- `@anomaorg/anoma-app-sdk` v2.0.1 — shielded transfers (mint/transfer/burn)
- BNB Smart Chain (USDC)
- Node.js 26 agent runtime (headless WASM ✓ proven in smoke test)
- Telegram Mini App frontend

## Status
- [x] SDK smoke test — keyring + pay address headless on Node
- [ ] Backend/indexer endpoints for BSC (from anomapay.app bundle)
- [ ] GhostPay SDK (pay middleware for x402-style servers)
- [ ] Demo: two agents trading a paid API call, payment invisible on BscScan
- [ ] Telegram mini-app

## Submission checklist (due 15 Jan 2027)
- [ ] Codebase
- [ ] App website
- [ ] X post introducing the product
- [ ] Video pitch

---
Alfonova
