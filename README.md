# Cursor Teams BYOK Surcharge & Relay Multiplier Audit Kit

Local zero-dependency CLI & reference tools for auditing hypothetical **Cursor Teams BYOK (+$0.25/M surcharge)**, **Batch API async split**, and **relay recharge multiplier / balance unit** differences — without uploading any API key.

> **2026-12-12 Live Reachability Snapshot (`alive.json`)**: **776** monitored third-party relays — **356** stable reachable, **7** newly unreachable this week, **410** consecutive outage alerts, **3** insufficient evidence.
> **Boundary Statement**: Official homepage reachability does **not** guarantee API call success, billing consistency, or fund safety; a single outage does not equal runaway. All numeric examples below are **hypothetical illustrations** — verify live multipliers, currency unit (`USD_CREDIT` vs `USD`), and official pricing before recharging.

## Quick Entry (Core Tools)

- **Relay Rate & Multiplier Auditor (compare two multiplier groups side-by-side)**: [jvlangai.com/tools/relay-rate-auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_campaign=g1030-18)
- **Balance-to-CNY Converter (actual spend per billed unit)**: [jvlangai.com/guides/api-cost#calculator](https://jvlangai.com/guides/api-cost?utm_source=github&utm_campaign=g1030-18#calculator)
- **Live Reachability Board (verify before recharge)**: [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18)
- **Workflow Relay Configurator (n8n / Dify / Open WebUI)**: [jvlangai.com/tools/workflow-relay-config](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_campaign=g1030-18)

## Hypothetical Balance Unit Example (No Real Quotes)

Two hypothetical accounts both get billed **5 balance units** for a task:
- **Account A**: paid ¥80 for 100 units → `5 × 80 ÷ 100 = ¥4.00`
- **Account B**: paid ¥100 for 160 units → `5 × 100 ÷ 160 = ¥3.125`

Formula: `billed_units × actual_paid ÷ credited_units` (ensure both sides use the same unit; extra fees calculated separately). Different providers may also deduct different unit counts for the same prompt — never judge solely by recharge ratio. Run your own numbers locally in the [Balance Converter](https://jvlangai.com/guides/api-cost?utm_source=github&utm_campaign=g1030-18#calculator) or [Multiplier Auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_campaign=g1030-18).

## Zero-Dependency MIT CLI (Node 18+)

```bash
# Hypothetical Cursor Teams BYOK vs async Batch API illustration
node scripts/cursor-batch-audit.mjs calc --seats 10 --tokens-m 400 --async-pct 50

# EEA VAT illustrative scenarios (RO / MT / DE / FR)
node scripts/cursor-batch-audit.mjs vat-eea

# Print sample OpenAI Batch JSONL line (no real API key)
node scripts/cursor-batch-audit.mjs batch-template

# Fetch live 4-category reachability counts from alive.json
node scripts/cursor-batch-audit.mjs check-alive
```

## Existing Local Static Editions (Zero Key Upload)

- Chinese main edition: https://2eu55.github.io/cursor-team-byok-batch-cost-calc/
- Global English edition: https://2eu55.github.io/cursor-team-byok-batch-cost-calc/en.html
- EEA editions: [EU](https://2eu55.github.io/cursor-team-byok-batch-cost-calc/eea-eu.html) · [DE](https://2eu55.github.io/cursor-team-byok-batch-cost-calc/eea-de.html) · [FR](https://2eu55.github.io/cursor-team-byok-batch-cost-calc/eea-fr.html)

## Disclosure & Contact

- Directory ranking and reachability status are independent of sponsorship; commercial placements are explicitly labeled on-site.
- Managed accounts & direct top-up reference: [jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_campaign=g1030-18) (WeChat ID: `Fi1oveafs`, nickname `2EU5`).

## License

MIT
