/* =====================================================================
 *  data.js — Taiwan Strait 2029 · Operation SEVERING TIDE
 *  FICTIONAL SPECULATIVE SCENARIO — not a forecast, not an endorsement.
 *  Built from open-source wargame analyses (CSIS, CNAS).
 *  Neutral posture: BLUE/RED colour coding only. No faction emblems.
 *  Every loss depicted is a human cost, never a score.
 * ===================================================================== */
window.BATTLE_DATA = (function () {

  const factions = {
    blue: {
      main: 0x4A90D9, glow: 0x7ab8f5, dim: 0x1a5fa0, css: "#4A90D9",
      name_zh: "BLUE · US / Taiwan", name_en: "BLUE · US / Taiwan",
      role: "defender", maxStrength: 1000, defaultFlag: "blue",
    },
    red: {
      main: 0xD94A4A, glow: 0xff7070, dim: 0xa02020, css: "#D94A4A",
      name_zh: "RED · PLA", name_en: "RED · PLA",
      role: "attacker", maxStrength: 1000, defaultFlag: "red",
    },
  };

  // Geo box: Taiwan Strait full theater
  // Safe inner zone (>8% inside each edge): lng 112.28–146.72, lat 11.80–41.20
  const meta = {
    geo: { minLng: 109, maxLng: 150, minLat: 9, maxLat: 44, Z: 5 },
    dayMin: 1, dayMax: 9.5, year: 29, month: 3, lastDay: 9,
    vexag: 2.0,
    showStrength: false,
    title: "Operation SEVERING TIDE",
    subtitle: "Taiwan Strait 2029 — Narrated History Map · Fictional Scenario",
    theme: {
      grade: { vignette: 0.12, grain: 0.0, brightness: 1.05 },
      sky: { day: "#b0c4d8", night: "#0d1117" },
    },
  };

  const ui = {
    boot: { dem: "Loading terrain…", imagery: "Loading satellite imagery…", terrain: "Building terrain…", music: "Loading music…", starting: "Starting…" },
    frontLine: { zh: "Front line", en: "Front line" },
    strengthUnit: "", endLabel: "End",
    sceneLabel: "2029-03-{day}",
    notesCaveatsHeader: "Caveats", notesSourcesHeader: "Sources",
    langToggle: { both: "中·EN", zh: "中", en: "EN" },
    notesBtn: "ⓘ Notes", notesHeader: "Notes & Sources",
    resume: "▶ Resume",
    hint: { autoplay: "Auto-playing", drag: "Drag to free-look (pauses tour)" },
    legend: {
      symbolsHeader: "Symbols", flagsHeader: "Forces",
      advance: "Advance", hq: "Command", infantry: "Ground forces",
      air: "Aircraft / drones", navy: "Naval / maritime", artillery: "Missile / rocket",
      contact: "In contact", strength: "Strength",
      movement: "Movement", combat: "Combat / fires", lost: "Lost / destroyed",
    },
    disclaimer: "FICTIONAL SCENARIO — Operation Severing Tide, Taiwan Strait 2029. Speculative best-case model built from open-source wargame analyses (CSIS, CNAS). NOT a forecast. NOT an endorsement. Every loss depicted is a human cost, never a score.<br>Imagery © EOX Sentinel-2 cloudless 2016 (CC BY 4.0, s2maps.eu) · Elevation SRTM courtesy USGS",
  };

  const intro = {
    title_zh: "台灣海峽 2029", title_en: "Taiwan Strait 2029",
    sub_zh: "Operation SEVERING TIDE — 假設情境", sub_en: "Operation SEVERING TIDE — Fictional Scenario",
    cam: { lng: 121.0, lat: 24.5, dist: 2200, az: 350, el: 52 },
  };

  const outro = {
    title_zh: "開第一槍的代價", title_en: "The Price of Going First",
    narration_zh: "這是一個最樂觀的假設模型，並非預測，亦非政策背書。問題依然懸而未決。",
    narration_en: "This is a speculative best-case model — not a forecast, not an endorsement. The question of whether firing first was wisdom or recklessness that got lucky remains open.",
    cam: { lng: 127.0, lat: 26.0, dist: 3200, az: 5, el: 48, orbit: 0.7, tween: 3.5 },
  };

  const flagLegend = [
    { flag: "blue", zh: "BLUE · US / Taiwan", en: "BLUE · US / Taiwan", faction: "blue" },
    { flag: "red",  zh: "RED · PLA",          en: "RED · PLA",          faction: "red"  },
  ];

  const geography = {
    regions: [
      { name_zh: "South China Sea", name_en: "South China Sea", type: "region", lng: 114.5, lat: 14.5 },
      { name_zh: "East China Sea",  name_en: "East China Sea",  type: "region", lng: 125.0, lat: 30.0 },
      { name_zh: "Pacific Ocean",   name_en: "Pacific Ocean",   type: "region", lng: 140.0, lat: 22.0 },
    ],
    points: [
      { name_zh: "台灣",           name_en: "Taiwan",                type: "town", lng: 120.96, lat: 23.60 },
      { name_zh: "台灣海峽",       name_en: "Taiwan Strait",         type: "bay",  lng: 119.30, lat: 24.50 },
      { name_zh: "福州（登船港）", name_en: "Fuzhou (embarkation)",  type: "fort", lng: 119.30, lat: 26.10 },
      { name_zh: "廈門（登船港）", name_en: "Xiamen (embarkation)",  type: "fort", lng: 118.10, lat: 24.50 },
      { name_zh: "沖繩・嘉手納",   name_en: "Okinawa · Kadena",      type: "fort", lng: 127.80, lat: 26.40 },
      { name_zh: "關島・安德森",   name_en: "Guam · Andersen",       type: "fort", lng: 144.80, lat: 13.50 },
    ],
    lines: [],
  };

  const units = [

    // ── BLUE (US / Taiwan) ─────────────────────────────────────────────

    { id: "b2-us", faction: "blue", kind: "air", flag: "blue",
      name_zh: "B-2 打擊包 (關島)", name_en: "B-2 Strike Package",
      type: "Strategic bomber — standoff strike",
      track: [
        { d: 3.0, lng: 143.0, lat: 14.5, s: 400, st: "march" },
        { d: 3.2, lng: 133.0, lat: 18.5, s: 400, st: "march" },
        { d: 3.4, lng: 122.0, lat: 22.5, s: 400, st: "march" },
        { d: 6.0, lng: 135.0, lat: 22.0, s: 400, st: "hold"  },
        { d: 9.5, lng: 135.0, lat: 22.0, s: 400, st: "hold"  },
      ]},

    { id: "submarine-us", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "美軍潛艦", name_en: "US Submarine Package",
      type: "Attack submarine — strait approaches",
      track: [
        { d: 4.5, lng: 122.5, lat: 24.5, s: 500, st: "hold" },
        { d: 6.0, lng: 124.0, lat: 25.5, s: 500, st: "hold" },
        { d: 9.5, lng: 124.0, lat: 25.5, s: 500, st: "hold" },
      ]},

    { id: "carrier-us", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "美軍航母群（待機）", name_en: "Carrier Strike Group (standoff)",
      type: "Surface capital — doctrine-shifted outside A2/AD envelope",
      track: [
        { d: 6.0, lng: 134.0, lat: 26.0, s: 600, st: "hold" },
        { d: 9.5, lng: 134.0, lat: 26.0, s: 600, st: "hold" },
      ]},

    { id: "destroyer-us", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "美軍驅逐艦", name_en: "US Surface Combatants",
      type: "Surface combatant — western Pacific task group",
      track: [
        { d: 6.0, lng: 130.0, lat: 27.0, s: 500, st: "hold"    },
        { d: 7.0, lng: 130.0, lat: 27.0, s: 300, st: "hold"    },
        { d: 8.0, lng: 130.5, lat: 27.5, s: 300, st: "retreat" },
      ]},

    { id: "himars-tw", faction: "blue", kind: "artillery", flag: "blue",
      name_zh: "HIMARS / ATACMS（台灣）", name_en: "HIMARS / ATACMS — Layer 1 (~80 km)",
      type: "Ground rocket system — intercept-magazine drain",
      track: [
        { d: 4.5, lng: 120.40, lat: 24.80, s: 300, st: "hold" },
        { d: 8.0, lng: 120.40, lat: 24.80, s: 300, st: "hold" },
      ]},

    { id: "harpoon-tw", faction: "blue", kind: "artillery", flag: "blue",
      name_zh: "魚叉 CDCM 飛彈陣地", name_en: "Harpoon CDCM Battery — Layer 3 (~5 km)",
      type: "Coastal missile battery",
      track: [
        { d: 4.5, lng: 120.70, lat: 24.00, s: 200, st: "hold" },
        { d: 8.0, lng: 120.70, lat: 24.00, s: 200, st: "hold" },
      ]},

    { id: "kuaichi-usv", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "快砲 USV 無人艦群", name_en: "Kuai Chi USV Swarm — Layer 2 (~40 km)",
      type: "Autonomous surface vehicle swarm — fleet formation break",
      track: [
        { d: 4.5, lng: 120.00, lat: 25.00, s: 300, st: "march" },
        { d: 5.5, lng: 119.40, lat: 25.20, s: 250, st: "hold"    },
        { d: 8.0, lng: 119.40, lat: 25.20, s: 200, st: "hold"    },
      ]},

    { id: "altius-drone", faction: "blue", kind: "air", flag: "blue",
      name_zh: "ALTIUS-700M 無人機群", name_en: "ALTIUS-700M Drone Cloud — Layer 1",
      type: "Attritable drone swarm — interceptor magazine drain",
      track: [
        { d: 4.5, lng: 119.80, lat: 25.30, s: 300, st: "march" },
        { d: 5.5, lng: 119.20, lat: 25.50, s: 250, st: "hold"    },
        { d: 8.0, lng: 119.20, lat: 25.50, s: 200, st: "hold"    },
      ]},

    { id: "tuochiang-tw", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "沱江飛彈快艇", name_en: "Tuo Chiang Missile Boats — Layer 3",
      type: "Surface-fast missile craft — coastal strike",
      track: [
        { d: 4.5, lng: 120.50, lat: 23.80, s: 200, st: "hold"    },
        { d: 5.5, lng: 120.00, lat: 24.20, s: 200, st: "march" },
        { d: 8.0, lng: 120.00, lat: 24.20, s: 180, st: "hold"    },
      ]},

    { id: "auv-tw", faction: "blue", kind: "navy", flag: "blue",
      name_zh: "AUV / 水下布雷", name_en: "AUV / Minelayer — Layer 3",
      type: "Autonomous underwater vehicle — strait mining",
      track: [
        { d: 4.5, lng: 119.70, lat: 24.50, s: 200, st: "hold" },
        { d: 8.0, lng: 119.70, lat: 24.50, s: 200, st: "hold" },
      ]},

    // ── RED (PLA) ──────────────────────────────────────────────────────

    { id: "type075-fleet", faction: "red", kind: "navy", flag: "red",
      name_zh: "075型兩棲艦群", name_en: "Type 075 Amphibious Fleet",
      type: "Amphibious assault ships — invasion force",
      track: [
        { d: 2.0, lng: 119.30, lat: 26.10, s: 800, st: "hold"    },
        { d: 3.0, lng: 119.30, lat: 26.10, s: 800, st: "hold"    },
        { d: 4.5, lng: 119.40, lat: 25.40, s: 800, st: "march" },
        { d: 5.5, lng: 119.60, lat: 24.80, s: 600, st: "march" },
        { d: 7.0, lng: 119.80, lat: 24.30, s: 300, st: "retreat" },
        { d: 8.0, lng: 119.50, lat: 25.00, s: 0,   st: "dead"    },
      ]},

    { id: "type052d-fleet", faction: "red", kind: "navy", flag: "red",
      name_zh: "052D型驅逐艦群", name_en: "Type 052D Escort Fleet",
      type: "Surface combatant — amphibious escort",
      track: [
        { d: 2.0, lng: 118.60, lat: 24.90, s: 600, st: "hold"    },
        { d: 4.5, lng: 119.20, lat: 25.20, s: 600, st: "march" },
        { d: 6.0, lng: 119.60, lat: 24.70, s: 400, st: "march" },
        { d: 8.0, lng: 119.80, lat: 24.50, s: 0,   st: "dead"    },
      ]},

    { id: "j20-air", faction: "red", kind: "air", flag: "red",
      name_zh: "殲-20 戰鬥機聯隊", name_en: "J-20 Fighter Wing",
      type: "5th-generation air superiority",
      track: [
        { d: 2.0, lng: 119.00, lat: 26.50, s: 600, st: "hold"    },
        { d: 3.0, lng: 119.00, lat: 26.50, s: 600, st: "hold"    },
        { d: 3.5, lng: 119.20, lat: 26.00, s: 500, st: "march"   },
        { d: 4.5, lng: 119.50, lat: 25.50, s: 500, st: "attack"  },
        { d: 5.5, lng: 119.20, lat: 26.00, s: 400, st: "retreat" },
        { d: 9.5, lng: 119.00, lat: 26.50, s: 400, st: "hold"    },
      ]},

    { id: "h6-bomber", faction: "red", kind: "air", flag: "red",
      name_zh: "轟-6 轟炸機聯隊", name_en: "H-6 Bomber Wing",
      type: "Air-launched cruise missiles — struck at base",
      track: [
        { d: 2.0, lng: 118.50, lat: 27.00, s: 400, st: "hold" },
        { d: 3.0, lng: 118.50, lat: 27.00, s: 400, st: "hold" },
        { d: 3.2, lng: 118.50, lat: 27.00, s: 0,   st: "dead" },
      ]},

    { id: "pla-mlrs", faction: "red", kind: "artillery", flag: "red",
      name_zh: "PLA MLRS / DF-26 TEL", name_en: "PLA MLRS / DF-26 TEL",
      type: "Ground-launched ballistic & cruise missiles",
      track: [
        { d: 2.0, lng: 118.00, lat: 26.00, s: 700, st: "hold" },
        { d: 3.5, lng: 118.00, lat: 26.00, s: 700, st: "hold" },
        { d: 9.5, lng: 118.00, lat: 26.00, s: 700, st: "hold" },
      ]},

    { id: "pla-sub", faction: "red", kind: "navy", flag: "red",
      name_zh: "PLA 潛艦", name_en: "PLA Submarines",
      type: "Attack submarine — strait and Pacific operations",
      track: [
        { d: 4.5, lng: 119.00, lat: 24.80, s: 400, st: "hold"   },
        { d: 7.0, lng: 121.00, lat: 25.00, s: 400, st: "attack" },
        { d: 9.5, lng: 120.00, lat: 25.50, s: 300, st: "hold"   },
      ]},

    { id: "z8-helo", faction: "red", kind: "air", flag: "red",
      name_zh: "直-8 運輸直升機群", name_en: "Z-8 Helicopter Transports",
      type: "Rotary-wing air assault — struck at staging base",
      track: [
        { d: 2.0, lng: 118.10, lat: 24.50, s: 300, st: "hold" },
        { d: 3.0, lng: 118.10, lat: 24.50, s: 300, st: "hold" },
        { d: 3.2, lng: 118.10, lat: 24.50, s: 0,   st: "dead" },
      ]},

    { id: "pla-drone", faction: "red", kind: "air", flag: "red",
      name_zh: "PLA 無人機群", name_en: "PLA Drone Swarm",
      type: "Tactical drone — saturation + ISR",
      track: [
        { d: 3.5, lng: 118.50, lat: 25.50, s: 400, st: "march" },
        { d: 4.5, lng: 119.20, lat: 25.00, s: 350, st: "attack"  },
        { d: 6.0, lng: 118.80, lat: 25.30, s: 300, st: "hold"    },
        { d: 9.5, lng: 118.50, lat: 25.50, s: 250, st: "hold"    },
      ]},

  ];

  const arrows = [
    // Act 2: BLUE preemptive strikes
    { f: "blue", from: [143.0, 14.5], to: [119.0, 26.5], d: 3.0, kind: "attack",  label: "B-2 standoff strike → PLA air bases"              },
    { f: "blue", from: [143.0, 14.5], to: [119.3, 26.1], d: 3.0, kind: "attack",  label: "Strike → embarkation ports"                       },
    { f: "blue", from: [124.0, 25.5], to: [118.5, 27.0], d: 3.0, kind: "attack",  label: "Sub-launched Tomahawk → mainland targets"          },
    // Act 3: RED retaliatory salvo
    { f: "red",  from: [118.0, 26.0], to: [127.8, 26.4], d: 3.5, kind: "attack",  label: "PLA missile salvo → Kadena / Okinawa"              },
    { f: "red",  from: [118.0, 26.0], to: [120.8, 24.0], d: 3.5, kind: "attack",  label: "PLA salvo → Taiwan airfields (craters, not squadrons)" },
    // Act 4: PLA fleet crossing + Taiwan Hellscape layers
    { f: "red",  from: [119.3, 26.1], to: [120.8, 24.2], d: 4.5, kind: "advance", label: "PLA amphibious crossing"                           },
    { f: "blue", from: [120.4, 24.8], to: [119.6, 24.8], d: 4.5, kind: "attack",  label: "HIMARS/ATACMS → fleet"                            },
    // Act 6: PLA reprisal
    { f: "red",  from: [118.0, 26.0], to: [127.8, 26.4], d: 7.0, kind: "attack",  label: "PLA reprisal → Okinawa / Japan bases"              },
    { f: "red",  from: [121.0, 25.0], to: [130.0, 27.0], d: 7.0, kind: "attack",  label: "PLA submarine → US surface combatants"            },
  ];

  const fronts = [];

  const weather = [
    { d: 1.0, night: 0.05, fog: 0.06, rain: 0.0, smoke: 0.00, zh: "Pre-dawn quiet",         en: "Pre-dawn — strait quiet"                },
    { d: 3.0, night: 0.00, fog: 0.08, rain: 0.0, smoke: 0.15, zh: "Strike package airborne", en: "Strike package airborne — Fujian coast haze" },
    { d: 3.5, night: 0.00, fog: 0.05, rain: 0.0, smoke: 0.30, zh: "Salvo exchange",           en: "Salvo exchange — battle smoke"          },
    { d: 4.5, night: 0.00, fog: 0.06, rain: 0.0, smoke: 0.25, zh: "Strait combat",             en: "Strait combat — smoke and haze"         },
    { d: 8.0, night: 0.10, fog: 0.08, rain: 0.0, smoke: 0.12, zh: "Ceasefire window",          en: "Ceasefire — smoke clearing"             },
    { d: 9.0, night: 0.05, fog: 0.06, rain: 0.0, smoke: 0.05, zh: "Aftermath",                  en: "Aftermath — strait quiet again"         },
  ];

  const hotspots = [
    // Act 2: strikes on embarkation ports and mainland bases
    { a: 3.0, b: 3.3, kind: "explosion",   lng: 119.30, lat: 26.10, i: 0.8 },
    { a: 3.0, b: 3.3, kind: "explosion",   lng: 118.50, lat: 27.00, i: 0.7 },
    { a: 3.0, b: 3.3, kind: "explosion",   lng: 118.10, lat: 24.50, i: 0.6 },
    // Act 3: Kadena cratered (but planes survived ACE dispersal)
    { a: 3.5, b: 3.8, kind: "explosion",   lng: 127.80, lat: 26.40, i: 0.5 },
    // Act 4: Hellscape — fleet attrition zone
    { a: 4.5, b: 7.0, kind: "firefight",   lng: 119.60, lat: 25.00, i: 0.6 },
    // Act 6: US destroyer hits
    { a: 7.0, b: 7.5, kind: "explosion",   lng: 130.00, lat: 27.00, i: 0.7 },
  ];

  const storyboard = [

    // ACT 0 — "Ninety Miles, 2029"
    { day: 1.0, hold: 10,
      cam: { lng: 120.0, lat: 24.0, dist: 2200, az: 0, el: 52, orbit: 0.7 },
      title_zh: "九十海里，2029年", title_en: "Ninety Miles, 2029",
      dateLabel: "2029 · Pre-conflict",
      narration_zh: "台灣海峽最窄處，不過九十海里。此乃最樂觀情境的假設模型，建立於2029年兵力態勢之上。歷史上，這片海峽從未爆發過戰爭。",
      narration_en: '<span class="evtag extrapolated">EXTRAPOLATED</span> The Taiwan Strait is ninety miles at its narrowest. What follows is the optimistic branch — a speculative best-case model built on 2029 force posture. No war has happened in this strait before. Not a forecast. Not an endorsement.',
      side: "blue", focus: [], commanders: [] },

    // ACT 1 — "Seen Coming"
    { day: 2.0, hold: 9,
      cam: { lng: 119.0, lat: 25.5, dist: 1400, az: 10, el: 44, orbit: 0.7 },
      title_zh: "早有預兆", title_en: "Seen Coming",
      dateLabel: "2029 · D-7",
      narration_zh: "盟軍情報網提早偵測到解放軍集結，讓美國面臨烏克蘭式的選擇：公開曝光以嚇阻，還是搶先打擊？本情境選擇後者。",
      narration_en: '<span class="evtag contested">CONTESTED</span> Allied ISR catches PLA mobilisation early — rolling-start concealment detected in time. The US faces the Ukraine-style choice: expose-and-deter, or strike first. In this branch, it strikes first. The real Ukraine ISR playbook was expose-to-deter; preemption is near-politically-implausible.',
      side: "red", focus: ["type075-fleet","type052d-fleet","j20-air","h6-bomber","pla-mlrs","z8-helo"], commanders: [] },

    // ACT 2 — "First Shot — Operation SEVERING TIDE"
    { day: 3.0, hold: 9,
      cam: { lng: 121.0, lat: 24.0, dist: 1800, az: 280, el: 42, orbit: 0.6 },
      title_zh: "第一擊 — 切潮行動", title_en: "First Shot — Operation SEVERING TIDE",
      dateLabel: "2029 · D-Hour",
      narration_zh: "美軍先發制人。SEAD與誘餌壓制防空；時序精確的齊射攻擊登船港、艦艇飛彈節點和大陸空軍基地。模板參照午夜之錘與史詩之怒。不攻擊最高領導層。",
      narration_en: '<span class="evtag contested">CONTESTED</span> US preemptive strike. SEAD and decoys suppress air defences; time-on-target salvoes hit embarkation ports, naval/missile nodes, mainland air and missile sites. Modelled on Midnight Hammer / Epic Fury template. NO decapitation — leadership off the target list.',
      side: "blue", focus: ["b2-us","submarine-us"], commanders: [] },

    // ACT 3 — "The Salvo That Missed"
    { day: 3.5, hold: 8,
      cam: { lng: 127.8, lat: 26.4, dist: 1200, az: 260, el: 40, orbit: 0.8 },
      title_zh: "錯失的齊射", title_en: "The Salvo That Missed",
      dateLabel: "2029 · D+1",
      narration_zh: "解放軍報復性彈道齊射發射。但BLUE已依敏捷作戰就業（ACE）分散機場，飛機不再停成一排。砲彈炸毀跑道，未消滅中隊。此乃CSIS九成損失估算的直接翻轉。",
      narration_en: '<span class="evtag extrapolated">EXTRAPOLATED</span> RED retaliatory barrage launches. BLUE aircraft dispersed under Agile Combat Employment — not parked in rows. Salvo craters runways, not squadrons. Direct inversion of the CSIS 90%-losses-on-the-ground finding. ACE execution at this scale is assumed, not yet demonstrated.',
      side: "red", focus: ["pla-mlrs","j20-air","pla-drone"], commanders: [] },

    // ACT 4 — "Hellscape"
    { day: 4.5, hold: 12,
      cam: { lng: 119.8, lat: 24.8, dist: 900, az: 270, el: 38, orbit: 0.6 },
      title_zh: "地獄景觀 — 台灣自戰", title_en: "Hellscape — Taiwan Fights Its Own Battle",
      dateLabel: "2029 · D+2 to D+4",
      narration_zh: "四層殺傷區，鏡頭向西橫掃。第一層（80公里）：HIMARS/ATACMS + ALTIUS-700M消耗攔截彈存量。第二層（40公里）：快砲USV + AUV打亂艦隊陣型。第三層（5公里）：水雷、魚叉飛彈、沱江快艇。第四層（水際線）：FPV無人機群。台灣是主角。",
      narration_en: '<span class="evtag extrapolated">EXTRAPOLATED</span> / <span class="evtag wargamed">WARGAMED anchor</span> Four kill layers — camera pulling westward as fleet advances. Layer 1 (~80 km): HIMARS/ATACMS + ALTIUS-700M drain interceptor magazines. Layer 2 (~40 km): Kuai Chi USV swarm + AUVs break formation. Layer 3 (~5 km): mines + Harpoon CDCM + Tuo Chiang. Layer 4 (waterline): FPV drone swarm. Taiwan is the protagonist. US submarines are the backstop. Delivery timelines <span class="evtag contested">CONTESTED</span>.',
      side: "blue", focus: ["himars-tw","harpoon-tw","kuaichi-usv","altius-drone","tuochiang-tw","auv-tw","type075-fleet","type052d-fleet"], commanders: [] },

    // ACT 5 — "Carriers Held Back"
    { day: 6.0, hold: 9,
      cam: { lng: 132.0, lat: 26.0, dist: 2500, az: 270, el: 48, orbit: 0.7 },
      title_zh: "航母退後待命", title_en: "Carriers Held Back",
      dateLabel: "2029 · D+5",
      narration_zh: "日本與分散的太平洋基地維持打擊節奏。航母依原則移至反艦飛彈射程外。CSIS模擬兩艘前沿部署航母在頭兩回合即告沉沒。",
      narration_en: '<span class="evtag extrapolated">EXTRAPOLATED</span> Japan and dispersed Pacific bases sustain strike tempo. Carriers doctrine-shifted outside the anti-ship missile envelope. CSIS modelled both forward-deployed carriers lost in turns 1–2 of 24 wargame iterations — this scenario assumes the US read that and adjusted doctrine before 2029.',
      side: "blue", focus: ["carrier-us","submarine-us","b2-us","destroyer-us"], commanders: [] },

    // ACT 6 — "Reprisal"
    { day: 7.0, hold: 9,
      cam: { lng: 125.0, lat: 26.0, dist: 2200, az: 10, el: 44, orbit: 0.6 },
      title_zh: "報復", title_en: "Reprisal",
      dateLabel: "2029 · D+6",
      narration_zh: "代價不為零。解放軍報復打擊美日基地；台灣城市承受大規模齊射；美軍艦艇蒙受損失。升級的叉路口：本情境「未走向核武」— 稱之為幸運，而非定律。",
      narration_en: '<span class="evtag contested">CONTESTED</span> NOT FREE. PLA reprisals hit US/Japan bases; Taiwan absorbs punishing salvoes on cities and infrastructure; US ships lost. The escalation fork: could have gone nuclear — in this branch, it did not. Name that as luck, not law. The CSIS 2025 nuclear study ran 15 iterations on exactly this choice.',
      side: "red", focus: ["pla-mlrs","pla-sub","destroyer-us"], commanders: [] },

    // ACT 7 — "No Lodgement"
    { day: 8.0, hold: 8,
      cam: { lng: 120.5, lat: 24.0, dist: 800, az: 260, el: 36, orbit: 0.7 },
      title_zh: "未能登陸", title_en: "No Lodgement",
      dateLabel: "2029 · D+7",
      narration_zh: "艦隊潰敗，無法建立灘頭陣地。入侵在未能上岸的情況下陷入停頓。孤立的空降部隊遭台灣地面部隊殲滅肅清。",
      narration_en: '<span class="evtag extrapolated">EXTRAPOLATED</span> Fleet broken, no foothold ashore. Invasion culminates without beachhead. Isolated airborne elements mopped up by Taiwanese ground forces. This outcome requires all four CSIS BLUE-victory conditions to hold simultaneously.',
      side: "blue", focus: ["type075-fleet","type052d-fleet"], commanders: [] },

    // ACT 8 — "Decisive — and Disputed"
    { day: 8.5, hold: 10,
      cam: { lng: 122.0, lat: 25.0, dist: 2000, az: 5, el: 50, orbit: 0.7 },
      title_zh: "決定性勝利——爭議重重", title_en: "Decisive — and Disputed",
      dateLabel: "2029 · Assessment",
      narration_zh: "作戰清算 + 即時異議。六項堆疊假設，每一項均受爭議：翻轉任何一項，結果即告不同。",
      narration_en: '<span class="evtag contested">CONTESTED</span> Operational tally — and immediate dissent. Six stacked contested assumptions: (1) RED stands still for 3 years; (2) US fires first in a great-power war; (3) mainland strikes stay conventional; (4) Epic Fury template scales to China; (5) Taiwan arms deliveries close by 2029; (6) mass and adaptation do not bite back. Flip any one — different outcome.',
      side: "blue", focus: [], commanders: [] },

    // ACT 9 — "The Price of Going First"
    { day: 9.0, hold: 12,
      cam: { lng: 128.0, lat: 27.0, dist: 3200, az: 350, el: 50, orbit: 0.8 },
      title_zh: "開第一槍的代價", title_en: "The Price of Going First",
      dateLabel: "2029 · Epilogue",
      narration_zh: "這不是勝利的謝幕。搶先開打是智慧，還是僥倖逃脫的魯莽？就以這個懸而未決的問題作結。最後聲明：最樂觀假設模型 — 並非預測，亦非背書。",
      narration_en: '<span class="evtag contested">CONTESTED</span> Not a victory lap. CSIS loss figures: ~3,200 US troops, ~10,000 PLA troops, 138 PLA ships, 155 PLA aircraft. This branch averts carrier losses by deferring doctrine. Was firing first wisdom or recklessness that got lucky? Final statement: best-case speculative model — not a forecast, not an endorsement.',
      side: "blue", focus: [], commanders: [] },

  ];

  const notes = {
    summary: "Operation SEVERING TIDE — Taiwan Strait 2029 is a fictional speculative scenario built from open-source wargame analyses. It represents an optimistic best-case branch in which six favourable contested conditions hold simultaneously. Not a forecast. Not a policy recommendation. Not an endorsement of preemptive strike. Every loss shown is a human cost, never a score.",
    caveats: [
      "FICTIONAL SCENARIO: No war has occurred in the Taiwan Strait. This is speculative analysis, not history.",
      "EXTRAPOLATED = plausible inference consistent with open analysis; not explicitly gamed in a wargame.",
      "CONTESTED = analysts actively dispute this; alternative assumptions flip the outcome.",
      "WARGAMED = directly reflects a stated CSIS or CNAS wargame iteration result or finding.",
      "Six stacked contested assumptions underlie every BLUE-positive outcome shown here.",
      "NEUTRAL POSTURE: BLUE/RED colour coding only. No national flags. No strength bars. No muzzle-flash VFX. Flat grade. Every loss is a human cost.",
      "Music: Anxious Ascent by Mathias Friis-Hansen (Pixabay Music, CC0 licence). No modifications.",
    ],
    sources: "Primary wargame sources: CSIS 'The First Battle of the Next War' (Cancian, Cancian & Heginbotham, Jan 2023) — baseline loss figures, four BLUE-victory conditions, carrier vulnerability; CSIS 'Confronting Armageddon' (2025) — nuclear escalation risk for Acts 6 & 9; CNAS 'Hellscape Taiwan' (March 2026) — four-layer kill-zone framework; CNAS 'Swarms over the Strait' (2024) — drone-fires mass/cost-exchange ratio. Real-conflict templates: Operation Midnight Hammer (22 Jun 2025, B-2 + GBU-57 MOP + sub-launched Tomahawk); Operation Epic Fury (Feb–May 2026, 38-day US–Israel–Iran campaign — caution: also widened into sustained costly regional war). Taiwan acquisition: DSCA Dec 2025 HIMARS/ATACMS notification ($4.05bn, 82 launchers); Army Recognition Aug 2025 Kuai Chi USV approval (1,320 units); CNAS Hellscape 180k FPV drone/year target by 2028; TNSR 'A Large Number of Small Things' Harpoon CDCM deployment. Dissent: MWI 'Drones Won\'t Save Us' (Nov 2025); HKS 'Wrong Lessons from Ukraine' (Mar 2025); Defense Priorities 'Target Taiwan' (Mar 2026); Stimson 'We Can\'t Buy Our Way Out' (Dec 2025). Terrain: EOX Sentinel-2 cloudless 2016 (CC BY 4.0, s2maps.eu) · SRTM courtesy USGS (public domain). Engine: cinematic-3d-battle-engine by Keith Li (MIT licence, github.com/keithligh/cinematic-3d-battle-engine).",
  };

  return { meta, factions, ui, intro, outro, flagLegend, geography, units, arrows, fronts, weather, hotspots, storyboard, notes };
})();
