// AUTO-GENERATED locally by tools/build_dynamic_assets.py — do not edit by hand.
// Source: Muse-written spec.json + local TTS line durations and WhisperX word timings.
// types.ts — Types for the ScultaReel pipeline. Environments are real
// 3D sets modeled in Sculta (declarative pipe language) and exported
// as GLB (public/sculta/set-*.glb); Remotion renders them with
// three.js, a moving camera per shot, a layered character PNG overlay
// (public/sculta/char-*.png) and big-word karaoke.
// tools/build_dynamic_assets.py embeds this file into spec-timed.ts.

export type Vec3 = [number, number, number];

export type ShotCamera = {
  from: Vec3;
  to: Vec3;
  lookFrom: Vec3;
  lookTo: Vec3;
};

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };
export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type ScultaShot = {
  line: number;
  /** GLB set name in public/sculta/, without extension, e.g. "set-crane-hero". */
  set: string;
  camera: ShotCamera;
  /** Character overlay PNG name in public/sculta/, without extension, or null. */
  char: string | null;
  charPos: "BL" | "BR" | null;
  /** Character motion: "stand"|"fall"|"fall-fast"|"float"|"rise"|"sink-back"|"pendulum"|null.
   * When set, character is centered and animated through the frame. */
  charAnim?: string | null;
  charScale?: number;
  /** Pop-in label plate text (Prompters-style), e.g. "PENSTOCK". */
  label?: string | null;
  /** Subtitle style: "phrase" = 3-word karaoke with highlight. */
  sub?: string | null;
  /** Special animation: "ruler-crash" | "shake" | "tip-1" | "tip-2" | null. */
  anim: string | null;
  startFrame?: number;
  endFrame?: number;
};

export type ScultaSpec = {
  title: string;
  niche: string;
  language: "en";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: ScultaShot[];
};

export type TimedScultaShot = ScultaShot & { startFrame: number; endFrame: number };

export type TimedScultaSpec = {
  title: string;
  niche: string;
  language: "en";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: TimedScultaShot[];
  totalFrames: number;
};

export const SPEC: TimedScultaSpec = {
  "title": "Bikin Listrik Sendiri dari Air Selokan",
  "niche": "DIY",
  "language": "id",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 75,
  "character": "none",
  "lines": [
    {
      "text": "Kalau di belakang rumahmu ada selokan yang airnya ngalir terus, selamat! Kamu punya pembangkit listrik sendiri.",
      "karaoke": [
        {
          "word": "Kalau",
          "startFrame": 0,
          "endFrame": 6
        },
        {
          "word": "di",
          "startFrame": 7,
          "endFrame": 16
        },
        {
          "word": "belakang",
          "startFrame": 17,
          "endFrame": 28
        },
        {
          "word": "rumahmu",
          "startFrame": 29,
          "endFrame": 41
        },
        {
          "word": "ada",
          "startFrame": 42,
          "endFrame": 48
        },
        {
          "word": "selokan",
          "startFrame": 49,
          "endFrame": 67
        },
        {
          "word": "yang",
          "startFrame": 68,
          "endFrame": 74
        },
        {
          "word": "airnya",
          "startFrame": 75,
          "endFrame": 88
        },
        {
          "word": "ngalir",
          "startFrame": 89,
          "endFrame": 97
        },
        {
          "word": "terus,",
          "startFrame": 98,
          "endFrame": 108
        },
        {
          "word": "selamat!",
          "startFrame": 115,
          "endFrame": 123
        },
        {
          "word": "Kamu",
          "startFrame": 140,
          "endFrame": 147
        },
        {
          "word": "punya",
          "startFrame": 148,
          "endFrame": 154
        },
        {
          "word": "pembangkit",
          "startFrame": 155,
          "endFrame": 171
        },
        {
          "word": "listrik",
          "startFrame": 172,
          "endFrame": 180
        },
        {
          "word": "sendiri.",
          "startFrame": 181,
          "endFrame": 192
        }
      ]
    },
    {
      "text": "Kamu pasang kincir air sederhana. Eh, muternya pelan banget. Lampunya nggak nyala.",
      "karaoke": [
        {
          "word": "Kamu",
          "startFrame": 202,
          "endFrame": 205
        },
        {
          "word": "pasang",
          "startFrame": 206,
          "endFrame": 220
        },
        {
          "word": "kincir",
          "startFrame": 221,
          "endFrame": 233
        },
        {
          "word": "air",
          "startFrame": 234,
          "endFrame": 238
        },
        {
          "word": "sederhana.",
          "startFrame": 239,
          "endFrame": 256
        },
        {
          "word": "Eh,",
          "startFrame": 272,
          "endFrame": 276
        },
        {
          "word": "muternya",
          "startFrame": 283,
          "endFrame": 292
        },
        {
          "word": "pelan",
          "startFrame": 293,
          "endFrame": 306
        },
        {
          "word": "banget.",
          "startFrame": 307,
          "endFrame": 316
        },
        {
          "word": "Lampunya",
          "startFrame": 334,
          "endFrame": 341
        },
        {
          "word": "nggak",
          "startFrame": 342,
          "endFrame": 346
        },
        {
          "word": "nyala.",
          "startFrame": 347,
          "endFrame": 357
        }
      ]
    },
    {
      "text": "Masalahnya, air selokan itu datar. Nggak ada tekanannya.",
      "karaoke": [
        {
          "word": "Masalahnya,",
          "startFrame": 368,
          "endFrame": 385
        },
        {
          "word": "air",
          "startFrame": 399,
          "endFrame": 405
        },
        {
          "word": "selokan",
          "startFrame": 406,
          "endFrame": 419
        },
        {
          "word": "itu",
          "startFrame": 420,
          "endFrame": 426
        },
        {
          "word": "datar.",
          "startFrame": 427,
          "endFrame": 444
        },
        {
          "word": "Nggak",
          "startFrame": 455,
          "endFrame": 460
        },
        {
          "word": "ada",
          "startFrame": 461,
          "endFrame": 465
        },
        {
          "word": "tekanannya.",
          "startFrame": 466,
          "endFrame": 483
        }
      ]
    },
    {
      "text": "Jadi kamu bendung sedikit, lalu airnya kamu alirkan lewat pipa miring. Ini namanya penstock.",
      "karaoke": [
        {
          "word": "Jadi",
          "startFrame": 494,
          "endFrame": 498
        },
        {
          "word": "kamu",
          "startFrame": 499,
          "endFrame": 508
        },
        {
          "word": "bendung",
          "startFrame": 509,
          "endFrame": 522
        },
        {
          "word": "sedikit,",
          "startFrame": 523,
          "endFrame": 533
        },
        {
          "word": "lalu",
          "startFrame": 547,
          "endFrame": 553
        },
        {
          "word": "airnya",
          "startFrame": 554,
          "endFrame": 568
        },
        {
          "word": "kamu",
          "startFrame": 569,
          "endFrame": 574
        },
        {
          "word": "alirkan",
          "startFrame": 575,
          "endFrame": 587
        },
        {
          "word": "lewat",
          "startFrame": 588,
          "endFrame": 597
        },
        {
          "word": "pipa",
          "startFrame": 598,
          "endFrame": 607
        },
        {
          "word": "miring.",
          "startFrame": 608,
          "endFrame": 618
        },
        {
          "word": "Ini",
          "startFrame": 632,
          "endFrame": 637
        },
        {
          "word": "namanya",
          "startFrame": 638,
          "endFrame": 649
        },
        {
          "word": "penstock.",
          "startFrame": 650,
          "endFrame": 667
        }
      ]
    },
    {
      "text": "Air yang jatuh dari ketinggian, tekanannya besar. Kincirnya langsung muter kencang.",
      "karaoke": [
        {
          "word": "Air",
          "startFrame": 679,
          "endFrame": 693
        },
        {
          "word": "yang",
          "startFrame": 694,
          "endFrame": 707
        },
        {
          "word": "jatuh",
          "startFrame": 708,
          "endFrame": 721
        },
        {
          "word": "dari",
          "startFrame": 722,
          "endFrame": 735
        },
        {
          "word": "ketinggian,",
          "startFrame": 736,
          "endFrame": 749
        },
        {
          "word": "tekanannya",
          "startFrame": 750,
          "endFrame": 764
        },
        {
          "word": "besar.",
          "startFrame": 765,
          "endFrame": 778
        },
        {
          "word": "Kincirnya",
          "startFrame": 779,
          "endFrame": 792
        },
        {
          "word": "langsung",
          "startFrame": 793,
          "endFrame": 806
        },
        {
          "word": "muter",
          "startFrame": 807,
          "endFrame": 821
        },
        {
          "word": "kencang.",
          "startFrame": 822,
          "endFrame": 835
        }
      ]
    },
    {
      "text": "Kincirnya kamu sambungkan ke dinamo bekas sepeda. Ini namanya generator.",
      "karaoke": [
        {
          "word": "Kincirnya",
          "startFrame": 836,
          "endFrame": 851
        },
        {
          "word": "kamu",
          "startFrame": 852,
          "endFrame": 866
        },
        {
          "word": "sambungkan",
          "startFrame": 867,
          "endFrame": 882
        },
        {
          "word": "ke",
          "startFrame": 883,
          "endFrame": 897
        },
        {
          "word": "dinamo",
          "startFrame": 898,
          "endFrame": 912
        },
        {
          "word": "bekas",
          "startFrame": 913,
          "endFrame": 928
        },
        {
          "word": "sepeda.",
          "startFrame": 929,
          "endFrame": 943
        },
        {
          "word": "Ini",
          "startFrame": 944,
          "endFrame": 959
        },
        {
          "word": "namanya",
          "startFrame": 960,
          "endFrame": 974
        },
        {
          "word": "generator.",
          "startFrame": 975,
          "endFrame": 990
        }
      ]
    },
    {
      "text": "Lampunya nyala! Tapi terang-redup, ngikutin derasnya air.",
      "karaoke": [
        {
          "word": "Lampunya",
          "startFrame": 991,
          "endFrame": 1008
        },
        {
          "word": "nyala!",
          "startFrame": 1009,
          "endFrame": 1026
        },
        {
          "word": "Tapi",
          "startFrame": 1027,
          "endFrame": 1044
        },
        {
          "word": "terang-redup,",
          "startFrame": 1045,
          "endFrame": 1062
        },
        {
          "word": "ngikutin",
          "startFrame": 1063,
          "endFrame": 1079
        },
        {
          "word": "derasnya",
          "startFrame": 1080,
          "endFrame": 1097
        },
        {
          "word": "air.",
          "startFrame": 1098,
          "endFrame": 1115
        }
      ]
    },
    {
      "text": "Jadi kamu pasang alat penstabil tegangan. Ini namanya AVR.",
      "karaoke": [
        {
          "word": "Jadi",
          "startFrame": 1117,
          "endFrame": 1131
        },
        {
          "word": "kamu",
          "startFrame": 1132,
          "endFrame": 1147
        },
        {
          "word": "pasang",
          "startFrame": 1148,
          "endFrame": 1163
        },
        {
          "word": "alat",
          "startFrame": 1164,
          "endFrame": 1178
        },
        {
          "word": "penstabil",
          "startFrame": 1179,
          "endFrame": 1194
        },
        {
          "word": "tegangan.",
          "startFrame": 1195,
          "endFrame": 1210
        },
        {
          "word": "Ini",
          "startFrame": 1211,
          "endFrame": 1225
        },
        {
          "word": "namanya",
          "startFrame": 1226,
          "endFrame": 1241
        },
        {
          "word": "AVR.",
          "startFrame": 1242,
          "endFrame": 1257
        }
      ]
    },
    {
      "text": "Sekarang lampunya stabil. Tapi cuma kuat satu lampu.",
      "karaoke": [
        {
          "word": "Sekarang",
          "startFrame": 1261,
          "endFrame": 1275
        },
        {
          "word": "lampunya",
          "startFrame": 1276,
          "endFrame": 1290
        },
        {
          "word": "stabil.",
          "startFrame": 1291,
          "endFrame": 1302
        },
        {
          "word": "Tapi",
          "startFrame": 1316,
          "endFrame": 1323
        },
        {
          "word": "cuma",
          "startFrame": 1324,
          "endFrame": 1336
        },
        {
          "word": "kuat",
          "startFrame": 1337,
          "endFrame": 1347
        },
        {
          "word": "satu",
          "startFrame": 1348,
          "endFrame": 1359
        },
        {
          "word": "lampu.",
          "startFrame": 1360,
          "endFrame": 1375
        }
      ]
    },
    {
      "text": "Dinamonya kamu ganti pakai alternator mobil bekas. Dayanya naik berkali-kali lipat.",
      "karaoke": [
        {
          "word": "Dinamonya",
          "startFrame": 1379,
          "endFrame": 1394
        },
        {
          "word": "kamu",
          "startFrame": 1395,
          "endFrame": 1409
        },
        {
          "word": "ganti",
          "startFrame": 1410,
          "endFrame": 1424
        },
        {
          "word": "pakai",
          "startFrame": 1425,
          "endFrame": 1440
        },
        {
          "word": "alternator",
          "startFrame": 1441,
          "endFrame": 1455
        },
        {
          "word": "mobil",
          "startFrame": 1456,
          "endFrame": 1470
        },
        {
          "word": "bekas.",
          "startFrame": 1471,
          "endFrame": 1486
        },
        {
          "word": "Dayanya",
          "startFrame": 1487,
          "endFrame": 1501
        },
        {
          "word": "naik",
          "startFrame": 1502,
          "endFrame": 1516
        },
        {
          "word": "berkali-kali",
          "startFrame": 1517,
          "endFrame": 1531
        },
        {
          "word": "lipat.",
          "startFrame": 1532,
          "endFrame": 1547
        }
      ]
    },
    {
      "text": "Listriknya kamu simpan dulu di aki. Ini namanya baterai penyimpan.",
      "karaoke": [
        {
          "word": "Listriknya",
          "startFrame": 1551,
          "endFrame": 1565
        },
        {
          "word": "kamu",
          "startFrame": 1566,
          "endFrame": 1576
        },
        {
          "word": "simpan",
          "startFrame": 1577,
          "endFrame": 1590
        },
        {
          "word": "dulu",
          "startFrame": 1591,
          "endFrame": 1596
        },
        {
          "word": "di",
          "startFrame": 1597,
          "endFrame": 1608
        },
        {
          "word": "aki.",
          "startFrame": 1624,
          "endFrame": 1629
        },
        {
          "word": "Ini",
          "startFrame": 1630,
          "endFrame": 1643
        },
        {
          "word": "namanya",
          "startFrame": 1644,
          "endFrame": 1659
        },
        {
          "word": "baterai",
          "startFrame": 1660,
          "endFrame": 1676
        },
        {
          "word": "penyimpan.",
          "startFrame": 1677,
          "endFrame": 1690
        }
      ]
    },
    {
      "text": "Siang hari aki ngecas sendiri. Malam hari, lampu rumah nyala dari aki.",
      "karaoke": [
        {
          "word": "Siang",
          "startFrame": 1681,
          "endFrame": 1692
        },
        {
          "word": "hari",
          "startFrame": 1693,
          "endFrame": 1704
        },
        {
          "word": "aki",
          "startFrame": 1705,
          "endFrame": 1716
        },
        {
          "word": "ngecas",
          "startFrame": 1717,
          "endFrame": 1728
        },
        {
          "word": "sendiri.",
          "startFrame": 1729,
          "endFrame": 1740
        },
        {
          "word": "Malam",
          "startFrame": 1741,
          "endFrame": 1752
        },
        {
          "word": "hari,",
          "startFrame": 1753,
          "endFrame": 1763
        },
        {
          "word": "lampu",
          "startFrame": 1764,
          "endFrame": 1775
        },
        {
          "word": "rumah",
          "startFrame": 1776,
          "endFrame": 1787
        },
        {
          "word": "nyala",
          "startFrame": 1788,
          "endFrame": 1799
        },
        {
          "word": "dari",
          "startFrame": 1800,
          "endFrame": 1811
        },
        {
          "word": "aki.",
          "startFrame": 1812,
          "endFrame": 1823
        }
      ]
    },
    {
      "text": "Selamat! Rumahmu punya listrik sendiri. Tanpa token, tanpa tagihan.",
      "karaoke": [
        {
          "word": "Selamat!",
          "startFrame": 1824,
          "endFrame": 1838
        },
        {
          "word": "Rumahmu",
          "startFrame": 1839,
          "endFrame": 1852
        },
        {
          "word": "punya",
          "startFrame": 1853,
          "endFrame": 1867
        },
        {
          "word": "listrik",
          "startFrame": 1868,
          "endFrame": 1882
        },
        {
          "word": "sendiri.",
          "startFrame": 1883,
          "endFrame": 1896
        },
        {
          "word": "Tanpa",
          "startFrame": 1897,
          "endFrame": 1911
        },
        {
          "word": "token,",
          "startFrame": 1912,
          "endFrame": 1925
        },
        {
          "word": "tanpa",
          "startFrame": 1926,
          "endFrame": 1940
        },
        {
          "word": "tagihan.",
          "startFrame": 1941,
          "endFrame": 1955
        }
      ]
    },
    {
      "text": "Habis ini, kamu mau bikin apa? Tulis di komentar.",
      "karaoke": [
        {
          "word": "Habis",
          "startFrame": 1958,
          "endFrame": 1964
        },
        {
          "word": "ini,",
          "startFrame": 1965,
          "endFrame": 1972
        },
        {
          "word": "kamu",
          "startFrame": 1981,
          "endFrame": 1987
        },
        {
          "word": "mau",
          "startFrame": 1988,
          "endFrame": 1992
        },
        {
          "word": "bikin",
          "startFrame": 1993,
          "endFrame": 1999
        },
        {
          "word": "apa?",
          "startFrame": 2000,
          "endFrame": 2006
        },
        {
          "word": "Tulis",
          "startFrame": 2021,
          "endFrame": 2029
        },
        {
          "word": "di",
          "startFrame": 2030,
          "endFrame": 2032
        },
        {
          "word": "komentar.",
          "startFrame": 2033,
          "endFrame": 2042
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-hydro",
      "camera": {
        "from": [
          14,
          10,
          34
        ],
        "to": [
          12,
          10,
          30
        ],
        "lookFrom": [
          0,
          6,
          0
        ],
        "lookTo": [
          0,
          6,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage0",
      "label": "SELAMAT! PEMBANGKIT SENDIRI",
      "sub": "phrase",
      "startFrame": 0,
      "endFrame": 197
    },
    {
      "line": 1,
      "set": "set-hydro",
      "camera": {
        "from": [
          10,
          7,
          26
        ],
        "to": [
          9,
          7,
          23
        ],
        "lookFrom": [
          4,
          3,
          4
        ],
        "lookTo": [
          4,
          3,
          4
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1",
      "label": "MUTER PELAN BANGET",
      "sub": "phrase",
      "startFrame": 198,
      "endFrame": 364
    },
    {
      "line": 2,
      "set": "set-hydro",
      "camera": {
        "from": [
          12,
          6,
          24
        ],
        "to": [
          11,
          6,
          21
        ],
        "lookFrom": [
          0,
          2,
          5
        ],
        "lookTo": [
          0,
          2,
          5
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1",
      "label": "NGGAK ADA TEKANAN",
      "sub": "phrase",
      "startFrame": 365,
      "endFrame": 490
    },
    {
      "line": 3,
      "set": "set-hydro",
      "camera": {
        "from": [
          8,
          9,
          26
        ],
        "to": [
          7,
          9,
          23
        ],
        "lookFrom": [
          -1,
          4,
          4
        ],
        "lookTo": [
          -1,
          4,
          4
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2",
      "label": "PENSTOCK",
      "sub": "phrase",
      "startFrame": 491,
      "endFrame": 678
    },
    {
      "line": 4,
      "set": "set-hydro",
      "camera": {
        "from": [
          11,
          7,
          24
        ],
        "to": [
          10,
          7,
          21
        ],
        "lookFrom": [
          4,
          3,
          5
        ],
        "lookTo": [
          4,
          3,
          5
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2",
      "label": "TEKANAN BESAR",
      "sub": "phrase",
      "startFrame": 679,
      "endFrame": 835
    },
    {
      "line": 5,
      "set": "set-hydro",
      "camera": {
        "from": [
          14,
          8,
          24
        ],
        "to": [
          13,
          8,
          21
        ],
        "lookFrom": [
          8,
          4,
          3
        ],
        "lookTo": [
          8,
          4,
          3
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3",
      "label": "GENERATOR",
      "sub": "phrase",
      "startFrame": 836,
      "endFrame": 990
    },
    {
      "line": 6,
      "set": "set-hydro",
      "camera": {
        "from": [
          16,
          9,
          26
        ],
        "to": [
          15,
          9,
          23
        ],
        "lookFrom": [
          11,
          6,
          1
        ],
        "lookTo": [
          11,
          6,
          1
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3",
      "label": "TERANG-REDUP",
      "sub": "phrase",
      "startFrame": 991,
      "endFrame": 1116
    },
    {
      "line": 7,
      "set": "set-hydro",
      "camera": {
        "from": [
          16,
          9,
          24
        ],
        "to": [
          15,
          9,
          21
        ],
        "lookFrom": [
          12.5,
          6,
          0
        ],
        "lookTo": [
          12.5,
          6,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4",
      "label": "AVR",
      "sub": "phrase",
      "startFrame": 1117,
      "endFrame": 1257
    },
    {
      "line": 8,
      "set": "set-hydro",
      "camera": {
        "from": [
          17,
          10,
          28
        ],
        "to": [
          16,
          10,
          25
        ],
        "lookFrom": [
          10,
          5,
          0
        ],
        "lookTo": [
          10,
          5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4",
      "label": "CUMA SATU LAMPU",
      "sub": "phrase",
      "startFrame": 1258,
      "endFrame": 1378
    },
    {
      "line": 9,
      "set": "set-hydro",
      "camera": {
        "from": [
          14,
          8,
          25
        ],
        "to": [
          13,
          8,
          22
        ],
        "lookFrom": [
          8.6,
          3.5,
          -1
        ],
        "lookTo": [
          8.6,
          3.5,
          -1
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage5",
      "label": "ALTERNATOR",
      "sub": "phrase",
      "startFrame": 1379,
      "endFrame": 1547
    },
    {
      "line": 10,
      "set": "set-hydro",
      "camera": {
        "from": [
          18,
          9,
          27
        ],
        "to": [
          17,
          9,
          24
        ],
        "lookFrom": [
          13,
          4,
          -2
        ],
        "lookTo": [
          13,
          4,
          -2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "label": "AKI PENYIMPAN",
      "sub": "phrase",
      "startFrame": 1548,
      "endFrame": 1680
    },
    {
      "line": 11,
      "set": "set-hydro",
      "camera": {
        "from": [
          10,
          11,
          36
        ],
        "to": [
          9,
          11,
          32
        ],
        "lookFrom": [
          -4,
          7,
          -6
        ],
        "lookTo": [
          -4,
          7,
          -6
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "label": "NGECAS SENDIRI",
      "sub": "phrase",
      "startFrame": 1681,
      "endFrame": 1823
    },
    {
      "line": 12,
      "set": "set-hydro",
      "camera": {
        "from": [
          14,
          10,
          34
        ],
        "to": [
          12,
          10,
          30
        ],
        "lookFrom": [
          0,
          6,
          0
        ],
        "lookTo": [
          0,
          6,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "label": "TANPA TOKEN!",
      "sub": "phrase",
      "startFrame": 1824,
      "endFrame": 1955
    },
    {
      "line": 13,
      "set": "set-hydro",
      "camera": {
        "from": [
          12,
          9,
          30
        ],
        "to": [
          11,
          9,
          27
        ],
        "lookFrom": [
          0,
          6,
          0
        ],
        "lookTo": [
          0,
          6,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "label": "MAU BIKIN APA?",
      "sub": "phrase",
      "startFrame": 1956,
      "endFrame": 2050
    }
  ],
  "totalFrames": 2051
};
