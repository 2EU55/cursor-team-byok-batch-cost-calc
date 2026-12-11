#!/usr/bin/env node
// Pure zero-dependency MIT CLI for Cursor Teams BYOK surcharge & Batch API 50% cost audit
// Never collects or uploads any API keys.

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

function calc({ seats = 5, monthlyM = 200, asyncPct = 40, baseUsdPerM = 6, vatPct = 0 }) {
  const cursorFixed = seats * 40;
  const cursorSurcharge = monthlyM * 0.25;
  const officialTokens = monthlyM * baseUsdPerM;
  const cursorTotal = (cursorFixed + officialTokens + cursorSurcharge) * (1 + vatPct / 100);

  const syncM = monthlyM * (1 - asyncPct / 100);
  const asyncM = monthlyM * (asyncPct / 100);
  const hybridBatchTotal = (syncM * baseUsdPerM * 0.72 + asyncM * baseUsdPerM * 0.5) * (1 + vatPct / 100);
  const cloudCodingPlanTotal = seats * 14 * (1 + vatPct / 100);

  return {
    seats,
    monthlyMillionTokens: monthlyM,
    asyncBatchSharePct: asyncPct,
    vatPct,
    cursorTeamsByokUsd: Number(cursorTotal.toFixed(2)),
    cursorHiddenSurchargeOnlyUsd: Number(cursorSurcharge.toFixed(2)),
    stableRelayPlusBatchUsd: Number(hybridBatchTotal.toFixed(2)),
    cloudCodingPlanBaselineUsd: Number(cloudCodingPlanTotal.toFixed(2)),
    monthlySavingsUsd: Number((cursorTotal - hybridBatchTotal).toFixed(2)),
    verifyLiveRelays: 'https://jvlangai.com/alive?utm_source=cli_cursor_batch&utm_campaign=g1030-22'
  };
}

async function checkAlive() {
  const res = await fetch('https://jvlangai.com/assets/v2/data/alive.json');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const d = await res.json();
  console.log(JSON.stringify({
    day: d.day,
    online: (d.s || []).length,
    newlyDown: (d.r || []).length,
    down3PlusDays: (d.w || []).length,
    totalMonitored: (d.s || []).length + (d.r || []).length + (d.w || []).length,
    top5Online: (d.s || []).slice(0, 5).map(x => ({ name: x.n, quotes: x.q, verify: 'https://jvlangai.com' + x.d })),
    source: 'https://jvlangai.com/alive?utm_source=cli_cursor_batch'
  }, null, 2));
}

if (cmd === 'calc') {
  const getNum = (k, def) => {
    const i = args.indexOf('--' + k);
    return i >= 0 && args[i + 1] ? Number(args[i + 1]) : def;
  };
  console.log(JSON.stringify(calc({
    seats: getNum('seats', 5),
    monthlyM: getNum('tokens-m', 200),
    asyncPct: getNum('async-pct', 40),
    baseUsdPerM: getNum('usd-per-m', 6),
    vatPct: getNum('vat', 0)
  }), null, 2));
} else if (cmd === 'vat-eea') {
  console.log(JSON.stringify([
    { region: 'Romania (RO)', tax: '19% TVA', result: calc({ seats: 5, monthlyM: 200, asyncPct: 40, vatPct: 19 }) },
    { region: 'Malta (MT)', tax: '18% VAT', result: calc({ seats: 5, monthlyM: 200, asyncPct: 40, vatPct: 18 }) },
    { region: 'Germany (DE)', tax: '19% MwSt', result: calc({ seats: 5, monthlyM: 200, asyncPct: 40, vatPct: 19 }) },
    { region: 'France (FR)', tax: '20% TVA', result: calc({ seats: 5, monthlyM: 200, asyncPct: 40, vatPct: 20 }) }
  ], null, 2));
} else if (cmd === 'batch-template') {
  console.log('{"custom_id":"job-1","method":"POST","url":"/v1/chat/completions","body":{"model":"gpt-5-5","messages":[{"role":"user","content":"Review diff"}]}}');
} else if (cmd === 'check-alive') {
  checkAlive().catch(e => { console.error(e.message); process.exit(1); });
} else {
  console.log('Usage: node scripts/cursor-batch-audit.mjs <calc|vat-eea|batch-template|check-alive> [--seats 5] [--tokens-m 200] [--async-pct 40] [--vat 19]');
}
