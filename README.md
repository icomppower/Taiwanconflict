# Taiwan Strait 2029 — Operation SEVERING TIDE

A self-playing 3D documentary of a fictional 2029 Taiwan Strait conflict.
Built on [`keithligh/cinematic-3d-battle-engine`](https://github.com/keithligh/cinematic-3d-battle-engine) (Three.js, real Earth terrain).

**Live:** https://icomppower.github.io/Taiwanconflict/

---

> **FICTIONAL SCENARIO.** This is a speculative best-case model built from open-source wargame analyses (CSIS, CNAS). It is not a forecast, not a policy recommendation, and not an endorsement of any action. Every loss depicted is a human cost, never a score.

---

## The scenario

**Operation SEVERING TIDE** — 10-act narrated documentary covering a fictional March 2029 Taiwan Strait conflict:

| Act | Title | Chip |
|-----|-------|------|
| 0 | Ninety Miles, 2029 | EXTRAPOLATED |
| 1 | Seen Coming | CONTESTED |
| 2 | First Shot — Operation SEVERING TIDE | CONTESTED |
| 3 | The Salvo That Missed | EXTRAPOLATED |
| 4 | Hellscape — Taiwan Fights Its Own Battle | EXTRAPOLATED / WARGAMED |
| 5 | Carriers Held Back | EXTRAPOLATED |
| 6 | Reprisal | CONTESTED |
| 7 | No Lodgement | EXTRAPOLATED |
| 8 | Decisive — and Disputed | CONTESTED |
| 9 | The Price of Going First | CONTESTED |

Six stacked contested assumptions underlie every BLUE-positive outcome. Flip any one — different result.

## Evidence chips

| Chip | Colour | Meaning |
|------|--------|---------|
| `WARGAMED` | green | Directly reflects a CSIS/CNAS wargame iteration result |
| `EXTRAPOLATED` | amber | Plausible inference consistent with open analysis |
| `CONTESTED` | red | Analysts dispute this; alternative assumptions flip the outcome |

## Forces

**BLUE `#4A90D9` — US / Taiwan**
Carrier Strike Group (standoff), attack submarines, B-2 strike package, destroyers, HIMARS/ATACMS, Harpoon CDCM batteries, Kuai Chi USV swarm, ALTIUS-700M drone cloud, Tuo Chiang missile boats, AUV/minelayers

**RED `#D94A4A` — PLA**
Type 075 amphibious fleet, Type 052D escort fleet, J-20 fighters, H-6 bombers, MLRS/DF-26 TELs, attack submarines, Z-8 helicopter transports, drone swarms

Neutral posture: BLUE/RED colour coding only. No national flags as triumphal emblems. No strength bars. No muzzle-flash VFX. Flat grade. Every loss is a human cost.

## Primary sources

- CSIS *The First Battle of the Next War* (Jan 2023) — baseline loss figures, four BLUE-victory conditions, carrier vulnerability
- CSIS *Confronting Armageddon* (2025) — nuclear escalation risk
- CNAS *Hellscape Taiwan* (March 2026) — four-layer kill-zone framework
- CNAS *Swarms over the Strait* (2024) — drone-fires mass/cost-exchange ratio
- Operation Midnight Hammer (Jun 2025) / Operation Epic Fury (Feb–May 2026) — deep-strike templates

## Dissent sources

- MWI *Drones Won't Save Us* (Nov 2025)
- HKS *Wrong Lessons from Ukraine* (Mar 2025)
- Defense Priorities *Target Taiwan* (Mar 2026)
- Stimson *We Can't Buy Our Way Out* (Dec 2025)

## Run locally

```bash
node tools/serve.js   # → http://localhost:5050
```

## Spec

Full specification: [Notion — Taiwan Strait 2029](https://app.notion.com/p/38c1f269eaea81a58b5cc68b3531d0c7)

## Credits

- Engine: [keithligh/cinematic-3d-battle-engine](https://github.com/keithligh/cinematic-3d-battle-engine) (MIT licence)
- Music: *Anxious Ascent* by Mathias Friis-Hansen (Pixabay Music, CC0)
- Terrain imagery: EOX Sentinel-2 cloudless 2016 (CC BY 4.0, s2maps.eu)
- Elevation: SRTM courtesy U.S. Geological Survey (public domain)
- Part of the [Narrated History Map Documentary Series](https://github.com/icomppower/Gundambattleseries)
