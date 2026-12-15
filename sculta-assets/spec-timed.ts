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
  "title": "How Does a Tunnel Machine Dig Under a River?",
  "niche": "CONSTRUCTION",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 50,
  "character": "none",
  "lines": [
    {
      "text": "This machine is digging a tunnel under a river.",
      "karaoke": [
        {
          "word": "This",
          "startFrame": 0,
          "endFrame": 9
        },
        {
          "word": "machine",
          "startFrame": 10,
          "endFrame": 20
        },
        {
          "word": "is",
          "startFrame": 21,
          "endFrame": 30
        },
        {
          "word": "digging",
          "startFrame": 31,
          "endFrame": 41
        },
        {
          "word": "a",
          "startFrame": 42,
          "endFrame": 51
        },
        {
          "word": "tunnel",
          "startFrame": 52,
          "endFrame": 61
        },
        {
          "word": "under",
          "startFrame": 62,
          "endFrame": 72
        },
        {
          "word": "a",
          "startFrame": 73,
          "endFrame": 82
        },
        {
          "word": "river.",
          "startFrame": 83,
          "endFrame": 93
        }
      ]
    },
    {
      "text": "Above it: millions of tons of water, waiting for one crack.",
      "karaoke": [
        {
          "word": "Above",
          "startFrame": 95,
          "endFrame": 102
        },
        {
          "word": "it:",
          "startFrame": 103,
          "endFrame": 110
        },
        {
          "word": "millions",
          "startFrame": 120,
          "endFrame": 132
        },
        {
          "word": "of",
          "startFrame": 133,
          "endFrame": 141
        },
        {
          "word": "tons",
          "startFrame": 142,
          "endFrame": 147
        },
        {
          "word": "of",
          "startFrame": 148,
          "endFrame": 153
        },
        {
          "word": "water,",
          "startFrame": 154,
          "endFrame": 163
        },
        {
          "word": "waiting",
          "startFrame": 164,
          "endFrame": 184
        },
        {
          "word": "for",
          "startFrame": 185,
          "endFrame": 195
        },
        {
          "word": "one",
          "startFrame": 196,
          "endFrame": 207
        },
        {
          "word": "crack.",
          "startFrame": 208,
          "endFrame": 217
        }
      ]
    },
    {
      "text": "So how does the river not flood in?",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 232,
          "endFrame": 242
        },
        {
          "word": "how",
          "startFrame": 243,
          "endFrame": 253
        },
        {
          "word": "does",
          "startFrame": 254,
          "endFrame": 264
        },
        {
          "word": "the",
          "startFrame": 265,
          "endFrame": 276
        },
        {
          "word": "river",
          "startFrame": 277,
          "endFrame": 287
        },
        {
          "word": "not",
          "startFrame": 288,
          "endFrame": 298
        },
        {
          "word": "flood",
          "startFrame": 299,
          "endFrame": 309
        },
        {
          "word": "in?",
          "startFrame": 310,
          "endFrame": 321
        }
      ]
    },
    {
      "text": "At the front, a spinning cutterhead chews through soil and rock.",
      "karaoke": [
        {
          "word": "At",
          "startFrame": 322,
          "endFrame": 333
        },
        {
          "word": "the",
          "startFrame": 334,
          "endFrame": 344
        },
        {
          "word": "front,",
          "startFrame": 345,
          "endFrame": 356
        },
        {
          "word": "a",
          "startFrame": 357,
          "endFrame": 367
        },
        {
          "word": "spinning",
          "startFrame": 368,
          "endFrame": 378
        },
        {
          "word": "cutterhead",
          "startFrame": 379,
          "endFrame": 390
        },
        {
          "word": "chews",
          "startFrame": 391,
          "endFrame": 401
        },
        {
          "word": "through",
          "startFrame": 402,
          "endFrame": 413
        },
        {
          "word": "soil",
          "startFrame": 414,
          "endFrame": 424
        },
        {
          "word": "and",
          "startFrame": 425,
          "endFrame": 436
        },
        {
          "word": "rock.",
          "startFrame": 437,
          "endFrame": 447
        }
      ]
    },
    {
      "text": "Behind it, a steel shield holds the ground back.",
      "karaoke": [
        {
          "word": "Behind",
          "startFrame": 449,
          "endFrame": 459
        },
        {
          "word": "it,",
          "startFrame": 460,
          "endFrame": 470
        },
        {
          "word": "a",
          "startFrame": 471,
          "endFrame": 481
        },
        {
          "word": "steel",
          "startFrame": 482,
          "endFrame": 493
        },
        {
          "word": "shield",
          "startFrame": 494,
          "endFrame": 504
        },
        {
          "word": "holds",
          "startFrame": 505,
          "endFrame": 515
        },
        {
          "word": "the",
          "startFrame": 516,
          "endFrame": 526
        },
        {
          "word": "ground",
          "startFrame": 527,
          "endFrame": 537
        },
        {
          "word": "back.",
          "startFrame": 538,
          "endFrame": 549
        }
      ]
    },
    {
      "text": "The chamber stays pressurized, pushing against the water.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 550,
          "endFrame": 562
        },
        {
          "word": "chamber",
          "startFrame": 563,
          "endFrame": 575
        },
        {
          "word": "stays",
          "startFrame": 576,
          "endFrame": 588
        },
        {
          "word": "pressurized,",
          "startFrame": 589,
          "endFrame": 601
        },
        {
          "word": "pushing",
          "startFrame": 602,
          "endFrame": 614
        },
        {
          "word": "against",
          "startFrame": 615,
          "endFrame": 627
        },
        {
          "word": "the",
          "startFrame": 628,
          "endFrame": 641
        },
        {
          "word": "water.",
          "startFrame": 642,
          "endFrame": 654
        }
      ]
    },
    {
      "text": "Hydraulic jacks shove the machine forward, one ring at a time.",
      "karaoke": [
        {
          "word": "Hydraulic",
          "startFrame": 656,
          "endFrame": 670
        },
        {
          "word": "jacks",
          "startFrame": 671,
          "endFrame": 684
        },
        {
          "word": "shove",
          "startFrame": 685,
          "endFrame": 692
        },
        {
          "word": "the",
          "startFrame": 693,
          "endFrame": 699
        },
        {
          "word": "machine",
          "startFrame": 700,
          "endFrame": 706
        },
        {
          "word": "forward,",
          "startFrame": 707,
          "endFrame": 723
        },
        {
          "word": "one",
          "startFrame": 733,
          "endFrame": 738
        },
        {
          "word": "ring",
          "startFrame": 739,
          "endFrame": 749
        },
        {
          "word": "at",
          "startFrame": 750,
          "endFrame": 755
        },
        {
          "word": "a",
          "startFrame": 756,
          "endFrame": 759
        },
        {
          "word": "time.",
          "startFrame": 760,
          "endFrame": 768
        }
      ]
    },
    {
      "text": "Workers bolt curved concrete segments into a ring.",
      "karaoke": [
        {
          "word": "Workers",
          "startFrame": 777,
          "endFrame": 789
        },
        {
          "word": "bolt",
          "startFrame": 790,
          "endFrame": 802
        },
        {
          "word": "curved",
          "startFrame": 803,
          "endFrame": 815
        },
        {
          "word": "concrete",
          "startFrame": 816,
          "endFrame": 828
        },
        {
          "word": "segments",
          "startFrame": 829,
          "endFrame": 841
        },
        {
          "word": "into",
          "startFrame": 842,
          "endFrame": 854
        },
        {
          "word": "a",
          "startFrame": 855,
          "endFrame": 867
        },
        {
          "word": "ring.",
          "startFrame": 868,
          "endFrame": 880
        }
      ]
    },
    {
      "text": "Grout is pumped behind the ring, sealing every gap.",
      "karaoke": [
        {
          "word": "Grout",
          "startFrame": 882,
          "endFrame": 892
        },
        {
          "word": "is",
          "startFrame": 893,
          "endFrame": 904
        },
        {
          "word": "pumped",
          "startFrame": 905,
          "endFrame": 915
        },
        {
          "word": "behind",
          "startFrame": 916,
          "endFrame": 926
        },
        {
          "word": "the",
          "startFrame": 927,
          "endFrame": 938
        },
        {
          "word": "ring,",
          "startFrame": 939,
          "endFrame": 949
        },
        {
          "word": "sealing",
          "startFrame": 950,
          "endFrame": 960
        },
        {
          "word": "every",
          "startFrame": 961,
          "endFrame": 972
        },
        {
          "word": "gap.",
          "startFrame": 973,
          "endFrame": 983
        }
      ]
    },
    {
      "text": "The finished tunnel is watertight before the shield moves on.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 987,
          "endFrame": 988
        },
        {
          "word": "finished",
          "startFrame": 989,
          "endFrame": 999
        },
        {
          "word": "tunnel",
          "startFrame": 1000,
          "endFrame": 1009
        },
        {
          "word": "is",
          "startFrame": 1010,
          "endFrame": 1021
        },
        {
          "word": "watertight",
          "startFrame": 1022,
          "endFrame": 1044
        },
        {
          "word": "before",
          "startFrame": 1045,
          "endFrame": 1063
        },
        {
          "word": "the",
          "startFrame": 1064,
          "endFrame": 1074
        },
        {
          "word": "shield",
          "startFrame": 1075,
          "endFrame": 1082
        },
        {
          "word": "moves",
          "startFrame": 1083,
          "endFrame": 1093
        },
        {
          "word": "on.",
          "startFrame": 1094,
          "endFrame": 1101
        }
      ]
    },
    {
      "text": "Meter by meter, the machine eats its way under the river.",
      "karaoke": [
        {
          "word": "Meter",
          "startFrame": 1108,
          "endFrame": 1117
        },
        {
          "word": "by",
          "startFrame": 1118,
          "endFrame": 1127
        },
        {
          "word": "meter,",
          "startFrame": 1128,
          "endFrame": 1138
        },
        {
          "word": "the",
          "startFrame": 1139,
          "endFrame": 1148
        },
        {
          "word": "machine",
          "startFrame": 1149,
          "endFrame": 1158
        },
        {
          "word": "eats",
          "startFrame": 1159,
          "endFrame": 1169
        },
        {
          "word": "its",
          "startFrame": 1170,
          "endFrame": 1179
        },
        {
          "word": "way",
          "startFrame": 1180,
          "endFrame": 1190
        },
        {
          "word": "under",
          "startFrame": 1191,
          "endFrame": 1200
        },
        {
          "word": "the",
          "startFrame": 1201,
          "endFrame": 1210
        },
        {
          "word": "river.",
          "startFrame": 1211,
          "endFrame": 1221
        }
      ]
    },
    {
      "text": "It can dig for years without ever seeing daylight.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 1222,
          "endFrame": 1232
        },
        {
          "word": "can",
          "startFrame": 1233,
          "endFrame": 1242
        },
        {
          "word": "dig",
          "startFrame": 1243,
          "endFrame": 1252
        },
        {
          "word": "for",
          "startFrame": 1253,
          "endFrame": 1263
        },
        {
          "word": "years",
          "startFrame": 1264,
          "endFrame": 1273
        },
        {
          "word": "without",
          "startFrame": 1274,
          "endFrame": 1284
        },
        {
          "word": "ever",
          "startFrame": 1285,
          "endFrame": 1294
        },
        {
          "word": "seeing",
          "startFrame": 1295,
          "endFrame": 1304
        },
        {
          "word": "daylight.",
          "startFrame": 1305,
          "endFrame": 1315
        }
      ]
    },
    {
      "text": "Next time you ride under a river, thank the shield.",
      "karaoke": [
        {
          "word": "Next",
          "startFrame": 1318,
          "endFrame": 1323
        },
        {
          "word": "time",
          "startFrame": 1324,
          "endFrame": 1329
        },
        {
          "word": "you",
          "startFrame": 1330,
          "endFrame": 1333
        },
        {
          "word": "ride",
          "startFrame": 1334,
          "endFrame": 1339
        },
        {
          "word": "under",
          "startFrame": 1340,
          "endFrame": 1348
        },
        {
          "word": "a",
          "startFrame": 1349,
          "endFrame": 1353
        },
        {
          "word": "river,",
          "startFrame": 1354,
          "endFrame": 1361
        },
        {
          "word": "thank",
          "startFrame": 1378,
          "endFrame": 1381
        },
        {
          "word": "the",
          "startFrame": 1382,
          "endFrame": 1388
        },
        {
          "word": "shield.",
          "startFrame": 1389,
          "endFrame": 1400
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-tbm-wide",
      "camera": {
        "from": [
          30,
          20,
          62
        ],
        "to": [
          26,
          22,
          54
        ],
        "lookFrom": [
          0,
          16,
          0
        ],
        "lookTo": [
          0,
          16,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 0,
      "endFrame": 93
    },
    {
      "line": 1,
      "set": "set-tbm-wide",
      "camera": {
        "from": [
          24,
          14,
          50
        ],
        "to": [
          20,
          18,
          44
        ],
        "lookFrom": [
          0,
          20,
          0
        ],
        "lookTo": [
          0,
          26,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 94,
      "endFrame": 231
    },
    {
      "line": 2,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          16,
          16,
          34
        ],
        "to": [
          13,
          16,
          29
        ],
        "lookFrom": [
          0,
          14,
          0
        ],
        "lookTo": [
          0,
          14,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 232,
      "endFrame": 321
    },
    {
      "line": 3,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          14,
          15,
          18
        ],
        "to": [
          12,
          15,
          15
        ],
        "lookFrom": [
          6,
          13,
          0
        ],
        "lookTo": [
          6,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "spin",
      "startFrame": 322,
      "endFrame": 448
    },
    {
      "line": 4,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          10,
          17,
          22
        ],
        "to": [
          8,
          17,
          19
        ],
        "lookFrom": [
          1,
          13,
          0
        ],
        "lookTo": [
          1,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "shield",
      "startFrame": 449,
      "endFrame": 549
    },
    {
      "line": 5,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          11,
          14,
          14
        ],
        "to": [
          9.5,
          14,
          12
        ],
        "lookFrom": [
          4.8,
          13,
          0
        ],
        "lookTo": [
          4.8,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "pressure",
      "startFrame": 550,
      "endFrame": 654
    },
    {
      "line": 6,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          6,
          16,
          20
        ],
        "to": [
          4,
          16,
          17
        ],
        "lookFrom": [
          -1,
          13,
          0
        ],
        "lookTo": [
          -1,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "advance",
      "startFrame": 655,
      "endFrame": 776
    },
    {
      "line": 7,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          4,
          15,
          17
        ],
        "to": [
          2.5,
          15,
          14.5
        ],
        "lookFrom": [
          -4.4,
          13,
          0
        ],
        "lookTo": [
          -4.4,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "ring",
      "startFrame": 777,
      "endFrame": 881
    },
    {
      "line": 8,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          2,
          14.5,
          14
        ],
        "to": [
          1,
          14.5,
          12
        ],
        "lookFrom": [
          -5.3,
          13,
          0
        ],
        "lookTo": [
          -5.3,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "grout",
      "startFrame": 882,
      "endFrame": 984
    },
    {
      "line": 9,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          12,
          17,
          30
        ],
        "to": [
          10,
          17,
          26
        ],
        "lookFrom": [
          -4,
          13,
          0
        ],
        "lookTo": [
          -4,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 985,
      "endFrame": 1107
    },
    {
      "line": 10,
      "set": "set-tbm-close",
      "camera": {
        "from": [
          18,
          15,
          26
        ],
        "to": [
          15,
          15,
          22
        ],
        "lookFrom": [
          4,
          13,
          0
        ],
        "lookTo": [
          4,
          13,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "dig",
      "startFrame": 1108,
      "endFrame": 1221
    },
    {
      "line": 11,
      "set": "set-tbm-wide",
      "camera": {
        "from": [
          34,
          24,
          68
        ],
        "to": [
          30,
          26,
          60
        ],
        "lookFrom": [
          0,
          17,
          0
        ],
        "lookTo": [
          0,
          17,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 1222,
      "endFrame": 1315
    },
    {
      "line": 12,
      "set": "set-tbm-wide",
      "camera": {
        "from": [
          26,
          18,
          52
        ],
        "to": [
          22,
          19,
          45
        ],
        "lookFrom": [
          2,
          15,
          0
        ],
        "lookTo": [
          2,
          15,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 1316,
      "endFrame": 1408
    }
  ],
  "totalFrames": 1409
};
