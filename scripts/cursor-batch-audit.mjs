#!/usr/bin/env node
// Pure zero-dependency MIT CLI for hypothetical Cursor Teams BYOK surcharge & Batch API cost illustration.
// Never collects or uploads any API keys.

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

const BOUNDARY_NOTE = 'Official homepage reachability does not guarantee API call success, billing consistency, or fund safety; a single outage does not equal runaway.';
const ALIVE_URL = 'https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18';
const AUDITOR_URL = 'https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_campaign=g1030-18';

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
    note: 'Hypothetical illustration using caller-supplied parameters; verify live multipliers and official pricing separately.',
    seats,
    monthlyMillionTokens: monthlyM,
    asyncBatchSharePct: asyncPct,
    vatPct,
    cursorTeamsByokUsd: Number(cursorTotal.toFixed(2)),
    cursorHiddenSurchargeOnlyUsd: Number(cursorSurcharge.toFixed(2)),
    illustrativeRelayPlusBatchUsd: Number(hybridBatchTotal.toFixed(2)),
    illustrativeCodingPlanUsd: Number(cloudCodingPlanTotal.toFixed(2)),
    illustrativeDeltaUsd: Number((cursorTotal - hybridBatchTotal).toFixed(2)),
    rateAuditorTool: AUDITOR_URL,
    verifyLiveRelays: ALIVE_URL,
    boundaryNote: BOUNDARY_NOTE
  };
}

async function checkAlive() {
  const res = await fetch('https://jvlangai.com/assets/v2/data/alive.json');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const d = await res.json();
  const s = (d.s || []).length;
  const r = (d.r || []).length;
  const w = (d.w || []).length;
  const u = (d.u || []).length;
  console.log(JSON.stringify({
    day: d.day,
    stable: s,
    recentDown: r,
    consecutiveDownAlert: w,
    insufficientEvidence: u,
    totalMonitored: s + r + w + u,
    sampleStableRelays: (d.s || []).slice(0, 5).map(x => ({ name: x.n, quotes: x.q, detail: 'https://jvlangai.com' + x.d })),
    source: ALIVE_URL,
    boundaryNote: BOUNDARY_NOTE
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
  console.log('{"custom_id":"job-1","method":"POST","url":"/v1/chat/completions","body":{"model":"<your-model-id>","messages":[{"role":"user","content":"Review diff"}]}}');
} else if (cmd === 'check-alive') {
  checkAlive().catch(e => { console.error(e.message); process.exit(1); });
} else {
  console.log('Usage: node scripts/cursor-batch-audit.mjs <calc|vat-eea|batch-template|check-alive> [--seats 5] [--tokens-m 200] [--async-pct 40] [--vat 19]');
}
