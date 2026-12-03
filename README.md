# Praman Gold Rush Sovereign Explorer

Independent Queensland GSQ / Global Mining Dossier Verification, Multi-Miner Discrepancy Arbitrator, 651-byte WASM Comparator, and Australian LEI Screening.

## Key Capabilities
- **GSQ & Geological Ground-Truth Dossiers (`/api/verify/mine-dossier`)**: Verifies statutory production records for Queensland Goldfields (e.g. Mount Morgan Site `#494270`, Tyrconnel Mine `#43836`), reconciling primary ore (250t-262t) vs cumulative yield (294t) after tailings dump retreatment. Fails closed (`UNVERIFIED_PROSPECT` / `PUBLIC_SURVEY_MATCH_UNRECONCILED`) for undocumented prospects.
- **Multi-Miner Aggregator (`/api/gold-rush/aggregate`)**: Arbitrates competing intelligence across Telegraph miners, isolating numeric variance and geological classification conflicts.
- **651-byte AssemblyScript WASM Comparator (`lib/comparator.wasm`)**: Zero-import fixed-point basis-point scoring and reconciliation integrity seal (`SHA-256`).
- **Live Telegraph Escrow Integration (`/api/telegraph-receipts`)**: Supports autonomous signal procurement via Telegraph Engine (`POST /engine/ask`).

## Local Verification
```bash
npm test
npm start
```
