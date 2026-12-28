# BROKE PARK — Official trailer (Kling 4.0)

## Global video settings

| Setting | Value |
|--------|--------|
| Model | `kling-4` |
| Resolution | `720p` |
| Aspect | `16:9` (master); keep action in **middle third** for `9:16` crops |
| Duration | `5` s per shot |
| Audio | Silent / no generated audio |
| ElevenLabs flow (Batch 1) | `UH6sUNuZfXMdw3E64gZr` |
| ElevenLabs flow (backgrounds B2/B3) | `kVy7zzOcBaSNoFdzsmgm` |
| ElevenLabs flow (Batch 2 video) | `I3nqSRT3ZzEuWaAPyqHr` — **BROKE PARK trailer, Batch 2** |

### Mandatory style lock (append verbatim to every shot prompt)

```text
Clean 2D anime cel, bold ink outlines, crisp two-tone cel shading, adult proportions. Low amber sunset light falls on the characters and matches the background. Faces, hair and outfits exactly as the reference images. No 3D CGI, no plastic smoothing, no morphing hands, no logos, no on-screen text.
```

## Registered library assets (ElevenLabs `content_asset_id`)

| Name | Asset ID | Repo file (if any) |
|------|----------|-------------------|
| street background | `5Cn6A7pmbJmlzrg90SWQ` | *(hero plate; cast flow gen `IpHslZYUhp2g0x7r3Yu9`)* |
| park background | `FAwy4uWYQa5uwy1730It` | |
| oga4 sheet | `ErdCIuhXrV7FhKQV10tA` | |
| skhathi sheet | `zwLclVZfXzKDUeZgXGxd` | |
| malo sheet | `za5q8gwLuiygn01RVi9r` | |
| ref_mamathandi | `3Wtor7dLbyg1LtiW7fel` | |
| ref_brag | `7cKyKKRyRpW2saDBCf2V` | |
| bg_spaza (library) | `9hNVTA77PsO8RieA0KW1` | `backgrounds/bg_spaza.png` (B2 regen `p0JVSxwUC6ARUGv89DSC`) |
| bg_taxi_rank (library) | `xG1GYZRJaduvHbKqaTWd` | `backgrounds/bg_taxi_rank.png` (`7hLayM263M3wFidvGjYW`) |
| bg_suburb (library) | `zRAAaE8D5XhRTpYzcwyt` | `backgrounds/bg_suburb.png` (`rHEYtkgMicowre2qURRC`) |
| bg_corner (library) | `fQmYjQgNifnjyOQfCNgg` | `backgrounds/bg_corner.png` (`a5E2GxBkT9AQeqiwWtNE`) |
| bg_alley (library) | `QE9RuS33dmgkVxztQzBE` | `backgrounds/bg_alley.png` (`XnvpOCVK9LcYUkc6zTt8`) |
| bg_rooftop_dusk (library) | `YmH4L7z0sMcw4VYNqJmv` | `backgrounds/bg_rooftop_dusk.png` (`Dt15LfDIx9n4zf2hqDOM`) |

Cel sheets not yet in library (wire via `generation_id` until saved): Mama Thandi `6rAlVc0FqQShtVX3od2S`, Bra G `Ht5c0HIG6EuN1Xyr6gRc`.

## Shot list

### Batch 1 — The trio (`renders/batch_1/`)

| Shot | Character refs (@Image order) | Background | Prompt |
|------|------------------------------|------------|--------|
| **S04** | `@Image1` oga4 sheet · `@Image2` street | `5Cn6A7pmbJmlzrg90SWQ` | Medium shot, quick push in that stops on the point. The man from @Image1 stands in the street from @Image2, rolls one shoulder, smirks and points straight at the lens. The gold chain bounces, the crossbody stays put. Low golden sun behind him, just past his left shoulder. *[style lock]* |
| **S05** | `@Image1` skhathi sheet · `@Image2` park | `FAwy4uWYQa5uwy1730It` | Medium close-up, quarter orbit ending in front of the lens. The person with locs from @Image1 stands in the park from @Image2, lifts the small black camera hanging from the neck strap, closes one eye and slowly turns the focus ring, dead serious. Locs and camera strap sway. Sun flares across the lens at the end. *[style lock]* |
| **S06** | `@Image1` malo sheet · `@Image2` park | `FAwy4uWYQa5uwy1730It` | Medium shot, slow slide right. The man in the beanie from @Image1 leans on a rusted fence in the park from @Image2, exhales long, then slowly shakes his head once. Deadpan face, mouth closed. Low sun from the left, fence shadows across the tracksuit. *[style lock]* |

### Batch 2 — Opening beats (`renders/batch_2/`)

| Shot | Character refs (@Image order) | Background | Prompt |
|------|------------------------------|------------|--------|
| **S01** | `@Image1` street background only | `5Cn6A7pmbJmlzrg90SWQ` | Low camera, fast whip pan left to right. A white minibus taxi races through the street from @Image1, dust kicking up behind it. Overhead wires sway, a spaza shop stands in silhouette. Low orange sun behind. The taxi exits frame right and the dust settles. *[style lock]* |
| **S02** | `@Image1` Mama Thandi cel sheet · `@Image2` spaza plate | `p0JVSxwUC6ARUGv89DSC` / `bg_spaza.png` | Medium shot, slow push in. The woman from @Image1 stands on the stoop of the spaza from @Image2, arms folded across her apron, chin lifted, staring down the road. Headwrap and hoops catch the low sun. She holds still; one slow blink. *[style lock]* |
| **S03** | `@Image1` Bra G cel sheet · `@Image2` suburb plate | `rHEYtkgMicowre2qURRC` / `bg_suburb.png` | Medium-wide, subtle push in. The man from @Image1 unfolds from the driver door of a black sedan on the suburban street from @Image2, one polished shoe on the tar, long coat swinging, hands loosely clasped. Door stays open. Low amber sun glints off the chains. *[style lock]* |

### Batch 3 — Neighbours, chase, rooftop (planned)

Aligns with site chapters: neighbour montage, alley chase, rooftop trio. Uses `bg_corner`, `bg_alley`, `bg_rooftop_dusk` and remaining cast sheets.

## Kling 4.0 half-price slots

Promotional pool tracked in `production_log.md` (**7** slots remaining before Batch 2 S01).