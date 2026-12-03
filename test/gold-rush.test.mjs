import assert from 'node:assert/strict';
import test from 'node:test';
import { verifyMineDossierStandalone, aggregateGoldRushStandalone } from '../lib/gold-rush-service.mjs';

test('Mount Morgan GSQ Site 494270 reconciles 250t-294t with 10,000 bps WASM score', async () => {
  const d = await verifyMineDossierStandalone({ siteNo: '494270' });
  assert.equal(d.ok, true);
  assert.equal(d.verified, true);
  assert.equal(d.auditStatus, 'PRAMAN_VERIFIED');
  assert.equal(d.audit.wasmScoreBps, 10000);
  assert.match(d.attestation.seal, /^0x[a-f0-9]{64}$/);
});

test('Tyrconnel Mine GSQ Site 43836 resolves Hodgkinson Reef record accurately', async () => {
  const d = await verifyMineDossierStandalone({ siteNo: '43836' });
  assert.equal(d.verified, true);
  assert.match(d.siteName, /Tyrconnel/i);
  assert.equal(d.audit.wasmScoreBps, 10000);
});

test('Unknown prospect fails closed cleanly instead of fabricating production', async () => {
  const d = await verifyMineDossierStandalone({ siteNo: 'NONEXISTENT_SITE_999999' });
  assert.equal(d.verified, false);
  assert.ok(['UNVERIFIED_PROSPECT', 'PUBLIC_SURVEY_MATCH_UNRECONCILED'].includes(d.verdict));
});

test('Multi-miner Gold Rush arbitrator detects synthetic outlier', async () => {
  const agg = await aggregateGoldRushStandalone({ site: 'Mount Morgan Mine', includeControl: true });
  assert.equal(agg.ok, true);
  assert.ok(agg.discrepancies.length >= 1);
});
