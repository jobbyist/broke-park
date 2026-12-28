# BROKE PARK — Official trailer (Kling 4.0)

## Global video settings

| Setting | Value |
|--------|--------|
| Model | `kling-4` |
| Resolution | `720p` (`1280×720`) |
| Aspect | `16:9` (master); keep primary action in **middle third** for `9:16` social crops |
| Audio (video renders) | Silent / no generated audio on master (except S04 keeper) |
| ElevenLabs flow (Batch 1) | `UH6sUNuZfXMdw3E64gZr` |
| ElevenLabs flow (backgrounds B2/B3) | `kVy7zzOcBaSNoFdzsmgm` |
| ElevenLabs flow (Batch 2 video) | `I3nqSRT3ZzEuWaAPyqHr` — **BROKE PARK trailer, Batch 2** |
| ElevenLabs flow (Batch 3 video) | `GFbIhKvR0vvalglYeFs4` — **BROKE PARK trailer, Batch 3** |

### Wiring rule (Batch 2 & 3)

Always drive Kling via **`reference_images`** in strict `@Image1`, `@Image2`, … order. Never use `start_frame` / `end_frame` for cast shots. Never use group cast art.

### Mandatory style lock (append verbatim to every shot prompt)

```text
Clean 2D anime cel, bold ink outlines, crisp two-tone cel shading, adult proportions. Low amber sunset light falls on the characters and matches the background. Faces, hair and outfits exactly as the reference images. No 3D CGI, no plastic smoothing, no morphing hands, no logos, no on-screen text.
```

## Registered library assets (ElevenLabs `content_asset_id`)

| Name | Asset ID | Repo file (if any) |
|------|----------|-------------------|
| street background | `5Cn6A7pmbJmlzrg90SWQ` | *(hero plate)* |
| park background | `FAwy4uWYQa5uwy1730It` | |
| oga4 sheet | `ErdCIuhXrV7FhKQV10tA` | `sheet_oga4` |
| skhathi sheet | `zwLclVZfXzKDUeZgXGxd` | `sheet_skhathi` |
| malo sheet | `za5q8gwLuiygn01RVi9r` | `sheet_malo` |
| ref_mamathandi | `3Wtor7dLbyg1LtiW7fel` | Mama Thandi (library) |
| mama_thandi (flow B2) | `ibIB6ypgW1xfjojaUbVw` | wired on S02 |
| ref_brag | `7cKyKKRyRpW2saDBCf2V` | |
| sheet_bra_g (gen) | `Ht5c0HIG6EuN1Xyr6gRc` | wired on S03 |
| sheet_general / ref_general | `iTXmZWMz5tymWPNBr0FM` | `ref_general` |
| sheet_mbali / ref_mbali | `8FxLsphSWNVAAGXpiDoA` | `ref_mbali` |
| cel-mbali | `L3VGCI32VTqrrcjzfK2l` | alternate Mbali ref |
| ref_kyle | `H8p8a4Y5o9fj6YhvkLlU` | `sheet_kyle` |
| bg_spaza (library) | `9hNVTA77PsO8RieA0KW1` | `backgrounds/bg_spaza.png` (`p0JVSxwUC6ARUGv89DSC`) |
| bg_taxi_rank (library) | `xG1GYZRJaduvHbKqaTWd` | `backgrounds/bg_taxi_rank.png` (`7hLayM263M3wFidvGjYW`) |
| bg_suburb (library) | `zRAAaE8D5XhRTpYzcwyt` | `backgrounds/bg_suburb.png` |
| bg_corner (library) | `fQmYjQgNifnjyOQfCNgg` | `backgrounds/bg_corner.png` |
| bg_alley (library) | `QE9RuS33dmgkVxztQzBE` | `backgrounds/bg_alley.png` |
| bg_rooftop_dusk (library) | `YmH4L7z0sMcw4VYNqJmv` | `backgrounds/bg_rooftop_dusk.png` |

Cel sheets not yet in library (wire via `generation_id` until saved): Mama Thandi `6rAlVc0FqQShtVX3od2S`, Bra G `Ht5c0HIG6EuN1Xyr6gRc`.

## Shot list

### Batch 1 — The trio (`renders/batch_1/`)

| Shot | On screen | Rendered | Character refs (@Image order) | Background | Prompt |
|------|-----------|----------|--------------------------------|------------|--------|
| **S04** | 4.0 s | 4.0 s | `@Image1` oga4 · `@Image2` street | `5Cn6A7pmbJmlzrg90SWQ` | Medium shot, quick push in that stops on the point. The man from @Image1 stands in the street from @Image2, rolls one shoulder, smirks and points straight at the lens. The gold chain bounces, the crossbody stays put. Low golden sun behind him, just past his left shoulder. *[style lock]* |
| **S05** | 4.0 s | 5 s | `@Image1` skhathi · `@Image2` park | `FAwy4uWYQa5uwy1730It` | Medium close-up, quarter orbit ending in front of the lens. The person with locs from @Image1 stands in the park from @Image2, lifts the small black camera hanging from the neck strap, closes one eye and slowly turns the focus ring, dead serious. Locs and camera strap sway. Sun flares across the lens at the end. *[style lock]* |
| **S06** | 4.0 s | 5 s | `@Image1` malo · `@Image2` park | `FAwy4uWYQa5uwy1730It` | Medium shot, slow slide right. The man in the beanie from @Image1 leans on a rusted fence in the park from @Image2, exhales long, then slowly shakes his head once. Deadpan face, mouth closed. Low sun from the left, fence shadows across the tracksuit. *[style lock]* |

### Batch 2 — Opening beats (`renders/batch_2/`)

| Shot | On screen | Rendered | Character refs (@Image order) | Background | Prompt |
|------|-----------|----------|--------------------------------|------------|--------|
| **S01** | 4.0 s | 5 s | `@Image1` street only | `5Cn6A7pmbJmlzrg90SWQ` | Low camera, fast whip pan left to right. A white minibus taxi races through the street from @Image1, dust kicking up behind it. Overhead wires sway, a spaza shop stands in silhouette. Low orange sun behind. The taxi exits frame right and the dust settles. *[style lock]* |
| **S02** | 3.5 s | 5 s | `@Image1` Mama Thandi · `@Image2` spaza | `9hNVTA77PsO8RieA0KW1` / `bg_spaza.png` | Medium shot, slow push in. The woman from @Image1 stands arms crossed in front of the shop from @Image2. She lifts her chin, blinks slowly and taps one foot. Her hoop earrings swing. Sun from the left, dark shop doorway behind. *[style lock]* |
| **S03** | 4.5 s | 5 s | `@Image1` Bra G · `@Image2` suburb | `zRAAaE8D5XhRTpYzcwyt` / `bg_suburb.png` | Low angle, slow tilt from boots to face. The bald, bearded man from @Image1 steps out of a black luxury sedan onto the street from @Image2, straightens his coat and stops still. Chains catch the light. Hard rim light, face half in shadow. *[style lock]* |

### Batch 3 — Neighbours, chase, rooftop (`renders/batch_3/`)

**Rules for all Batch 3 shots:** Kling 4.0 (`kling-4`), `720p`, `16:9`, silent/no audio, primary action in the middle third for 9:16 crops. Wire inputs only via `reference_images` in order — never `start_frame`/`end_frame`, never group cast art.

| Shot | On screen | Rendered | References (@Image order) | Prompt | Fallback |
|------|-----------|----------|---------------------------|--------|----------|
| **S07** | 4.5 s, 2 cuts | **5 s** *(flow pass 1; was 6 s in brief)* | `@Image1` `sheet_general` · `@Image2` `sheet_mbali` · `@Image3` `bg_taxi_rank` | Two shots, one hard cut, dusty amber light in both. Shot 1, 0 to 3 s, handheld medium: the man from @Image1 paces on a tense phone call, free hand chopping the air, beside the taxi rank from @Image3. Shot 2, **3 to 5 s**, high selfie angle: the woman from @Image2 pops a hip and flicks her hair, long box braids swinging. *[style lock]* | Split into two 4 s clips; if braids smear, slow the hair flick. **Starter:** ~4,758 cr @ 5 s vs ~4,487 available — top up ~271 cr or try **4 s** render. |
| **S08** | 5.5 s, 3 cuts | 8 s | `@Image1` `sheet_kyle` · `@Image2` `sheet_jessica` · `@Image3` `sheet_the_professor` · `@Image4` `bg_suburb` · `@Image5` `bg_corner` | Three locked shots, two hard cuts. Shot 1, 0 to 2.6 s, medium: the man from @Image1 raps with clumsy hands beside a clean suburban car, street from @Image4. Shot 2, 2.6 to 5.2 s, low angle: the woman from @Image2, glasses on, shouts into a megaphone, fist rising, corner from @Image5. Shot 3, 5.2 to 8 s, close-up: the older man from @Image3 rants, waving a bottle, same corner. *[style lock]* | Split into three 4 s clips; if Jessica’s glasses drift, three-quarter face. |
| **S09** | 5.5 s, 3 cuts | 8 s | `@Image1` `sheet_oga4` · `@Image2` `sheet_skhathi` · `@Image3` `sheet_malo` · `@Image4` `bg_alley` | Three shots, two hard cuts, in the alley from @Image4. Lens flares, warm amber. Shot 1, 0 to 3 s, fast tracking from behind: the man from @Image1 dodges between people and washing lines. Shot 2, 3 to 5.5 s, side tracking: the person from @Image2 sprints with a camera held up, locs flying. Shot 3, 5.5 to 8 s, snap stop: the man from @Image3 throws both hands up. *[style lock]* | Clear crowd to frame edges; split into three 4 s clips if faces drift. |
| **S10** | 5.0 s | 6 s | `@Image1` `sheet_oga4` · `@Image2` `sheet_skhathi` · `@Image3` `sheet_malo` · `@Image4` `bg_rooftop_dusk` | Wide shot, slow crane up and back. Left to right, the people from @Image1, @Image2 and @Image3 stand on the rooftop from @Image4, looking out over a glowing dusk skyline. Jackets lift in the wind, one head turns. City lights flicker on. *[style lock]* | Trio from behind so only outfits and hair must match. Title card in edit only: `BROKE PARK / EVERYBODY WANTS OUT` from 0:42; `Pre-order Season One. $9.99.` last 1.5 s. |

## Trailer audio cue sheet (Eleven v4, −17 LUFS, MP3 44.1 kHz mono 128 kbps)

| Timecode | Shot | Line(s) | Voice (library name · character) |
|----------|------|---------|----------------------------------|
| 0:00–0:04 | S01 | SKHATHI (VO): "Broke Park. Everybody here has a plan." | `Senzokhaya` (Township Joburg, hushed and intense) |
| 0:04–0:07.5 | S02 | MAMA THANDI: "Fourteen rand fifty. I’m still waiting." | `Katlego` (Mature, unhurried, stern) |
| 0:07.5–0:12 | S03 | SKHATHI (VO, whispering): "And nobody films Bra G." / BRA G: "Put the camera down." | `Senzokhaya` + `Sekou` (Deep, gravelly, very slow) |
| 0:12–0:16 | S04 | OGA4: "I no dey broke. I dey pre-rich!" | `Kachi` (Nigerian, warm and fast) — *in* `S04_pass1.mp4` |
| 0:16–0:20 | S05 | SKHATHI: "Nobody move. The light is perfect." | `Senzokhaya` |
| 0:20–0:24 | S06 | MALO: "This ends in court." | `Muzi` (Township Joburg, flat, slow, no smile) |
| 0:24–0:28.5 | S07 | GENERAL: "It’s a legitimate corporate partnership!" / MBALI: "Hey my loves, live from Dubai!" | `Sizwe` (Smooth, quick) + `Stacy` (Sugary influencer) |
| 0:28.5–0:34 | S08 | KYLE: "Straight from the bottom!" / JESSICA (megaphone): "Dismantle the system!" / THE PROFESSOR: "Who has seen my shoes?" | `Luke` + `Thandi` + `Sebotsa` |
| 0:34–0:39.5 | S09 | SKHATHI (VO): "Everybody knows somebody. Absolutely nobody has money." / MALO: "I told you!" | `Senzokhaya` + `Muzi` |
| 0:39.5–0:44.5 | S10 | OGA4 (quietly): "So, same time tomorrow?" / SKHATHI (VO): "Broke Park. Everybody wants out." | `Kachi` + `Senzokhaya` |

## Kling 4.0 half-price slots

Promotional pool tracked in `production_log.md` — **3** slots remaining after Batch 2 (S07 pass 1 not yet charged).