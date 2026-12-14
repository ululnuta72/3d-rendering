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
  "character": "Adi, flat 2D cartoon engineer, oversized egg head, blue hard hat, orange vest",
  "language": "en",
  "lines": [
    {
      "text": "Adi hangs fifteen tons of concrete behind his crane.",
      "karaoke": [
        {
          "word": "Adi",
          "startFrame": 0,
          "endFrame": 9
        },
        {
          "word": "hangs",
          "startFrame": 10,
          "endFrame": 14
        },
        {
          "word": "fifteen",
          "startFrame": 15,
          "endFrame": 28
        },
        {
          "word": "tons",
          "startFrame": 29,
          "endFrame": 39
        },
        {
          "word": "of",
          "startFrame": 40,
          "endFrame": 45
        },
        {
          "word": "concrete",
          "startFrame": 46,
          "endFrame": 54
        },
        {
          "word": "behind",
          "startFrame": 55,
          "endFrame": 63
        },
        {
          "word": "his",
          "startFrame": 64,
          "endFrame": 69
        },
        {
          "word": "crane.",
          "startFrame": 70,
          "endFrame": 75
        }
      ]
    },
    {
      "text": "On purpose. It lifts nothing.",
      "karaoke": [
        {
          "word": "On",
          "startFrame": 92,
          "endFrame": 93
        },
        {
          "word": "purpose.",
          "startFrame": 94,
          "endFrame": 100
        },
        {
          "word": "It",
          "startFrame": 113,
          "endFrame": 115
        },
        {
          "word": "lifts",
          "startFrame": 116,
          "endFrame": 130
        },
        {
          "word": "nothing.",
          "startFrame": 131,
          "endFrame": 145
        }
      ]
    },
    {
      "text": "Two cranes. One tower. Winner takes the contract.",
      "karaoke": [
        {
          "word": "Two",
          "startFrame": 160,
          "endFrame": 163
        },
        {
          "word": "cranes.",
          "startFrame": 164,
          "endFrame": 171
        },
        {
          "word": "One",
          "startFrame": 182,
          "endFrame": 184
        },
        {
          "word": "tower.",
          "startFrame": 185,
          "endFrame": 192
        },
        {
          "word": "Winner",
          "startFrame": 206,
          "endFrame": 209
        },
        {
          "word": "takes",
          "startFrame": 210,
          "endFrame": 215
        },
        {
          "word": "the",
          "startFrame": 216,
          "endFrame": 219
        },
        {
          "word": "contract.",
          "startFrame": 220,
          "endFrame": 229
        }
      ]
    },
    {
      "text": "The rival's crane is perfect. All muscle, no baggage.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 244,
          "endFrame": 246
        },
        {
          "word": "rival's",
          "startFrame": 247,
          "endFrame": 255
        },
        {
          "word": "crane",
          "startFrame": 256,
          "endFrame": 260
        },
        {
          "word": "is",
          "startFrame": 261,
          "endFrame": 264
        },
        {
          "word": "perfect.",
          "startFrame": 265,
          "endFrame": 275
        },
        {
          "word": "All",
          "startFrame": 285,
          "endFrame": 288
        },
        {
          "word": "muscle,",
          "startFrame": 289,
          "endFrame": 295
        },
        {
          "word": "no",
          "startFrame": 304,
          "endFrame": 307
        },
        {
          "word": "baggage.",
          "startFrame": 308,
          "endFrame": 316
        }
      ]
    },
    {
      "text": "And the biggest beam is still coming.",
      "karaoke": [
        {
          "word": "And",
          "startFrame": 332,
          "endFrame": 337
        },
        {
          "word": "the",
          "startFrame": 338,
          "endFrame": 342
        },
        {
          "word": "biggest",
          "startFrame": 343,
          "endFrame": 354
        },
        {
          "word": "beam",
          "startFrame": 355,
          "endFrame": 363
        },
        {
          "word": "is",
          "startFrame": 364,
          "endFrame": 374
        },
        {
          "word": "still",
          "startFrame": 375,
          "endFrame": 385
        },
        {
          "word": "coming.",
          "startFrame": 386,
          "endFrame": 397
        }
      ]
    },
    {
      "text": "The boss laughs. \"Cranes lift. They don't seesaw.\"",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 409,
          "endFrame": 418
        },
        {
          "word": "boss",
          "startFrame": 419,
          "endFrame": 428
        },
        {
          "word": "laughs.",
          "startFrame": 429,
          "endFrame": 439
        },
        {
          "word": "\"Cranes",
          "startFrame": 440,
          "endFrame": 449
        },
        {
          "word": "lift.",
          "startFrame": 450,
          "endFrame": 459
        },
        {
          "word": "They",
          "startFrame": 460,
          "endFrame": 469
        },
        {
          "word": "don't",
          "startFrame": 470,
          "endFrame": 480
        },
        {
          "word": "seesaw.\"",
          "startFrame": 481,
          "endFrame": 490
        }
      ]
    },
    {
      "text": "The crew calls Adi's crane \"the seesaw.\"",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 495,
          "endFrame": 506
        },
        {
          "word": "crew",
          "startFrame": 507,
          "endFrame": 517
        },
        {
          "word": "calls",
          "startFrame": 518,
          "endFrame": 528
        },
        {
          "word": "Adi's",
          "startFrame": 529,
          "endFrame": 539
        },
        {
          "word": "crane",
          "startFrame": 540,
          "endFrame": 550
        },
        {
          "word": "\"the",
          "startFrame": 551,
          "endFrame": 561
        },
        {
          "word": "seesaw.\"",
          "startFrame": 562,
          "endFrame": 572
        }
      ]
    },
    {
      "text": "Adi says nothing. He adds another block.",
      "karaoke": [
        {
          "word": "Adi",
          "startFrame": 580,
          "endFrame": 585
        },
        {
          "word": "says",
          "startFrame": 586,
          "endFrame": 591
        },
        {
          "word": "nothing.",
          "startFrame": 592,
          "endFrame": 604
        },
        {
          "word": "He",
          "startFrame": 615,
          "endFrame": 617
        },
        {
          "word": "adds",
          "startFrame": 618,
          "endFrame": 625
        },
        {
          "word": "another",
          "startFrame": 626,
          "endFrame": 635
        },
        {
          "word": "block.",
          "startFrame": 636,
          "endFrame": 645
        }
      ]
    },
    {
      "text": "The perfect crane lifts beam after beam.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 660,
          "endFrame": 661
        },
        {
          "word": "perfect",
          "startFrame": 662,
          "endFrame": 673
        },
        {
          "word": "crane",
          "startFrame": 674,
          "endFrame": 682
        },
        {
          "word": "lifts",
          "startFrame": 683,
          "endFrame": 691
        },
        {
          "word": "beam",
          "startFrame": 692,
          "endFrame": 703
        },
        {
          "word": "after",
          "startFrame": 704,
          "endFrame": 716
        },
        {
          "word": "beam.",
          "startFrame": 717,
          "endFrame": 724
        }
      ]
    },
    {
      "text": "Twice as fast. Twice as heavy.",
      "karaoke": [
        {
          "word": "Twice",
          "startFrame": 742,
          "endFrame": 748
        },
        {
          "word": "as",
          "startFrame": 749,
          "endFrame": 756
        },
        {
          "word": "fast.",
          "startFrame": 757,
          "endFrame": 762
        },
        {
          "word": "Twice",
          "startFrame": 777,
          "endFrame": 785
        },
        {
          "word": "as",
          "startFrame": 786,
          "endFrame": 792
        },
        {
          "word": "heavy.",
          "startFrame": 793,
          "endFrame": 797
        }
      ]
    },
    {
      "text": "The crowd cheers for the perfect crane.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 807,
          "endFrame": 817
        },
        {
          "word": "crowd",
          "startFrame": 818,
          "endFrame": 827
        },
        {
          "word": "cheers",
          "startFrame": 828,
          "endFrame": 837
        },
        {
          "word": "for",
          "startFrame": 838,
          "endFrame": 848
        },
        {
          "word": "the",
          "startFrame": 849,
          "endFrame": 858
        },
        {
          "word": "perfect",
          "startFrame": 859,
          "endFrame": 868
        },
        {
          "word": "crane.",
          "startFrame": 869,
          "endFrame": 879
        }
      ]
    },
    {
      "text": "Adi's crane creeps. Slow and steady.",
      "karaoke": [
        {
          "word": "Adi's",
          "startFrame": 884,
          "endFrame": 897
        },
        {
          "word": "crane",
          "startFrame": 898,
          "endFrame": 910
        },
        {
          "word": "creeps.",
          "startFrame": 911,
          "endFrame": 924
        },
        {
          "word": "Slow",
          "startFrame": 925,
          "endFrame": 937
        },
        {
          "word": "and",
          "startFrame": 938,
          "endFrame": 951
        },
        {
          "word": "steady.",
          "startFrame": 952,
          "endFrame": 964
        }
      ]
    },
    {
      "text": "By lunch, nobody watches Adi anymore.",
      "karaoke": [
        {
          "word": "By",
          "startFrame": 973,
          "endFrame": 975
        },
        {
          "word": "lunch,",
          "startFrame": 976,
          "endFrame": 982
        },
        {
          "word": "nobody",
          "startFrame": 991,
          "endFrame": 1000
        },
        {
          "word": "watches",
          "startFrame": 1001,
          "endFrame": 1012
        },
        {
          "word": "Adi",
          "startFrame": 1013,
          "endFrame": 1024
        },
        {
          "word": "anymore.",
          "startFrame": 1025,
          "endFrame": 1035
        }
      ]
    },
    {
      "text": "So Adi balances a ruler on a cup.",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 1048,
          "endFrame": 1051
        },
        {
          "word": "Adi",
          "startFrame": 1052,
          "endFrame": 1071
        },
        {
          "word": "balances",
          "startFrame": 1072,
          "endFrame": 1084
        },
        {
          "word": "a",
          "startFrame": 1085,
          "endFrame": 1090
        },
        {
          "word": "ruler",
          "startFrame": 1091,
          "endFrame": 1099
        },
        {
          "word": "on",
          "startFrame": 1100,
          "endFrame": 1110
        },
        {
          "word": "a",
          "startFrame": 1111,
          "endFrame": 1113
        },
        {
          "word": "cup.",
          "startFrame": 1114,
          "endFrame": 1118
        }
      ]
    },
    {
      "text": "One coin on the end. It crashes down.",
      "karaoke": [
        {
          "word": "One",
          "startFrame": 1133,
          "endFrame": 1138
        },
        {
          "word": "coin",
          "startFrame": 1139,
          "endFrame": 1144
        },
        {
          "word": "on",
          "startFrame": 1145,
          "endFrame": 1149
        },
        {
          "word": "the",
          "startFrame": 1150,
          "endFrame": 1152
        },
        {
          "word": "end.",
          "startFrame": 1153,
          "endFrame": 1159
        },
        {
          "word": "It",
          "startFrame": 1168,
          "endFrame": 1170
        },
        {
          "word": "crashes",
          "startFrame": 1171,
          "endFrame": 1183
        },
        {
          "word": "down.",
          "startFrame": 1184,
          "endFrame": 1193
        }
      ]
    },
    {
      "text": "One coin behind. It floats, perfectly still.",
      "karaoke": [
        {
          "word": "One",
          "startFrame": 1207,
          "endFrame": 1211
        },
        {
          "word": "coin",
          "startFrame": 1212,
          "endFrame": 1219
        },
        {
          "word": "behind.",
          "startFrame": 1220,
          "endFrame": 1230
        },
        {
          "word": "It",
          "startFrame": 1241,
          "endFrame": 1244
        },
        {
          "word": "floats,",
          "startFrame": 1245,
          "endFrame": 1255
        },
        {
          "word": "perfectly",
          "startFrame": 1256,
          "endFrame": 1280
        },
        {
          "word": "still.",
          "startFrame": 1281,
          "endFrame": 1291
        }
      ]
    },
    {
      "text": "\"Cute trick,\" the boss snorts.",
      "karaoke": [
        {
          "word": "\"Cute",
          "startFrame": 1304,
          "endFrame": 1310
        },
        {
          "word": "trick,\"",
          "startFrame": 1311,
          "endFrame": 1320
        },
        {
          "word": "the",
          "startFrame": 1329,
          "endFrame": 1330
        },
        {
          "word": "boss",
          "startFrame": 1331,
          "endFrame": 1336
        },
        {
          "word": "snorts.",
          "startFrame": 1337,
          "endFrame": 1347
        }
      ]
    },
    {
      "text": "Adi stacks coin after coin. Still floating.",
      "karaoke": [
        {
          "word": "Adi",
          "startFrame": 1363,
          "endFrame": 1371
        },
        {
          "word": "stacks",
          "startFrame": 1372,
          "endFrame": 1378
        },
        {
          "word": "coin",
          "startFrame": 1379,
          "endFrame": 1390
        },
        {
          "word": "after",
          "startFrame": 1391,
          "endFrame": 1398
        },
        {
          "word": "coin.",
          "startFrame": 1399,
          "endFrame": 1405
        },
        {
          "word": "Still",
          "startFrame": 1415,
          "endFrame": 1424
        },
        {
          "word": "floating.",
          "startFrame": 1425,
          "endFrame": 1436
        }
      ]
    },
    {
      "text": "Meanwhile, the biggest beam finally arrives.",
      "karaoke": [
        {
          "word": "Meanwhile,",
          "startFrame": 1452,
          "endFrame": 1460
        },
        {
          "word": "the",
          "startFrame": 1470,
          "endFrame": 1471
        },
        {
          "word": "biggest",
          "startFrame": 1472,
          "endFrame": 1483
        },
        {
          "word": "beam",
          "startFrame": 1484,
          "endFrame": 1491
        },
        {
          "word": "finally",
          "startFrame": 1492,
          "endFrame": 1511
        },
        {
          "word": "arrives.",
          "startFrame": 1512,
          "endFrame": 1523
        }
      ]
    },
    {
      "text": "The perfect crane hooks it at the very tip.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1538,
          "endFrame": 1542
        },
        {
          "word": "perfect",
          "startFrame": 1543,
          "endFrame": 1554
        },
        {
          "word": "crane",
          "startFrame": 1555,
          "endFrame": 1563
        },
        {
          "word": "hooks",
          "startFrame": 1564,
          "endFrame": 1576
        },
        {
          "word": "it",
          "startFrame": 1577,
          "endFrame": 1581
        },
        {
          "word": "at",
          "startFrame": 1582,
          "endFrame": 1584
        },
        {
          "word": "the",
          "startFrame": 1585,
          "endFrame": 1587
        },
        {
          "word": "very",
          "startFrame": 1588,
          "endFrame": 1598
        },
        {
          "word": "tip.",
          "startFrame": 1599,
          "endFrame": 1606
        }
      ]
    },
    {
      "text": "The cable screams. The tower groans.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1619,
          "endFrame": 1632
        },
        {
          "word": "cable",
          "startFrame": 1633,
          "endFrame": 1645
        },
        {
          "word": "screams.",
          "startFrame": 1646,
          "endFrame": 1658
        },
        {
          "word": "The",
          "startFrame": 1659,
          "endFrame": 1672
        },
        {
          "word": "tower",
          "startFrame": 1673,
          "endFrame": 1685
        },
        {
          "word": "groans.",
          "startFrame": 1686,
          "endFrame": 1698
        }
      ]
    },
    {
      "text": "Adi's crane lifts its beam without a wobble.",
      "karaoke": [
        {
          "word": "Adi's",
          "startFrame": 1716,
          "endFrame": 1721
        },
        {
          "word": "crane",
          "startFrame": 1722,
          "endFrame": 1732
        },
        {
          "word": "lifts",
          "startFrame": 1733,
          "endFrame": 1739
        },
        {
          "word": "its",
          "startFrame": 1740,
          "endFrame": 1746
        },
        {
          "word": "beam",
          "startFrame": 1747,
          "endFrame": 1762
        },
        {
          "word": "without",
          "startFrame": 1763,
          "endFrame": 1767
        },
        {
          "word": "a",
          "startFrame": 1768,
          "endFrame": 1776
        },
        {
          "word": "wobble.",
          "startFrame": 1783,
          "endFrame": 1788
        }
      ]
    },
    {
      "text": "The perfect crane lifts, and its feet leave the ground.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1785,
          "endFrame": 1792
        },
        {
          "word": "perfect",
          "startFrame": 1793,
          "endFrame": 1801
        },
        {
          "word": "crane",
          "startFrame": 1802,
          "endFrame": 1810
        },
        {
          "word": "lifts,",
          "startFrame": 1811,
          "endFrame": 1819
        },
        {
          "word": "and",
          "startFrame": 1820,
          "endFrame": 1827
        },
        {
          "word": "its",
          "startFrame": 1828,
          "endFrame": 1836
        },
        {
          "word": "feet",
          "startFrame": 1837,
          "endFrame": 1845
        },
        {
          "word": "leave",
          "startFrame": 1846,
          "endFrame": 1853
        },
        {
          "word": "the",
          "startFrame": 1854,
          "endFrame": 1862
        },
        {
          "word": "ground.",
          "startFrame": 1863,
          "endFrame": 1871
        }
      ]
    },
    {
      "text": "The whole tower tips toward the street.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1878,
          "endFrame": 1882
        },
        {
          "word": "whole",
          "startFrame": 1883,
          "endFrame": 1888
        },
        {
          "word": "tower",
          "startFrame": 1889,
          "endFrame": 1900
        },
        {
          "word": "tips",
          "startFrame": 1901,
          "endFrame": 1912
        },
        {
          "word": "toward",
          "startFrame": 1913,
          "endFrame": 1921
        },
        {
          "word": "the",
          "startFrame": 1922,
          "endFrame": 1926
        },
        {
          "word": "street.",
          "startFrame": 1927,
          "endFrame": 1932
        }
      ]
    }
  ],
  "niche": "WHAT IF",
  "shots": [
    {
      "anim": null,
      "camera": {
        "from": [
          -38,
          34,
          52
        ],
        "lookFrom": [
          -9,
          38,
          0
        ],
        "lookTo": [
          -10,
          37,
          0
        ],
        "to": [
          -26,
          30,
          40
        ]
      },
      "char": "char-adi-point",
      "charPos": "BL",
      "line": 0,
      "set": "set-crane-hero",
      "startFrame": 0,
      "endFrame": 87
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -24,
          40,
          30
        ],
        "lookFrom": [
          -11,
          39,
          0
        ],
        "lookTo": [
          -11,
          39,
          0
        ],
        "to": [
          -19,
          39,
          22
        ]
      },
      "char": null,
      "charPos": null,
      "line": 1,
      "set": "set-crane-hero",
      "startFrame": 88,
      "endFrame": 157
    },
    {
      "anim": null,
      "camera": {
        "from": [
          0,
          18,
          105
        ],
        "lookFrom": [
          0,
          22,
          -6
        ],
        "lookTo": [
          0,
          22,
          -6
        ],
        "to": [
          0,
          34,
          95
        ]
      },
      "char": null,
      "charPos": null,
      "line": 2,
      "set": "set-site-wide",
      "startFrame": 158,
      "endFrame": 241
    },
    {
      "anim": null,
      "camera": {
        "from": [
          30,
          26,
          58
        ],
        "lookFrom": [
          10,
          24,
          0
        ],
        "lookTo": [
          10,
          24,
          0
        ],
        "to": [
          8,
          30,
          52
        ]
      },
      "char": null,
      "charPos": null,
      "line": 3,
      "set": "set-crane-rival",
      "startFrame": 242,
      "endFrame": 329
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -16,
          6,
          26
        ],
        "lookFrom": [
          2,
          3,
          0
        ],
        "lookTo": [
          2,
          3,
          0
        ],
        "to": [
          -8,
          5,
          19
        ]
      },
      "char": null,
      "charPos": null,
      "line": 4,
      "set": "set-beam",
      "startFrame": 330,
      "endFrame": 408
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -20,
          4,
          70
        ],
        "lookFrom": [
          0,
          26,
          -4
        ],
        "lookTo": [
          0,
          26,
          -4
        ],
        "to": [
          -14,
          6,
          58
        ]
      },
      "char": "char-boss-laugh",
      "charPos": "BR",
      "line": 5,
      "set": "set-site-wide",
      "startFrame": 409,
      "endFrame": 494
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -34,
          36,
          48
        ],
        "lookFrom": [
          -10,
          37,
          0
        ],
        "lookTo": [
          -10,
          37,
          0
        ],
        "to": [
          -22,
          34,
          44
        ]
      },
      "char": "char-crew-cheer",
      "charPos": "BL",
      "line": 6,
      "set": "set-crane-hero",
      "startFrame": 495,
      "endFrame": 576
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -22,
          38,
          34
        ],
        "lookFrom": [
          -11,
          38,
          0
        ],
        "lookTo": [
          -11,
          38,
          0
        ],
        "to": [
          -17,
          38,
          26
        ]
      },
      "char": "char-adi-push",
      "charPos": "BL",
      "line": 7,
      "set": "set-crane-hero",
      "startFrame": 577,
      "endFrame": 656
    },
    {
      "anim": null,
      "camera": {
        "from": [
          26,
          8,
          50
        ],
        "lookFrom": [
          18,
          26,
          0
        ],
        "lookTo": [
          20,
          34,
          0
        ],
        "to": [
          24,
          30,
          46
        ]
      },
      "char": null,
      "charPos": null,
      "line": 8,
      "set": "set-crane-rival",
      "startFrame": 657,
      "endFrame": 739
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -26,
          30,
          92
        ],
        "lookFrom": [
          0,
          24,
          -4
        ],
        "lookTo": [
          0,
          24,
          -4
        ],
        "to": [
          26,
          30,
          92
        ]
      },
      "char": null,
      "charPos": null,
      "line": 9,
      "set": "set-site-wide",
      "startFrame": 740,
      "endFrame": 806
    },
    {
      "anim": null,
      "camera": {
        "from": [
          6,
          3,
          52
        ],
        "lookFrom": [
          14,
          30,
          0
        ],
        "lookTo": [
          14,
          30,
          0
        ],
        "to": [
          10,
          5,
          42
        ]
      },
      "char": "char-crew-cheer",
      "charPos": "BL",
      "line": 10,
      "set": "set-crane-rival",
      "startFrame": 807,
      "endFrame": 883
    },
    {
      "anim": null,
      "camera": {
        "from": [
          20,
          24,
          60
        ],
        "lookFrom": [
          8,
          26,
          0
        ],
        "lookTo": [
          8,
          26,
          0
        ],
        "to": [
          16,
          23,
          50
        ]
      },
      "char": null,
      "charPos": null,
      "line": 11,
      "set": "set-crane-hero",
      "startFrame": 884,
      "endFrame": 969
    },
    {
      "anim": null,
      "camera": {
        "from": [
          14,
          20,
          58
        ],
        "lookFrom": [
          6,
          22,
          0
        ],
        "lookTo": [
          6,
          22,
          0
        ],
        "to": [
          22,
          26,
          84
        ]
      },
      "char": "char-adi-folded",
      "charPos": "BL",
      "line": 12,
      "set": "set-crane-hero",
      "startFrame": 970,
      "endFrame": 1045
    },
    {
      "anim": null,
      "camera": {
        "from": [
          0.55,
          1.35,
          1.15
        ],
        "lookFrom": [
          0,
          0.95,
          0
        ],
        "lookTo": [
          0,
          0.95,
          0
        ],
        "to": [
          0.4,
          1.25,
          0.85
        ]
      },
      "char": "char-adi-table",
      "charPos": "BL",
      "line": 13,
      "set": "set-proof-a",
      "startFrame": 1046,
      "endFrame": 1130
    },
    {
      "anim": "ruler-crash",
      "camera": {
        "from": [
          0.4,
          1.25,
          0.85
        ],
        "lookFrom": [
          0.05,
          0.92,
          0
        ],
        "lookTo": [
          0.05,
          0.92,
          0
        ],
        "to": [
          0.34,
          1.18,
          0.72
        ]
      },
      "char": null,
      "charPos": null,
      "line": 14,
      "set": "set-proof-a",
      "startFrame": 1131,
      "endFrame": 1204
    },
    {
      "anim": null,
      "camera": {
        "from": [
          0.45,
          1.28,
          0.9
        ],
        "lookFrom": [
          -0.02,
          0.95,
          0
        ],
        "lookTo": [
          -0.02,
          0.95,
          0
        ],
        "to": [
          0.36,
          1.2,
          0.74
        ]
      },
      "char": null,
      "charPos": null,
      "line": 15,
      "set": "set-proof-b",
      "startFrame": 1205,
      "endFrame": 1301
    },
    {
      "anim": null,
      "camera": {
        "from": [
          0.7,
          1.5,
          1.5
        ],
        "lookFrom": [
          0,
          0.95,
          0
        ],
        "lookTo": [
          0,
          0.95,
          0
        ],
        "to": [
          0.6,
          1.4,
          1.3
        ]
      },
      "char": "char-boss-snort",
      "charPos": "BR",
      "line": 16,
      "set": "set-proof-b",
      "startFrame": 1302,
      "endFrame": 1360
    },
    {
      "anim": null,
      "camera": {
        "from": [
          -0.45,
          1.2,
          0.8
        ],
        "lookFrom": [
          -0.18,
          0.96,
          0
        ],
        "lookTo": [
          -0.18,
          0.96,
          0
        ],
        "to": [
          -0.36,
          1.14,
          0.64
        ]
      },
      "char": "char-adi-smile",
      "charPos": "BR",
      "line": 17,
      "set": "set-proof-c",
      "startFrame": 1361,
      "endFrame": 1449
    },
    {
      "anim": null,
      "camera": {
        "from": [
          18,
          7,
          30
        ],
        "lookFrom": [
          0,
          3.5,
          0
        ],
        "lookTo": [
          0,
          3.5,
          0
        ],
        "to": [
          -6,
          6,
          26
        ]
      },
      "char": null,
      "charPos": null,
      "line": 18,
      "set": "set-beam",
      "startFrame": 1450,
      "endFrame": 1537
    },
    {
      "anim": null,
      "camera": {
        "from": [
          28,
          28,
          36
        ],
        "lookFrom": [
          35,
          34,
          0
        ],
        "lookTo": [
          35,
          34,
          0
        ],
        "to": [
          32,
          33,
          27
        ]
      },
      "char": null,
      "charPos": null,
      "line": 19,
      "set": "set-crane-rival",
      "startFrame": 1538,
      "endFrame": 1618
    },
    {
      "anim": "shake",
      "camera": {
        "from": [
          10,
          40,
          26
        ],
        "lookFrom": [
          4,
          42,
          0
        ],
        "lookTo": [
          4,
          42,
          0
        ],
        "to": [
          12,
          41,
          22
        ]
      },
      "char": null,
      "charPos": null,
      "line": 20,
      "set": "set-crane-rival",
      "startFrame": 1619,
      "endFrame": 1703
    },
    {
      "anim": null,
      "camera": {
        "from": [
          18,
          14,
          56
        ],
        "lookFrom": [
          10,
          28,
          0
        ],
        "lookTo": [
          10,
          28,
          0
        ],
        "to": [
          16,
          26,
          52
        ]
      },
      "char": "char-adi-folded",
      "charPos": "BL",
      "line": 21,
      "set": "set-crane-hero",
      "startFrame": 1704,
      "endFrame": 1784
    },
    {
      "anim": "tip-1",
      "camera": {
        "from": [
          16,
          10,
          58
        ],
        "lookFrom": [
          8,
          20,
          0
        ],
        "lookTo": [
          8,
          20,
          0
        ],
        "to": [
          18,
          14,
          54
        ]
      },
      "char": null,
      "charPos": null,
      "line": 22,
      "set": "set-tip",
      "startFrame": 1785,
      "endFrame": 1875
    },
    {
      "anim": "tip-2",
      "camera": {
        "from": [
          18,
          14,
          54
        ],
        "lookFrom": [
          10,
          22,
          0
        ],
        "lookTo": [
          10,
          22,
          0
        ],
        "to": [
          20,
          16,
          50
        ]
      },
      "char": null,
      "charPos": null,
      "line": 23,
      "set": "set-tip",
      "startFrame": 1876,
      "endFrame": 1940
    }
  ],
  "target_duration_seconds": 63,
  "title": "Why Perfect Cranes Don't Work",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 1941
};
