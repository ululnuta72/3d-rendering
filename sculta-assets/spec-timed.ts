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
  "title": "How Does a Tower Crane Grow Taller by Itself?",
  "niche": "CONSTRUCTION",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 50,
  "character": "none",
  "lines": [
    {
      "text": "This crane is about to lift itself. No bigger crane is coming.",
      "karaoke": [
        {
          "word": "This",
          "startFrame": 0,
          "endFrame": 6
        },
        {
          "word": "crane",
          "startFrame": 7,
          "endFrame": 15
        },
        {
          "word": "is",
          "startFrame": 16,
          "endFrame": 28
        },
        {
          "word": "about",
          "startFrame": 29,
          "endFrame": 35
        },
        {
          "word": "to",
          "startFrame": 36,
          "endFrame": 40
        },
        {
          "word": "lift",
          "startFrame": 41,
          "endFrame": 49
        },
        {
          "word": "itself.",
          "startFrame": 50,
          "endFrame": 61
        },
        {
          "word": "No",
          "startFrame": 76,
          "endFrame": 84
        },
        {
          "word": "bigger",
          "startFrame": 85,
          "endFrame": 94
        },
        {
          "word": "crane",
          "startFrame": 95,
          "endFrame": 103
        },
        {
          "word": "is",
          "startFrame": 104,
          "endFrame": 108
        },
        {
          "word": "coming.",
          "startFrame": 109,
          "endFrame": 117
        }
      ]
    },
    {
      "text": "So how does it grow, one section at a time?",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 133,
          "endFrame": 135
        },
        {
          "word": "how",
          "startFrame": 136,
          "endFrame": 149
        },
        {
          "word": "does",
          "startFrame": 150,
          "endFrame": 152
        },
        {
          "word": "it",
          "startFrame": 153,
          "endFrame": 155
        },
        {
          "word": "grow,",
          "startFrame": 156,
          "endFrame": 164
        },
        {
          "word": "one",
          "startFrame": 179,
          "endFrame": 182
        },
        {
          "word": "section",
          "startFrame": 183,
          "endFrame": 198
        },
        {
          "word": "at",
          "startFrame": 199,
          "endFrame": 203
        },
        {
          "word": "a",
          "startFrame": 204,
          "endFrame": 206
        },
        {
          "word": "time?",
          "startFrame": 207,
          "endFrame": 214
        }
      ]
    },
    {
      "text": "Around the top of the mast sits a steel cage.",
      "karaoke": [
        {
          "word": "Around",
          "startFrame": 229,
          "endFrame": 232
        },
        {
          "word": "the",
          "startFrame": 233,
          "endFrame": 237
        },
        {
          "word": "top",
          "startFrame": 238,
          "endFrame": 246
        },
        {
          "word": "of",
          "startFrame": 247,
          "endFrame": 251
        },
        {
          "word": "the",
          "startFrame": 252,
          "endFrame": 255
        },
        {
          "word": "mast",
          "startFrame": 256,
          "endFrame": 263
        },
        {
          "word": "sits",
          "startFrame": 264,
          "endFrame": 279
        },
        {
          "word": "a",
          "startFrame": 280,
          "endFrame": 287
        },
        {
          "word": "steel",
          "startFrame": 288,
          "endFrame": 302
        },
        {
          "word": "cage.",
          "startFrame": 303,
          "endFrame": 316
        }
      ]
    },
    {
      "text": "First, the whole top is unbolted from the mast.",
      "karaoke": [
        {
          "word": "First,",
          "startFrame": 334,
          "endFrame": 340
        },
        {
          "word": "the",
          "startFrame": 351,
          "endFrame": 355
        },
        {
          "word": "whole",
          "startFrame": 356,
          "endFrame": 364
        },
        {
          "word": "top",
          "startFrame": 365,
          "endFrame": 374
        },
        {
          "word": "is",
          "startFrame": 375,
          "endFrame": 387
        },
        {
          "word": "unbolted",
          "startFrame": 388,
          "endFrame": 409
        },
        {
          "word": "from",
          "startFrame": 410,
          "endFrame": 414
        },
        {
          "word": "the",
          "startFrame": 415,
          "endFrame": 418
        },
        {
          "word": "mast.",
          "startFrame": 419,
          "endFrame": 424
        }
      ]
    },
    {
      "text": "It can weigh a hundred tons, so it must balance perfectly.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 443,
          "endFrame": 453
        },
        {
          "word": "can",
          "startFrame": 454,
          "endFrame": 465
        },
        {
          "word": "weigh",
          "startFrame": 466,
          "endFrame": 476
        },
        {
          "word": "a",
          "startFrame": 477,
          "endFrame": 488
        },
        {
          "word": "hundred",
          "startFrame": 489,
          "endFrame": 500
        },
        {
          "word": "tons,",
          "startFrame": 501,
          "endFrame": 511
        },
        {
          "word": "so",
          "startFrame": 512,
          "endFrame": 523
        },
        {
          "word": "it",
          "startFrame": 524,
          "endFrame": 534
        },
        {
          "word": "must",
          "startFrame": 535,
          "endFrame": 546
        },
        {
          "word": "balance",
          "startFrame": 547,
          "endFrame": 557
        },
        {
          "word": "perfectly.",
          "startFrame": 558,
          "endFrame": 569
        }
      ]
    },
    {
      "text": "The trolley is parked at exactly the right spot.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 577,
          "endFrame": 580
        },
        {
          "word": "trolley",
          "startFrame": 581,
          "endFrame": 590
        },
        {
          "word": "is",
          "startFrame": 591,
          "endFrame": 594
        },
        {
          "word": "parked",
          "startFrame": 595,
          "endFrame": 601
        },
        {
          "word": "at",
          "startFrame": 602,
          "endFrame": 609
        },
        {
          "word": "exactly",
          "startFrame": 610,
          "endFrame": 631
        },
        {
          "word": "the",
          "startFrame": 632,
          "endFrame": 645
        },
        {
          "word": "right",
          "startFrame": 646,
          "endFrame": 651
        },
        {
          "word": "spot.",
          "startFrame": 652,
          "endFrame": 661
        }
      ]
    },
    {
      "text": "A hydraulic ram inside the cage pushes it upward.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 679,
          "endFrame": 681
        },
        {
          "word": "hydraulic",
          "startFrame": 682,
          "endFrame": 694
        },
        {
          "word": "ram",
          "startFrame": 695,
          "endFrame": 706
        },
        {
          "word": "inside",
          "startFrame": 707,
          "endFrame": 721
        },
        {
          "word": "the",
          "startFrame": 722,
          "endFrame": 729
        },
        {
          "word": "cage",
          "startFrame": 730,
          "endFrame": 736
        },
        {
          "word": "pushes",
          "startFrame": 737,
          "endFrame": 753
        },
        {
          "word": "it",
          "startFrame": 754,
          "endFrame": 760
        },
        {
          "word": "upward.",
          "startFrame": 761,
          "endFrame": 771
        }
      ]
    },
    {
      "text": "A gap opens in the mast, one section tall.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 787,
          "endFrame": 797
        },
        {
          "word": "gap",
          "startFrame": 798,
          "endFrame": 807
        },
        {
          "word": "opens",
          "startFrame": 808,
          "endFrame": 817
        },
        {
          "word": "in",
          "startFrame": 818,
          "endFrame": 828
        },
        {
          "word": "the",
          "startFrame": 829,
          "endFrame": 838
        },
        {
          "word": "mast,",
          "startFrame": 839,
          "endFrame": 849
        },
        {
          "word": "one",
          "startFrame": 850,
          "endFrame": 859
        },
        {
          "word": "section",
          "startFrame": 860,
          "endFrame": 869
        },
        {
          "word": "tall.",
          "startFrame": 870,
          "endFrame": 880
        }
      ]
    },
    {
      "text": "The new section rolls in on a rail.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 887,
          "endFrame": 897
        },
        {
          "word": "new",
          "startFrame": 898,
          "endFrame": 908
        },
        {
          "word": "section",
          "startFrame": 909,
          "endFrame": 920
        },
        {
          "word": "rolls",
          "startFrame": 921,
          "endFrame": 931
        },
        {
          "word": "in",
          "startFrame": 932,
          "endFrame": 942
        },
        {
          "word": "on",
          "startFrame": 943,
          "endFrame": 953
        },
        {
          "word": "a",
          "startFrame": 954,
          "endFrame": 965
        },
        {
          "word": "rail.",
          "startFrame": 966,
          "endFrame": 976
        }
      ]
    },
    {
      "text": "It is pinned in place, top and bottom.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 985,
          "endFrame": 987
        },
        {
          "word": "is",
          "startFrame": 988,
          "endFrame": 996
        },
        {
          "word": "pinned",
          "startFrame": 997,
          "endFrame": 1007
        },
        {
          "word": "in",
          "startFrame": 1008,
          "endFrame": 1015
        },
        {
          "word": "place,",
          "startFrame": 1016,
          "endFrame": 1026
        },
        {
          "word": "top",
          "startFrame": 1039,
          "endFrame": 1045
        },
        {
          "word": "and",
          "startFrame": 1046,
          "endFrame": 1056
        },
        {
          "word": "bottom.",
          "startFrame": 1057,
          "endFrame": 1068
        }
      ]
    },
    {
      "text": "The ram lets go. The crane stands taller.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1084,
          "endFrame": 1086
        },
        {
          "word": "ram",
          "startFrame": 1087,
          "endFrame": 1095
        },
        {
          "word": "lets",
          "startFrame": 1096,
          "endFrame": 1104
        },
        {
          "word": "go.",
          "startFrame": 1105,
          "endFrame": 1114
        },
        {
          "word": "The",
          "startFrame": 1129,
          "endFrame": 1133
        },
        {
          "word": "crane",
          "startFrame": 1134,
          "endFrame": 1145
        },
        {
          "word": "stands",
          "startFrame": 1146,
          "endFrame": 1160
        },
        {
          "word": "taller.",
          "startFrame": 1161,
          "endFrame": 1176
        }
      ]
    },
    {
      "text": "Repeat, and the crane climbs with the building.",
      "karaoke": [
        {
          "word": "Repeat,",
          "startFrame": 1192,
          "endFrame": 1199
        },
        {
          "word": "and",
          "startFrame": 1216,
          "endFrame": 1218
        },
        {
          "word": "the",
          "startFrame": 1219,
          "endFrame": 1225
        },
        {
          "word": "crane",
          "startFrame": 1226,
          "endFrame": 1236
        },
        {
          "word": "climbs",
          "startFrame": 1237,
          "endFrame": 1256
        },
        {
          "word": "with",
          "startFrame": 1257,
          "endFrame": 1266
        },
        {
          "word": "the",
          "startFrame": 1267,
          "endFrame": 1272
        },
        {
          "word": "building.",
          "startFrame": 1273,
          "endFrame": 1284
        }
      ]
    },
    {
      "text": "Next time you see one, look for the cage.",
      "karaoke": [
        {
          "word": "Next",
          "startFrame": 1298,
          "endFrame": 1306
        },
        {
          "word": "time",
          "startFrame": 1307,
          "endFrame": 1312
        },
        {
          "word": "you",
          "startFrame": 1313,
          "endFrame": 1315
        },
        {
          "word": "see",
          "startFrame": 1316,
          "endFrame": 1321
        },
        {
          "word": "one,",
          "startFrame": 1322,
          "endFrame": 1330
        },
        {
          "word": "look",
          "startFrame": 1340,
          "endFrame": 1346
        },
        {
          "word": "for",
          "startFrame": 1347,
          "endFrame": 1352
        },
        {
          "word": "the",
          "startFrame": 1353,
          "endFrame": 1356
        },
        {
          "word": "cage.",
          "startFrame": 1357,
          "endFrame": 1367
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-climb-wide",
      "camera": {
        "from": [
          26,
          10,
          58
        ],
        "to": [
          22,
          14,
          50
        ],
        "lookFrom": [
          6,
          20,
          0
        ],
        "lookTo": [
          4,
          23,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 0,
      "endFrame": 130
    },
    {
      "line": 1,
      "set": "set-climb-wide",
      "camera": {
        "from": [
          -30,
          16,
          52
        ],
        "to": [
          -24,
          20,
          46
        ],
        "lookFrom": [
          2,
          24,
          0
        ],
        "lookTo": [
          2,
          25,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 131,
      "endFrame": 226
    },
    {
      "line": 2,
      "set": "set-climb-close",
      "camera": {
        "from": [
          13,
          26,
          20
        ],
        "to": [
          11,
          27,
          17
        ],
        "lookFrom": [
          0,
          22,
          0
        ],
        "lookTo": [
          0,
          23,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 227,
      "endFrame": 334
    },
    {
      "line": 3,
      "set": "set-climb-close",
      "camera": {
        "from": [
          9,
          27,
          14
        ],
        "to": [
          8,
          27.5,
          12.5
        ],
        "lookFrom": [
          0,
          24.5,
          0
        ],
        "lookTo": [
          0,
          24.5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "unbolt",
      "startFrame": 335,
      "endFrame": 442
    },
    {
      "line": 4,
      "set": "set-climb-close",
      "camera": {
        "from": [
          20,
          30,
          34
        ],
        "to": [
          18,
          30,
          30
        ],
        "lookFrom": [
          2,
          26,
          0
        ],
        "lookTo": [
          2,
          26,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "balance",
      "startFrame": 443,
      "endFrame": 575
    },
    {
      "line": 5,
      "set": "set-climb-close",
      "camera": {
        "from": [
          24,
          28,
          22
        ],
        "to": [
          21,
          28,
          19
        ],
        "lookFrom": [
          14,
          23,
          0
        ],
        "lookTo": [
          11,
          23,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "trolley",
      "startFrame": 576,
      "endFrame": 676
    },
    {
      "line": 6,
      "set": "set-climb-close",
      "camera": {
        "from": [
          12,
          27,
          19
        ],
        "to": [
          11,
          30,
          17
        ],
        "lookFrom": [
          0,
          24,
          0
        ],
        "lookTo": [
          0,
          27,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "jack",
      "startFrame": 677,
      "endFrame": 786
    },
    {
      "line": 7,
      "set": "set-climb-close",
      "camera": {
        "from": [
          8.5,
          29,
          13
        ],
        "to": [
          7.5,
          29.5,
          11.5
        ],
        "lookFrom": [
          0,
          27,
          0
        ],
        "lookTo": [
          0,
          27,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "gap",
      "startFrame": 787,
      "endFrame": 886
    },
    {
      "line": 8,
      "set": "set-climb-close",
      "camera": {
        "from": [
          2,
          28,
          21
        ],
        "to": [
          1,
          28.5,
          18
        ],
        "lookFrom": [
          0,
          27,
          2
        ],
        "lookTo": [
          0,
          27,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "slide",
      "startFrame": 887,
      "endFrame": 982
    },
    {
      "line": 9,
      "set": "set-climb-close",
      "camera": {
        "from": [
          7,
          26.5,
          10.5
        ],
        "to": [
          6.2,
          26.5,
          9.5
        ],
        "lookFrom": [
          0,
          25.5,
          0
        ],
        "lookTo": [
          0,
          25.5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "pin",
      "startFrame": 983,
      "endFrame": 1081
    },
    {
      "line": 10,
      "set": "set-climb-close",
      "camera": {
        "from": [
          11,
          30,
          17
        ],
        "to": [
          12,
          31,
          19
        ],
        "lookFrom": [
          0,
          27,
          0
        ],
        "lookTo": [
          0,
          27,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "release",
      "startFrame": 1082,
      "endFrame": 1188
    },
    {
      "line": 11,
      "set": "set-climb-tall",
      "camera": {
        "from": [
          28,
          14,
          62
        ],
        "to": [
          24,
          20,
          54
        ],
        "lookFrom": [
          5,
          24,
          0
        ],
        "lookTo": [
          4,
          28,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 1189,
      "endFrame": 1296
    },
    {
      "line": 12,
      "set": "set-climb-tall",
      "camera": {
        "from": [
          18,
          26,
          40
        ],
        "to": [
          13,
          30,
          30
        ],
        "lookFrom": [
          2,
          30,
          0
        ],
        "lookTo": [
          0,
          34,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 1297,
      "endFrame": 1379
    }
  ],
  "totalFrames": 1380
};
