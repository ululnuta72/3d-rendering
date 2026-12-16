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
  "title": "How a Pile of Rocks Becomes a Battery",
  "niche": "ENGINEERING",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 60,
  "character": "none",
  "lines": [
    {
      "text": "If you bury a pile of rocks under your house, you have a battery that never dies.",
      "karaoke": [
        {
          "word": "If",
          "startFrame": 0,
          "endFrame": 5
        },
        {
          "word": "you",
          "startFrame": 6,
          "endFrame": 7
        },
        {
          "word": "bury",
          "startFrame": 8,
          "endFrame": 18
        },
        {
          "word": "a",
          "startFrame": 19,
          "endFrame": 25
        },
        {
          "word": "pile",
          "startFrame": 26,
          "endFrame": 34
        },
        {
          "word": "of",
          "startFrame": 35,
          "endFrame": 39
        },
        {
          "word": "rocks",
          "startFrame": 40,
          "endFrame": 45
        },
        {
          "word": "under",
          "startFrame": 46,
          "endFrame": 53
        },
        {
          "word": "your",
          "startFrame": 54,
          "endFrame": 57
        },
        {
          "word": "house,",
          "startFrame": 58,
          "endFrame": 64
        },
        {
          "word": "you",
          "startFrame": 74,
          "endFrame": 76
        },
        {
          "word": "have",
          "startFrame": 77,
          "endFrame": 79
        },
        {
          "word": "a",
          "startFrame": 80,
          "endFrame": 85
        },
        {
          "word": "battery",
          "startFrame": 86,
          "endFrame": 99
        },
        {
          "word": "that",
          "startFrame": 100,
          "endFrame": 105
        },
        {
          "word": "never",
          "startFrame": 106,
          "endFrame": 117
        },
        {
          "word": "dies.",
          "startFrame": 118,
          "endFrame": 128
        }
      ]
    },
    {
      "text": "It sounds fake. But rocks are excellent at holding heat.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 142,
          "endFrame": 144
        },
        {
          "word": "sounds",
          "startFrame": 145,
          "endFrame": 149
        },
        {
          "word": "fake.",
          "startFrame": 150,
          "endFrame": 159
        },
        {
          "word": "But",
          "startFrame": 172,
          "endFrame": 177
        },
        {
          "word": "rocks",
          "startFrame": 178,
          "endFrame": 188
        },
        {
          "word": "are",
          "startFrame": 189,
          "endFrame": 195
        },
        {
          "word": "excellent",
          "startFrame": 196,
          "endFrame": 213
        },
        {
          "word": "at",
          "startFrame": 214,
          "endFrame": 220
        },
        {
          "word": "holding",
          "startFrame": 221,
          "endFrame": 227
        },
        {
          "word": "heat.",
          "startFrame": 228,
          "endFrame": 237
        }
      ]
    },
    {
      "text": "Dig a pit under the house and fill it with clean, fist-sized rocks.",
      "karaoke": [
        {
          "word": "Dig",
          "startFrame": 246,
          "endFrame": 255
        },
        {
          "word": "a",
          "startFrame": 256,
          "endFrame": 265
        },
        {
          "word": "pit",
          "startFrame": 266,
          "endFrame": 275
        },
        {
          "word": "under",
          "startFrame": 276,
          "endFrame": 285
        },
        {
          "word": "the",
          "startFrame": 286,
          "endFrame": 295
        },
        {
          "word": "house",
          "startFrame": 296,
          "endFrame": 305
        },
        {
          "word": "and",
          "startFrame": 306,
          "endFrame": 315
        },
        {
          "word": "fill",
          "startFrame": 316,
          "endFrame": 325
        },
        {
          "word": "it",
          "startFrame": 326,
          "endFrame": 335
        },
        {
          "word": "with",
          "startFrame": 336,
          "endFrame": 345
        },
        {
          "word": "clean,",
          "startFrame": 346,
          "endFrame": 355
        },
        {
          "word": "fist-sized",
          "startFrame": 356,
          "endFrame": 365
        },
        {
          "word": "rocks.",
          "startFrame": 366,
          "endFrame": 375
        }
      ]
    },
    {
      "text": "But bare rocks leak that heat into cold soil within hours.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 378,
          "endFrame": 384
        },
        {
          "word": "bare",
          "startFrame": 385,
          "endFrame": 393
        },
        {
          "word": "rocks",
          "startFrame": 394,
          "endFrame": 405
        },
        {
          "word": "leak",
          "startFrame": 406,
          "endFrame": 414
        },
        {
          "word": "that",
          "startFrame": 415,
          "endFrame": 423
        },
        {
          "word": "heat",
          "startFrame": 424,
          "endFrame": 430
        },
        {
          "word": "into",
          "startFrame": 431,
          "endFrame": 436
        },
        {
          "word": "cold",
          "startFrame": 437,
          "endFrame": 445
        },
        {
          "word": "soil",
          "startFrame": 446,
          "endFrame": 455
        },
        {
          "word": "within",
          "startFrame": 456,
          "endFrame": 465
        },
        {
          "word": "hours.",
          "startFrame": 466,
          "endFrame": 483
        }
      ]
    },
    {
      "text": "So wrap the whole bed in thick insulation, like a giant cooler.",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 497,
          "endFrame": 503
        },
        {
          "word": "wrap",
          "startFrame": 504,
          "endFrame": 521
        },
        {
          "word": "the",
          "startFrame": 522,
          "endFrame": 528
        },
        {
          "word": "whole",
          "startFrame": 529,
          "endFrame": 535
        },
        {
          "word": "bed",
          "startFrame": 536,
          "endFrame": 543
        },
        {
          "word": "in",
          "startFrame": 544,
          "endFrame": 550
        },
        {
          "word": "thick",
          "startFrame": 551,
          "endFrame": 561
        },
        {
          "word": "insulation,",
          "startFrame": 562,
          "endFrame": 578
        },
        {
          "word": "like",
          "startFrame": 579,
          "endFrame": 589
        },
        {
          "word": "a",
          "startFrame": 590,
          "endFrame": 599
        },
        {
          "word": "giant",
          "startFrame": 600,
          "endFrame": 610
        },
        {
          "word": "cooler.",
          "startFrame": 611,
          "endFrame": 622
        }
      ]
    },
    {
      "text": "On sunny days, a solar collector heats air for free.",
      "karaoke": [
        {
          "word": "On",
          "startFrame": 632,
          "endFrame": 641
        },
        {
          "word": "sunny",
          "startFrame": 642,
          "endFrame": 651
        },
        {
          "word": "days,",
          "startFrame": 652,
          "endFrame": 660
        },
        {
          "word": "a",
          "startFrame": 661,
          "endFrame": 670
        },
        {
          "word": "solar",
          "startFrame": 671,
          "endFrame": 680
        },
        {
          "word": "collector",
          "startFrame": 681,
          "endFrame": 689
        },
        {
          "word": "heats",
          "startFrame": 690,
          "endFrame": 699
        },
        {
          "word": "air",
          "startFrame": 700,
          "endFrame": 709
        },
        {
          "word": "for",
          "startFrame": 710,
          "endFrame": 718
        },
        {
          "word": "free.",
          "startFrame": 719,
          "endFrame": 728
        }
      ]
    },
    {
      "text": "A small fan pushes that hot air down through the rocks.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 729,
          "endFrame": 737
        },
        {
          "word": "small",
          "startFrame": 738,
          "endFrame": 746
        },
        {
          "word": "fan",
          "startFrame": 747,
          "endFrame": 755
        },
        {
          "word": "pushes",
          "startFrame": 756,
          "endFrame": 764
        },
        {
          "word": "that",
          "startFrame": 765,
          "endFrame": 773
        },
        {
          "word": "hot",
          "startFrame": 774,
          "endFrame": 782
        },
        {
          "word": "air",
          "startFrame": 783,
          "endFrame": 790
        },
        {
          "word": "down",
          "startFrame": 791,
          "endFrame": 799
        },
        {
          "word": "through",
          "startFrame": 800,
          "endFrame": 808
        },
        {
          "word": "the",
          "startFrame": 809,
          "endFrame": 817
        },
        {
          "word": "rocks.",
          "startFrame": 818,
          "endFrame": 826
        }
      ]
    },
    {
      "text": "The rocks soak it up, and a big bed can stay warm for days.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 828,
          "endFrame": 835
        },
        {
          "word": "rocks",
          "startFrame": 836,
          "endFrame": 844
        },
        {
          "word": "soak",
          "startFrame": 845,
          "endFrame": 853
        },
        {
          "word": "it",
          "startFrame": 854,
          "endFrame": 861
        },
        {
          "word": "up,",
          "startFrame": 862,
          "endFrame": 870
        },
        {
          "word": "and",
          "startFrame": 871,
          "endFrame": 879
        },
        {
          "word": "a",
          "startFrame": 880,
          "endFrame": 887
        },
        {
          "word": "big",
          "startFrame": 888,
          "endFrame": 896
        },
        {
          "word": "bed",
          "startFrame": 897,
          "endFrame": 905
        },
        {
          "word": "can",
          "startFrame": 906,
          "endFrame": 913
        },
        {
          "word": "stay",
          "startFrame": 914,
          "endFrame": 922
        },
        {
          "word": "warm",
          "startFrame": 923,
          "endFrame": 931
        },
        {
          "word": "for",
          "startFrame": 932,
          "endFrame": 939
        },
        {
          "word": "days.",
          "startFrame": 940,
          "endFrame": 948
        }
      ]
    },
    {
      "text": "But never seal it wet without airflow. Trapped moisture invites mold.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 953,
          "endFrame": 957
        },
        {
          "word": "never",
          "startFrame": 958,
          "endFrame": 973
        },
        {
          "word": "seal",
          "startFrame": 974,
          "endFrame": 984
        },
        {
          "word": "it",
          "startFrame": 985,
          "endFrame": 988
        },
        {
          "word": "wet",
          "startFrame": 989,
          "endFrame": 994
        },
        {
          "word": "without",
          "startFrame": 995,
          "endFrame": 1005
        },
        {
          "word": "airflow.",
          "startFrame": 1006,
          "endFrame": 1013
        },
        {
          "word": "Trapped",
          "startFrame": 1031,
          "endFrame": 1038
        },
        {
          "word": "moisture",
          "startFrame": 1039,
          "endFrame": 1048
        },
        {
          "word": "invites",
          "startFrame": 1049,
          "endFrame": 1059
        },
        {
          "word": "mold.",
          "startFrame": 1060,
          "endFrame": 1073
        }
      ]
    },
    {
      "text": "At night, the thermostat reverses the fan.",
      "karaoke": [
        {
          "word": "At",
          "startFrame": 1088,
          "endFrame": 1090
        },
        {
          "word": "night,",
          "startFrame": 1091,
          "endFrame": 1098
        },
        {
          "word": "the",
          "startFrame": 1108,
          "endFrame": 1111
        },
        {
          "word": "thermostat",
          "startFrame": 1112,
          "endFrame": 1126
        },
        {
          "word": "reverses",
          "startFrame": 1127,
          "endFrame": 1146
        },
        {
          "word": "the",
          "startFrame": 1147,
          "endFrame": 1152
        },
        {
          "word": "fan.",
          "startFrame": 1153,
          "endFrame": 1159
        }
      ]
    },
    {
      "text": "Cool room air travels through the warm rocks and comes back heated.",
      "karaoke": [
        {
          "word": "Cool",
          "startFrame": 1169,
          "endFrame": 1178
        },
        {
          "word": "room",
          "startFrame": 1179,
          "endFrame": 1188
        },
        {
          "word": "air",
          "startFrame": 1189,
          "endFrame": 1198
        },
        {
          "word": "travels",
          "startFrame": 1199,
          "endFrame": 1208
        },
        {
          "word": "through",
          "startFrame": 1209,
          "endFrame": 1217
        },
        {
          "word": "the",
          "startFrame": 1218,
          "endFrame": 1227
        },
        {
          "word": "warm",
          "startFrame": 1228,
          "endFrame": 1237
        },
        {
          "word": "rocks",
          "startFrame": 1238,
          "endFrame": 1247
        },
        {
          "word": "and",
          "startFrame": 1248,
          "endFrame": 1257
        },
        {
          "word": "comes",
          "startFrame": 1258,
          "endFrame": 1267
        },
        {
          "word": "back",
          "startFrame": 1268,
          "endFrame": 1277
        },
        {
          "word": "heated.",
          "startFrame": 1278,
          "endFrame": 1287
        }
      ]
    },
    {
      "text": "Even in snow, the house sips stored sunshine instead of burning fuel.",
      "karaoke": [
        {
          "word": "Even",
          "startFrame": 1289,
          "endFrame": 1298
        },
        {
          "word": "in",
          "startFrame": 1299,
          "endFrame": 1309
        },
        {
          "word": "snow,",
          "startFrame": 1310,
          "endFrame": 1320
        },
        {
          "word": "the",
          "startFrame": 1321,
          "endFrame": 1331
        },
        {
          "word": "house",
          "startFrame": 1332,
          "endFrame": 1342
        },
        {
          "word": "sips",
          "startFrame": 1343,
          "endFrame": 1352
        },
        {
          "word": "stored",
          "startFrame": 1353,
          "endFrame": 1363
        },
        {
          "word": "sunshine",
          "startFrame": 1364,
          "endFrame": 1374
        },
        {
          "word": "instead",
          "startFrame": 1375,
          "endFrame": 1385
        },
        {
          "word": "of",
          "startFrame": 1386,
          "endFrame": 1395
        },
        {
          "word": "burning",
          "startFrame": 1396,
          "endFrame": 1406
        },
        {
          "word": "fuel.",
          "startFrame": 1407,
          "endFrame": 1417
        }
      ]
    },
    {
      "text": "Congratulations, you just built a battery out of a pile of rocks.",
      "karaoke": [
        {
          "word": "Congratulations,",
          "startFrame": 1418,
          "endFrame": 1427
        },
        {
          "word": "you",
          "startFrame": 1428,
          "endFrame": 1437
        },
        {
          "word": "just",
          "startFrame": 1438,
          "endFrame": 1447
        },
        {
          "word": "built",
          "startFrame": 1448,
          "endFrame": 1457
        },
        {
          "word": "a",
          "startFrame": 1458,
          "endFrame": 1467
        },
        {
          "word": "battery",
          "startFrame": 1468,
          "endFrame": 1477
        },
        {
          "word": "out",
          "startFrame": 1478,
          "endFrame": 1486
        },
        {
          "word": "of",
          "startFrame": 1487,
          "endFrame": 1496
        },
        {
          "word": "a",
          "startFrame": 1497,
          "endFrame": 1506
        },
        {
          "word": "pile",
          "startFrame": 1507,
          "endFrame": 1516
        },
        {
          "word": "of",
          "startFrame": 1517,
          "endFrame": 1526
        },
        {
          "word": "rocks.",
          "startFrame": 1527,
          "endFrame": 1536
        }
      ]
    },
    {
      "text": "If you bury a pile of rocks under your house, you have a battery that never dies. Send this to someone whose heating bill hurts.",
      "karaoke": [
        {
          "word": "If",
          "startFrame": 1537,
          "endFrame": 1542
        },
        {
          "word": "you",
          "startFrame": 1543,
          "endFrame": 1546
        },
        {
          "word": "bury",
          "startFrame": 1547,
          "endFrame": 1557
        },
        {
          "word": "a",
          "startFrame": 1558,
          "endFrame": 1563
        },
        {
          "word": "pile",
          "startFrame": 1564,
          "endFrame": 1570
        },
        {
          "word": "of",
          "startFrame": 1571,
          "endFrame": 1576
        },
        {
          "word": "rocks",
          "startFrame": 1577,
          "endFrame": 1584
        },
        {
          "word": "under",
          "startFrame": 1585,
          "endFrame": 1595
        },
        {
          "word": "your",
          "startFrame": 1596,
          "endFrame": 1600
        },
        {
          "word": "house,",
          "startFrame": 1601,
          "endFrame": 1610
        },
        {
          "word": "you",
          "startFrame": 1619,
          "endFrame": 1624
        },
        {
          "word": "have",
          "startFrame": 1625,
          "endFrame": 1631
        },
        {
          "word": "a",
          "startFrame": 1632,
          "endFrame": 1634
        },
        {
          "word": "battery",
          "startFrame": 1635,
          "endFrame": 1646
        },
        {
          "word": "that",
          "startFrame": 1647,
          "endFrame": 1651
        },
        {
          "word": "never",
          "startFrame": 1652,
          "endFrame": 1663
        },
        {
          "word": "dies.",
          "startFrame": 1664,
          "endFrame": 1673
        },
        {
          "word": "Send",
          "startFrame": 1674,
          "endFrame": 1698
        },
        {
          "word": "this",
          "startFrame": 1699,
          "endFrame": 1702
        },
        {
          "word": "to",
          "startFrame": 1703,
          "endFrame": 1706
        },
        {
          "word": "someone",
          "startFrame": 1707,
          "endFrame": 1714
        },
        {
          "word": "whose",
          "startFrame": 1715,
          "endFrame": 1725
        },
        {
          "word": "heating",
          "startFrame": 1726,
          "endFrame": 1733
        },
        {
          "word": "bill",
          "startFrame": 1734,
          "endFrame": 1741
        },
        {
          "word": "hurts.",
          "startFrame": 1742,
          "endFrame": 1752
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-rocks",
      "camera": {
        "from": [
          23.2,
          23.0,
          69.0
        ],
        "to": [
          20.3,
          21.8,
          60.0
        ],
        "lookFrom": [
          -2,
          7,
          0
        ],
        "lookTo": [
          -2,
          7,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1",
      "label": "A BATTERY OF ROCKS",
      "sub": "phrase",
      "startFrame": 0,
      "endFrame": 139
    },
    {
      "line": 1,
      "set": "set-rocks",
      "camera": {
        "from": [
          15.9,
          15.5,
          45.0
        ],
        "to": [
          14.5,
          14.2,
          39.0
        ],
        "lookFrom": [
          -3,
          2,
          2
        ],
        "lookTo": [
          -3,
          2,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1s",
      "label": "ROCKS HOLD HEAT",
      "sub": "phrase",
      "startFrame": 140,
      "endFrame": 245
    },
    {
      "line": 2,
      "set": "set-rocks",
      "camera": {
        "from": [
          18.8,
          13.0,
          51.0
        ],
        "to": [
          15.9,
          11.8,
          43.5
        ],
        "lookFrom": [
          -3,
          1,
          2
        ],
        "lookTo": [
          -3,
          1,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1s",
      "label": "DIG THE PIT",
      "sub": "phrase",
      "startFrame": 246,
      "endFrame": 375
    },
    {
      "line": 3,
      "set": "set-rocks",
      "camera": {
        "from": [
          13.0,
          10.5,
          36.0
        ],
        "to": [
          11.6,
          10.5,
          31.5
        ],
        "lookFrom": [
          -4,
          0,
          2
        ],
        "lookTo": [
          -4,
          0,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1s",
      "label": "HEAT LEAKS OUT",
      "sub": "phrase",
      "startFrame": 376,
      "endFrame": 494
    },
    {
      "line": 4,
      "set": "set-rocks",
      "camera": {
        "from": [
          20.3,
          14.2,
          48.0
        ],
        "to": [
          17.4,
          13.0,
          42.0
        ],
        "lookFrom": [
          -3,
          2,
          2
        ],
        "lookTo": [
          -3,
          2,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2",
      "label": "INSULATE IT",
      "sub": "phrase",
      "startFrame": 495,
      "endFrame": 631
    },
    {
      "line": 5,
      "set": "set-rocks",
      "camera": {
        "from": [
          31.9,
          21.8,
          57.0
        ],
        "to": [
          29.0,
          20.5,
          49.5
        ],
        "lookFrom": [
          8,
          8,
          0
        ],
        "lookTo": [
          8,
          8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3",
      "label": "SOLAR COLLECTOR",
      "sub": "phrase",
      "startFrame": 632,
      "endFrame": 728
    },
    {
      "line": 6,
      "set": "set-rocks",
      "camera": {
        "from": [
          26.1,
          16.8,
          45.0
        ],
        "to": [
          23.2,
          15.5,
          39.0
        ],
        "lookFrom": [
          6,
          4,
          1
        ],
        "lookTo": [
          6,
          4,
          1
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "FAN PUSHES HEAT DOWN",
      "sub": "phrase",
      "startFrame": 729,
      "endFrame": 827
    },
    {
      "line": 7,
      "set": "set-rocks",
      "camera": {
        "from": [
          14.5,
          11.8,
          39.0
        ],
        "to": [
          13.0,
          11.8,
          33.0
        ],
        "lookFrom": [
          -3,
          1,
          2
        ],
        "lookTo": [
          -3,
          1,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "WARM FOR DAYS",
      "sub": "phrase",
      "startFrame": 828,
      "endFrame": 949
    },
    {
      "line": 8,
      "set": "set-rocks",
      "camera": {
        "from": [
          17.4,
          15.5,
          45.0
        ],
        "to": [
          14.5,
          14.2,
          39.0
        ],
        "lookFrom": [
          -6,
          5,
          1
        ],
        "lookTo": [
          -6,
          5,
          1
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4",
      "label": "NEVER SEAL IT WET",
      "sub": "phrase",
      "startFrame": 950,
      "endFrame": 1085
    },
    {
      "line": 9,
      "set": "set-rocks",
      "camera": {
        "from": [
          21.8,
          19.2,
          51.0
        ],
        "to": [
          18.8,
          18.0,
          43.5
        ],
        "lookFrom": [
          0,
          8,
          0
        ],
        "lookTo": [
          0,
          8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4s",
      "label": "THERMOSTAT REVERSES",
      "sub": "phrase",
      "startFrame": 1086,
      "endFrame": 1168
    },
    {
      "line": 10,
      "set": "set-rocks",
      "camera": {
        "from": [
          15.9,
          20.5,
          42.0
        ],
        "to": [
          14.5,
          19.2,
          36.0
        ],
        "lookFrom": [
          -3,
          10,
          0
        ],
        "lookTo": [
          -3,
          10,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage5",
      "label": "WARM AIR RETURNS",
      "sub": "phrase",
      "startFrame": 1169,
      "endFrame": 1288
    },
    {
      "line": 11,
      "set": "set-rocks",
      "camera": {
        "from": [
          27.6,
          24.2,
          66.0
        ],
        "to": [
          24.6,
          23.0,
          57.0
        ],
        "lookFrom": [
          -2,
          9,
          0
        ],
        "lookTo": [
          -2,
          9,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "label": "STORED SUNSHINE",
      "sub": "phrase",
      "startFrame": 1289,
      "endFrame": 1417
    },
    {
      "line": 12,
      "set": "set-rocks",
      "camera": {
        "from": [
          24.6,
          23.0,
          63.0
        ],
        "to": [
          21.8,
          21.8,
          55.5
        ],
        "lookFrom": [
          -2,
          8,
          0
        ],
        "lookTo": [
          -2,
          8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6s",
      "label": "YOU BUILT A BATTERY",
      "sub": "phrase",
      "startFrame": 1418,
      "endFrame": 1536
    },
    {
      "line": 13,
      "set": "set-rocks",
      "camera": {
        "from": [
          23.2,
          23.0,
          69.0
        ],
        "to": [
          20.3,
          21.8,
          60.0
        ],
        "lookFrom": [
          -2,
          7,
          0
        ],
        "lookTo": [
          -2,
          7,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6s",
      "label": "SEND THIS",
      "sub": "phrase",
      "startFrame": 1537,
      "endFrame": 1762
    }
  ],
  "totalFrames": 1763
};
