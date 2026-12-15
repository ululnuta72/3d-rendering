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
          "endFrame": 7
        },
        {
          "word": "crane",
          "startFrame": 8,
          "endFrame": 16
        },
        {
          "word": "is",
          "startFrame": 17,
          "endFrame": 25
        },
        {
          "word": "about",
          "startFrame": 26,
          "endFrame": 31
        },
        {
          "word": "to",
          "startFrame": 32,
          "endFrame": 37
        },
        {
          "word": "lift",
          "startFrame": 38,
          "endFrame": 46
        },
        {
          "word": "itself.",
          "startFrame": 47,
          "endFrame": 60
        },
        {
          "word": "No",
          "startFrame": 75,
          "endFrame": 82
        },
        {
          "word": "bigger",
          "startFrame": 83,
          "endFrame": 96
        },
        {
          "word": "crane",
          "startFrame": 97,
          "endFrame": 106
        },
        {
          "word": "is",
          "startFrame": 107,
          "endFrame": 112
        },
        {
          "word": "coming.",
          "startFrame": 113,
          "endFrame": 120
        }
      ]
    },
    {
      "text": "And for a few minutes, it won't be attached to anything.",
      "karaoke": [
        {
          "word": "And",
          "startFrame": 129,
          "endFrame": 138
        },
        {
          "word": "for",
          "startFrame": 139,
          "endFrame": 148
        },
        {
          "word": "a",
          "startFrame": 149,
          "endFrame": 157
        },
        {
          "word": "few",
          "startFrame": 158,
          "endFrame": 167
        },
        {
          "word": "minutes,",
          "startFrame": 168,
          "endFrame": 177
        },
        {
          "word": "it",
          "startFrame": 178,
          "endFrame": 187
        },
        {
          "word": "won't",
          "startFrame": 188,
          "endFrame": 197
        },
        {
          "word": "be",
          "startFrame": 198,
          "endFrame": 207
        },
        {
          "word": "attached",
          "startFrame": 208,
          "endFrame": 216
        },
        {
          "word": "to",
          "startFrame": 217,
          "endFrame": 226
        },
        {
          "word": "anything.",
          "startFrame": 227,
          "endFrame": 236
        }
      ]
    },
    {
      "text": "Around the top of the mast sits a steel cage.",
      "karaoke": [
        {
          "word": "Around",
          "startFrame": 238,
          "endFrame": 248
        },
        {
          "word": "the",
          "startFrame": 249,
          "endFrame": 258
        },
        {
          "word": "top",
          "startFrame": 259,
          "endFrame": 269
        },
        {
          "word": "of",
          "startFrame": 270,
          "endFrame": 280
        },
        {
          "word": "the",
          "startFrame": 281,
          "endFrame": 291
        },
        {
          "word": "mast",
          "startFrame": 292,
          "endFrame": 302
        },
        {
          "word": "sits",
          "startFrame": 303,
          "endFrame": 313
        },
        {
          "word": "a",
          "startFrame": 314,
          "endFrame": 324
        },
        {
          "word": "steel",
          "startFrame": 325,
          "endFrame": 335
        },
        {
          "word": "cage.",
          "startFrame": 336,
          "endFrame": 346
        }
      ]
    },
    {
      "text": "First, the whole top is unbolted from the mast.",
      "karaoke": [
        {
          "word": "First,",
          "startFrame": 347,
          "endFrame": 358
        },
        {
          "word": "the",
          "startFrame": 359,
          "endFrame": 369
        },
        {
          "word": "whole",
          "startFrame": 370,
          "endFrame": 380
        },
        {
          "word": "top",
          "startFrame": 381,
          "endFrame": 391
        },
        {
          "word": "is",
          "startFrame": 392,
          "endFrame": 402
        },
        {
          "word": "unbolted",
          "startFrame": 403,
          "endFrame": 414
        },
        {
          "word": "from",
          "startFrame": 415,
          "endFrame": 425
        },
        {
          "word": "the",
          "startFrame": 426,
          "endFrame": 436
        },
        {
          "word": "mast.",
          "startFrame": 437,
          "endFrame": 447
        }
      ]
    },
    {
      "text": "A hundred tons, balanced on one hydraulic ram.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 449,
          "endFrame": 461
        },
        {
          "word": "hundred",
          "startFrame": 462,
          "endFrame": 474
        },
        {
          "word": "tons,",
          "startFrame": 475,
          "endFrame": 487
        },
        {
          "word": "balanced",
          "startFrame": 488,
          "endFrame": 501
        },
        {
          "word": "on",
          "startFrame": 502,
          "endFrame": 514
        },
        {
          "word": "one",
          "startFrame": 515,
          "endFrame": 527
        },
        {
          "word": "hydraulic",
          "startFrame": 528,
          "endFrame": 540
        },
        {
          "word": "ram.",
          "startFrame": 541,
          "endFrame": 553
        }
      ]
    },
    {
      "text": "The trolley is parked at exactly the right spot. One mistake, and it tips.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 555,
          "endFrame": 566
        },
        {
          "word": "trolley",
          "startFrame": 567,
          "endFrame": 577
        },
        {
          "word": "is",
          "startFrame": 578,
          "endFrame": 589
        },
        {
          "word": "parked",
          "startFrame": 590,
          "endFrame": 600
        },
        {
          "word": "at",
          "startFrame": 601,
          "endFrame": 612
        },
        {
          "word": "exactly",
          "startFrame": 613,
          "endFrame": 623
        },
        {
          "word": "the",
          "startFrame": 624,
          "endFrame": 635
        },
        {
          "word": "right",
          "startFrame": 636,
          "endFrame": 647
        },
        {
          "word": "spot.",
          "startFrame": 648,
          "endFrame": 658
        },
        {
          "word": "One",
          "startFrame": 659,
          "endFrame": 670
        },
        {
          "word": "mistake,",
          "startFrame": 671,
          "endFrame": 681
        },
        {
          "word": "and",
          "startFrame": 682,
          "endFrame": 693
        },
        {
          "word": "it",
          "startFrame": 694,
          "endFrame": 704
        },
        {
          "word": "tips.",
          "startFrame": 705,
          "endFrame": 716
        }
      ]
    },
    {
      "text": "Then the ram pushes the entire top upward.",
      "karaoke": [
        {
          "word": "Then",
          "startFrame": 718,
          "endFrame": 728
        },
        {
          "word": "the",
          "startFrame": 729,
          "endFrame": 740
        },
        {
          "word": "ram",
          "startFrame": 741,
          "endFrame": 752
        },
        {
          "word": "pushes",
          "startFrame": 753,
          "endFrame": 763
        },
        {
          "word": "the",
          "startFrame": 764,
          "endFrame": 775
        },
        {
          "word": "entire",
          "startFrame": 776,
          "endFrame": 787
        },
        {
          "word": "top",
          "startFrame": 788,
          "endFrame": 799
        },
        {
          "word": "upward.",
          "startFrame": 800,
          "endFrame": 810
        }
      ]
    },
    {
      "text": "A gap opens in the mast, one section tall.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 815,
          "endFrame": 822
        },
        {
          "word": "gap",
          "startFrame": 823,
          "endFrame": 835
        },
        {
          "word": "opens",
          "startFrame": 836,
          "endFrame": 841
        },
        {
          "word": "in",
          "startFrame": 842,
          "endFrame": 844
        },
        {
          "word": "the",
          "startFrame": 845,
          "endFrame": 851
        },
        {
          "word": "mast,",
          "startFrame": 865,
          "endFrame": 871
        },
        {
          "word": "one",
          "startFrame": 872,
          "endFrame": 882
        },
        {
          "word": "section",
          "startFrame": 883,
          "endFrame": 892
        },
        {
          "word": "tall.",
          "startFrame": 902,
          "endFrame": 906
        }
      ]
    },
    {
      "text": "The new section rolls in on a rail.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 900,
          "endFrame": 910
        },
        {
          "word": "new",
          "startFrame": 911,
          "endFrame": 920
        },
        {
          "word": "section",
          "startFrame": 921,
          "endFrame": 931
        },
        {
          "word": "rolls",
          "startFrame": 932,
          "endFrame": 941
        },
        {
          "word": "in",
          "startFrame": 942,
          "endFrame": 952
        },
        {
          "word": "on",
          "startFrame": 953,
          "endFrame": 962
        },
        {
          "word": "a",
          "startFrame": 963,
          "endFrame": 973
        },
        {
          "word": "rail.",
          "startFrame": 974,
          "endFrame": 983
        }
      ]
    },
    {
      "text": "It is pinned in place, top and bottom.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 986,
          "endFrame": 988
        },
        {
          "word": "is",
          "startFrame": 989,
          "endFrame": 994
        },
        {
          "word": "pinned",
          "startFrame": 995,
          "endFrame": 1003
        },
        {
          "word": "in",
          "startFrame": 1004,
          "endFrame": 1010
        },
        {
          "word": "place,",
          "startFrame": 1011,
          "endFrame": 1018
        },
        {
          "word": "top",
          "startFrame": 1029,
          "endFrame": 1035
        },
        {
          "word": "and",
          "startFrame": 1036,
          "endFrame": 1044
        },
        {
          "word": "bottom.",
          "startFrame": 1045,
          "endFrame": 1055
        }
      ]
    },
    {
      "text": "The ram lets go. The crane stands taller.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1063,
          "endFrame": 1075
        },
        {
          "word": "ram",
          "startFrame": 1076,
          "endFrame": 1088
        },
        {
          "word": "lets",
          "startFrame": 1089,
          "endFrame": 1100
        },
        {
          "word": "go.",
          "startFrame": 1101,
          "endFrame": 1113
        },
        {
          "word": "The",
          "startFrame": 1114,
          "endFrame": 1126
        },
        {
          "word": "crane",
          "startFrame": 1127,
          "endFrame": 1139
        },
        {
          "word": "stands",
          "startFrame": 1140,
          "endFrame": 1151
        },
        {
          "word": "taller.",
          "startFrame": 1152,
          "endFrame": 1164
        }
      ]
    },
    {
      "text": "Repeat every week, and the crane climbs with the building.",
      "karaoke": [
        {
          "word": "Repeat",
          "startFrame": 1166,
          "endFrame": 1175
        },
        {
          "word": "every",
          "startFrame": 1176,
          "endFrame": 1186
        },
        {
          "word": "week,",
          "startFrame": 1187,
          "endFrame": 1197
        },
        {
          "word": "and",
          "startFrame": 1198,
          "endFrame": 1208
        },
        {
          "word": "the",
          "startFrame": 1209,
          "endFrame": 1218
        },
        {
          "word": "crane",
          "startFrame": 1219,
          "endFrame": 1229
        },
        {
          "word": "climbs",
          "startFrame": 1230,
          "endFrame": 1240
        },
        {
          "word": "with",
          "startFrame": 1241,
          "endFrame": 1250
        },
        {
          "word": "the",
          "startFrame": 1251,
          "endFrame": 1261
        },
        {
          "word": "building.",
          "startFrame": 1262,
          "endFrame": 1272
        }
      ]
    },
    {
      "text": "Next time you see one, look for the cage.",
      "karaoke": [
        {
          "word": "Next",
          "startFrame": 1275,
          "endFrame": 1281
        },
        {
          "word": "time",
          "startFrame": 1282,
          "endFrame": 1286
        },
        {
          "word": "you",
          "startFrame": 1287,
          "endFrame": 1289
        },
        {
          "word": "see",
          "startFrame": 1290,
          "endFrame": 1297
        },
        {
          "word": "one,",
          "startFrame": 1298,
          "endFrame": 1305
        },
        {
          "word": "look",
          "startFrame": 1315,
          "endFrame": 1324
        },
        {
          "word": "for",
          "startFrame": 1325,
          "endFrame": 1330
        },
        {
          "word": "the",
          "startFrame": 1331,
          "endFrame": 1334
        },
        {
          "word": "cage.",
          "startFrame": 1335,
          "endFrame": 1345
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
      "endFrame": 128
    },
    {
      "line": 1,
      "set": "set-climb-wide",
      "camera": {
        "from": [
          -16,
          4,
          34
        ],
        "to": [
          -13,
          7,
          29
        ],
        "lookFrom": [
          0,
          26,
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
      "anim": null,
      "startFrame": 129,
      "endFrame": 237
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
      "startFrame": 238,
      "endFrame": 346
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
      "startFrame": 347,
      "endFrame": 448
    },
    {
      "line": 4,
      "set": "set-climb-close",
      "camera": {
        "from": [
          7,
          22,
          11
        ],
        "to": [
          6,
          22.5,
          9.5
        ],
        "lookFrom": [
          0,
          21.5,
          0
        ],
        "lookTo": [
          0,
          22,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "balance",
      "startFrame": 449,
      "endFrame": 554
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
      "startFrame": 555,
      "endFrame": 717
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
      "startFrame": 718,
      "endFrame": 811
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
      "startFrame": 812,
      "endFrame": 899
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
      "startFrame": 900,
      "endFrame": 984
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
      "startFrame": 985,
      "endFrame": 1062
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
      "startFrame": 1063,
      "endFrame": 1165
    },
    {
      "line": 11,
      "set": "set-climb-tall",
      "camera": {
        "from": [
          30,
          10,
          66
        ],
        "to": [
          26,
          22,
          56
        ],
        "lookFrom": [
          5,
          22,
          0
        ],
        "lookTo": [
          4,
          29,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": null,
      "startFrame": 1166,
      "endFrame": 1272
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
      "startFrame": 1273,
      "endFrame": 1358
    }
  ],
  "totalFrames": 1359
};
