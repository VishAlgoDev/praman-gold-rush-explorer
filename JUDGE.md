# JUDGE Verification Guide — Praman Gold Rush Sovereign Explorer

1. Run unit tests: `npm test` (4/4 deterministic tests: Mount Morgan #494270 10,000 bps WASM score, Tyrconnel #43836, fail-closed unknown prospect, multi-miner outlier catch).
2. Live Health Check: `GET /api/health` -> verifies `wasmEngine: true` and Escrow key readiness.
3. Dossier Audit: `GET /api/verify/mine-dossier?siteNo=494270` -> returns `auditStatus: "PRAMAN_VERIFIED"`, `wasmScoreBps: 10000`, `attestation.seal`.
4. Live Telegraph Escrow Signal Proof: `GET /api/telegraph-receipts` -> inspects recorded `MINING_INTELLIGENCE_GENERAL` paid Telegraph Escrow receipts.
