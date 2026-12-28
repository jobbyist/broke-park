# BROKE PARK trailer — production log

Last synced: 2026-12-28 (S07 approved · Batch 3 paused before S08)

## Kling 4.0 half-price video slots

| Metric | Count |
|--------|------:|
| Promotional pool (initial) | 10 |
| Used (Batch 1: S04–S06) | 3 |
| Used (Batch 2: S01, S02, S03 pass 1, S03 pass 2) | 4 |
| Used (Batch 3: S07 pass 1) | 1 |
| **Remaining** | **2** |

## ElevenLabs account (Starter)

| | |
|--|--|
| Plan | **Starter** |
| Credits before S07 (user) | **4,487** |
| **Credits after S07** | *(check ElevenLabs usage page — `account_get_usage` MCP failed at log sync)* |
| S07 charged run | **4 s** / 720p / Kling 4.0 on `7UibphzJWUgfqxodqc2L` |

**Rate limit (user):** 23-hour rolling generation cap (~42 runs/hour gradual refill). Factor in before S08–S10.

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
| S03 Bra G | **Approved** | `renders/batch_2/S03_pass2.mp4` | `odNUHIrL9Ed9wECUIH0w` | `GggTiIHIqM11035gBPG3` | 1280×720 · **mute baked AAC** in edit |

Flow: `I3nqSRT3ZzEuWaAPyqHr` — **BROKE PARK trailer, Batch 2**

## Batch 3 — in progress (S07 done)

| Shot | Status | Local render | Generation ID | Session | Half-price slots remaining |
|------|--------|--------------|---------------|---------|---------------------------:|
| S07 General & Mbali | **Approved** | `renders/batch_3/S07_pass1.mp4` | `7UibphzJWUgfqxodqc2L` | `tcTw5EvGPfUUL46hlPoy` | **2** |
| S08 Kyle / Jessica / Professor | not started | | | | |
| S09 Alley chase | not started | | | | |
| S10 Rooftop | not started | | | | |

Flow: `GFbIhKvR0vvalglYeFs4` — **BROKE PARK trailer, Batch 3** (node `gRdS3Ae5jHbnXpkyad1M`)

### S07 (locked)

- **Rendered:** **4 s** · 720p · 16:9 · **1280×720** verified (`ffprobe` ~4.04 s).
- **Wiring:** `reference_images` — General → Mbali → `bg_taxi_rank` (asset IDs in `plan.md`).
- **Prompt timings (4 s pass):** Shot 1 **0–2 s**; Shot 2 **2–4 s** (flow text).
- **Edit:** **Mute baked AAC**; VO/lines from cue sheet (`Sizwe` + `Stacy`).
- **Approval:** User sign-off 2026-12-28 — General/Mbali hard cut clean in browser.

### Production notes (approval & audio)

- **S04** (`trailer/renders/batch_1/S04_pass1.mp4`): **Final Approved** — **KEEP AUDIO** in master.
- **S01** (`trailer/renders/batch_2/S01_pass1.mp4`): **Approved (Placeholder)** — retake with Toyota Quantum / Siyaya minibus.
- **S03** (`trailer/renders/batch_2/S03_pass2.mp4`): **Approved** — mute baked AAC; dialogue from cue sheet.
- **S07** (`trailer/renders/batch_3/S07_pass1.mp4`): **Approved** — mute baked AAC; dialogue from cue sheet.

**Next:** Pause — decide plan for **S08, S09, S10** (credits, duration, rate limit).