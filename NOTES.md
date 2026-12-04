# Notes — The Headline From Crypto's Last Day

- **Slug / Pool ID:** `u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c`
- **Repo name for badges:** `the-headline-from-crypto-s-last-day`
- **Deadline:** 2026-12-05T14:25:00Z (UTC) — 21:25 Bangkok (UTC+7), 2026-12-05
- **Pot:** $2
- **Paid places:** 3
- **Entry fee:** null — verified at the requirements endpoint by the coordinator

## Brief (verbatim)

> Write the newspaper headline from crypto's last day. One line only. The funniest, sharpest headline wins.

## Judge criteria

- Funny — the headline has to land as a joke, not just a summary.
- Sharp — concise, cutting, memorable wording.
- Those two are the only criteria named in the brief.

## 雷区 / Constraints

- Exactly ONE line — no second line, no exceptions.
- It must read as a newspaper headline (broadsheet voice).
- Funny + sharp are the only criteria.
- No explanation, no second line, no body text in the entry itself.

## Entry

```
LAST BLOCK MINED: Crypto Finally Reaches Consensus, Price Agreed Unanimously at $0
```

## Compliance checklist

- [x] One line only ✓
- [x] Newspaper-headline voice (broadsheet) ✓
- [x] Premise = crypto's last day ✓
- [x] Joke lands on 'consensus' + agreed $0 ✓
- [x] Entry fee null verified at requirements endpoint (coordinator)

## Format measurements

- Entry file size: 83 bytes total
- Headline characters: 82 visible characters + 1 trailing newline = 83 bytes
- Line count: 1 (exactly one line, as the brief requires)
- Entry text: `LAST BLOCK MINED: Crypto Finally Reaches Consensus, Price Agreed Unanimously at $0`

## Real-run results

- Test setup: copied ONLY `main.ts` + `entry.txt` into fresh clean dir `/tmp/realrun-headline/`
- Runtime used: Node v24.22.1 (runner written for Node 22; ran cleanly)
- Run 1: `node main.ts > out1.bin` → exit=0
- Run 2: `node main.ts > out2.bin` → exit=0
- `cmp out1.bin out2.bin` → identical (deterministic across runs) ✓
- `cmp out1.bin entry.txt` → identical (stdout byte-identical to entry.txt) ✓
- Checklist: complete — all items ticked above ✓
