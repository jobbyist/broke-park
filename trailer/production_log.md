# BROKE PARK trailer — production log

Last synced: 2026-12-28 (Batch 3 · S07 blocked on Starter credits + rate limit)

## Kling 4.0 half-price video slots

| Metric | Count |
|--------|------:|
| Promotional pool (initial) | 10 |
| Used (Batch 1: S04–S06) | 3 |
| Used (Batch 2: S01, S02, S03 pass 1, S03 pass 2) | 4 |
| **Remaining** | **3** |

## ElevenLabs account (Starter)

| | |
|--|--|
| Plan | **Starter** |
| Credits remaining (user, 2026-12-28) | **4,487** |
| S07 node quote @ **5 s** / 720p / Kling 4.0 | **4,758** credits (**−271** short) |
| Prior agent estimate @ 6 s (MCP) | ~5,709 credits (not run) |

**Rate limit (user):** Suspected **23-hour rolling** generation cap; slots refill gradually (~**42 runs/hour**). If the UI refuses the run even after credits are sufficient, wait for the window before retrying S07.

**Half-price MCP video promos:** Earlier MCP estimate showed **0** discounted video slots left (full Kling price applies); pool above is the separate **10× Kling half-price** promotional tracker for this production.

## Batch 1 — completed

| Shot | Local render | Generation ID | Session | Notes |
|------|--------------|---------------|---------|-------|
| S04 Oga4 | `renders/batch_1/S04_pass1.mp4` | *(final file: user 4.0s Claude render with sound; not Kling `TJuxEtLbo58rLi9NU6Ub`)* | — | **Final Approved** · no hood · **KEEP AUDIO** (Oga4 dialogue + BG SFX) |
| S05 Skhathi | `renders/batch_1/S05_pass1.mp4` | `Y7SGf6EyQATAox7PloAW` | `I5IIqXesyxIXYdz33qC8` | Re-render 2026-12-28 |
| S06 Malo | `renders/batch_1/S06_pass1.mp4` | `Nk6nwyeUeK9XCWy3Ch2a` | `MKjwFWRPC5ZjAnrUFN6G` | Re-render 2026-12-28 |

Flow: `UH6sUNuZfXMdw3E64gZr` — **BROKE PARK trailer, Batch 1**

## Background plates (Batch 2 / 3)

Flow: `kVy7zzOcBaSNoFdzsmgm` — **BROKE PARK trailer — backgrounds Batch 2**

| File | Generation ID | Scene |
|------|---------------|-------|
| `backgrounds/bg_spaza.png` | `p0JVSxwUC6ARUGv89DSC` | Spaza front |
| `backgrounds/bg_taxi_rank.png` | `7hLayM263M3wFidvGjYW` | Taxi rank |
| `backgrounds/bg_suburb.png` | `rHEYtkgMicowre2qURRC` | Suburban estate street |
| `backgrounds/bg_corner.png` | `a5E2GxBkT9AQeqiwWtNE` | Township corner |
| `backgrounds/bg_alley.png` | `XnvpOCVK9LcYUkc6zTt8` | Narrow alley |
| `backgrounds/bg_rooftop_dusk.png` | `Dt15LfDIx9n4zf2hqDOM` | Rooftop dusk / skyline |

## Batch 2 — **completed**

| Shot | Status | Local render | Generation ID | Session | Notes |
|------|--------|--------------|---------------|---------|-------|
| S01 Minibus taxi | **Approved (Placeholder)** | `renders/batch_2/S01_pass1.mp4` | `NqcoDB6YwkDoQcSllEBk` | `AqaWBRvmVrMSnXRvMB16` | Flag: final retake needs real SA minibus taxi |
| S02 Mama Thandi | **Approved** | *(repo pending)* `renders/batch_2/S02_pass1.mp4` | `Ggan6iFjFVkRBWbCW7nh` | `eVDP5W58ijvbPdAvr4M9` | 1280×720 · `reference_images` wiring |
| S03 Bra G | **Approved** | `renders/batch_2/S03_pass2.mp4` | `odNUHIrL9Ed9wECUIH0w` | `GggTiIHIqM11035gBPG3` | 1280×720 · **mute baked AAC** in edit · rejected pass 1 `OpMMzKlMrEDAdXG9cMEw` (684×1372) deleted |

Flow: `I3nqSRT3ZzEuWaAPyqHr` — **BROKE PARK trailer, Batch 2**

**Half-price slots after Batch 2:** **3**

## Batch 3 — in progress

| Shot | Status | Local render | Generation ID | Half-price slots remaining |
|------|--------|--------------|---------------|---------------------------:|
| S07 General & Mbali | **blocked** (credits + possible rate limit) | | | **3** |

Flow: `GFbIhKvR0vvalglYeFs4` — **BROKE PARK trailer, Batch 3** (node `gRdS3Ae5jHbnXpkyad1M`)

**S07 wiring:** `sheet_general` (`iTXmZWMz5tymWPNBr0FM`) → `@Image1`, `sheet_mbali` (`8FxLsphSWNVAAGXpiDoA`) → `@Image2`, `bg_taxi_rank` (`xG1GYZRJaduvHbKqaTWd`) → `@Image3` · **5 s** (prompt Shot 2 **3→5 s**) · 720p · 16:9 · `reference_images` only.

**Blocked (2026-12-28):** Node UI quotes **4,758** credits; balance **4,487**. Need **≥271** more credits **or** a shorter duration pass (e.g. **4 s**) once re-estimated under balance. [Upgrade / credits](https://elevenlabs.io/app/subscription?utm_source=mcp&utm_medium=account_get_usage&utm_campaign=mcp_subscription&utm_content=cursor&mode=switchWorkspace&oobCode=d09cdbaec1334fdda802b7883dd3d37b). Cloud-agent ElevenLabs MCP auth also failed this session — runs must be from the [flow canvas](https://elevenlabs.io/app/flows/GFbIhKvR0vvalglYeFs4) until Integrations are fixed.

**When unblocked:** Run `gRdS3Ae5jHbnXpkyad1M` → save `renders/batch_3/S07_pass1.mp4` → confirm 1280×720 → log credits charged & balance → **2** half-price slots left.

### Production notes (approval & audio)

- **S04** (`trailer/renders/batch_1/S04_pass1.mp4`): **Final Approved** — **KEEP AUDIO** in master.
- **S01** (`trailer/renders/batch_2/S01_pass1.mp4`): **Approved (Placeholder)** — timing/credits only; retake with Toyota Quantum / Siyaya minibus.
- **S03** (`trailer/renders/batch_2/S03_pass2.mp4`): **Approved** — Kling baked AAC must be **muted**; dialogue from ElevenLabs cue sheet only.

**Next:** S07 pass 1 — await visual review before S08.