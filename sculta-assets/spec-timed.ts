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
  "title": "What Happens If You Fall Through the Earth?",
  "niche": "WHAT IF",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 50,
  "character": "fall guy",
  "lines": [
    {
      "text": "What happens if you jump into a hole through the Earth?",
      "karaoke": [
        {
          "word": "What",
          "startFrame": 0,
          "endFrame": 8
        },
        {
          "word": "happens",
          "startFrame": 9,
          "endFrame": 17
        },
        {
          "word": "if",
          "startFrame": 18,
          "endFrame": 26
        },
        {
          "word": "you",
          "startFrame": 27,
          "endFrame": 35
        },
        {
          "word": "jump",
          "startFrame": 36,
          "endFrame": 44
        },
        {
          "word": "into",
          "startFrame": 45,
          "endFrame": 53
        },
        {
          "word": "a",
          "startFrame": 54,
          "endFrame": 62
        },
        {
          "word": "hole",
          "startFrame": 63,
          "endFrame": 71
        },
        {
          "word": "through",
          "startFrame": 72,
          "endFrame": 80
        },
        {
          "word": "the",
          "startFrame": 81,
          "endFrame": 90
        },
        {
          "word": "Earth?",
          "startFrame": 91,
          "endFrame": 99
        }
      ]
    },
    {
      "text": "For the first minute, you just fall. Faster and faster.",
      "karaoke": [
        {
          "word": "For",
          "startFrame": 102,
          "endFrame": 102
        },
        {
          "word": "the",
          "startFrame": 103,
          "endFrame": 105
        },
        {
          "word": "first",
          "startFrame": 106,
          "endFrame": 114
        },
        {
          "word": "minute,",
          "startFrame": 115,
          "endFrame": 125
        },
        {
          "word": "you",
          "startFrame": 136,
          "endFrame": 138
        },
        {
          "word": "just",
          "startFrame": 139,
          "endFrame": 149
        },
        {
          "word": "fall.",
          "startFrame": 150,
          "endFrame": 163
        },
        {
          "word": "Faster",
          "startFrame": 164,
          "endFrame": 193
        },
        {
          "word": "and",
          "startFrame": 194,
          "endFrame": 202
        },
        {
          "word": "faster.",
          "startFrame": 203,
          "endFrame": 220
        }
      ]
    },
    {
      "text": "Deep in the mantle, the walls around you glow orange.",
      "karaoke": [
        {
          "word": "Deep",
          "startFrame": 229,
          "endFrame": 241
        },
        {
          "word": "in",
          "startFrame": 242,
          "endFrame": 254
        },
        {
          "word": "the",
          "startFrame": 255,
          "endFrame": 266
        },
        {
          "word": "mantle,",
          "startFrame": 267,
          "endFrame": 279
        },
        {
          "word": "the",
          "startFrame": 280,
          "endFrame": 292
        },
        {
          "word": "walls",
          "startFrame": 293,
          "endFrame": 305
        },
        {
          "word": "around",
          "startFrame": 306,
          "endFrame": 317
        },
        {
          "word": "you",
          "startFrame": 318,
          "endFrame": 330
        },
        {
          "word": "glow",
          "startFrame": 331,
          "endFrame": 343
        },
        {
          "word": "orange.",
          "startFrame": 344,
          "endFrame": 355
        }
      ]
    },
    {
      "text": "Near the core, it's as hot as the surface of the Sun.",
      "karaoke": [
        {
          "word": "Near",
          "startFrame": 357,
          "endFrame": 364
        },
        {
          "word": "the",
          "startFrame": 365,
          "endFrame": 373
        },
        {
          "word": "core,",
          "startFrame": 374,
          "endFrame": 381
        },
        {
          "word": "it's",
          "startFrame": 382,
          "endFrame": 389
        },
        {
          "word": "as",
          "startFrame": 390,
          "endFrame": 397
        },
        {
          "word": "hot",
          "startFrame": 398,
          "endFrame": 406
        },
        {
          "word": "as",
          "startFrame": 407,
          "endFrame": 414
        },
        {
          "word": "the",
          "startFrame": 415,
          "endFrame": 422
        },
        {
          "word": "surface",
          "startFrame": 423,
          "endFrame": 431
        },
        {
          "word": "of",
          "startFrame": 432,
          "endFrame": 439
        },
        {
          "word": "the",
          "startFrame": 440,
          "endFrame": 447
        },
        {
          "word": "Sun.",
          "startFrame": 448,
          "endFrame": 456
        }
      ]
    },
    {
      "text": "But you don't stop. Gravity keeps pulling you to the center.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 458,
          "endFrame": 460
        },
        {
          "word": "you",
          "startFrame": 461,
          "endFrame": 466
        },
        {
          "word": "don't",
          "startFrame": 467,
          "endFrame": 471
        },
        {
          "word": "stop.",
          "startFrame": 472,
          "endFrame": 481
        },
        {
          "word": "Gravity",
          "startFrame": 495,
          "endFrame": 503
        },
        {
          "word": "keeps",
          "startFrame": 504,
          "endFrame": 514
        },
        {
          "word": "pulling",
          "startFrame": 515,
          "endFrame": 527
        },
        {
          "word": "you",
          "startFrame": 528,
          "endFrame": 533
        },
        {
          "word": "to",
          "startFrame": 534,
          "endFrame": 536
        },
        {
          "word": "the",
          "startFrame": 537,
          "endFrame": 541
        },
        {
          "word": "center.",
          "startFrame": 542,
          "endFrame": 549
        }
      ]
    },
    {
      "text": "At the exact center, you weigh nothing at all.",
      "karaoke": [
        {
          "word": "At",
          "startFrame": 559,
          "endFrame": 568
        },
        {
          "word": "the",
          "startFrame": 569,
          "endFrame": 578
        },
        {
          "word": "exact",
          "startFrame": 579,
          "endFrame": 588
        },
        {
          "word": "center,",
          "startFrame": 589,
          "endFrame": 598
        },
        {
          "word": "you",
          "startFrame": 599,
          "endFrame": 608
        },
        {
          "word": "weigh",
          "startFrame": 609,
          "endFrame": 618
        },
        {
          "word": "nothing",
          "startFrame": 619,
          "endFrame": 628
        },
        {
          "word": "at",
          "startFrame": 629,
          "endFrame": 638
        },
        {
          "word": "all.",
          "startFrame": 639,
          "endFrame": 648
        }
      ]
    },
    {
      "text": "And you're moving at eight kilometers per second.",
      "karaoke": [
        {
          "word": "And",
          "startFrame": 651,
          "endFrame": 657
        },
        {
          "word": "you're",
          "startFrame": 658,
          "endFrame": 663
        },
        {
          "word": "moving",
          "startFrame": 664,
          "endFrame": 672
        },
        {
          "word": "at",
          "startFrame": 673,
          "endFrame": 678
        },
        {
          "word": "eight",
          "startFrame": 679,
          "endFrame": 688
        },
        {
          "word": "kilometers",
          "startFrame": 689,
          "endFrame": 705
        },
        {
          "word": "per",
          "startFrame": 706,
          "endFrame": 715
        },
        {
          "word": "second.",
          "startFrame": 716,
          "endFrame": 728
        }
      ]
    },
    {
      "text": "Now gravity flips, and it drags you back down.",
      "karaoke": [
        {
          "word": "Now",
          "startFrame": 739,
          "endFrame": 748
        },
        {
          "word": "gravity",
          "startFrame": 749,
          "endFrame": 759
        },
        {
          "word": "flips,",
          "startFrame": 760,
          "endFrame": 770
        },
        {
          "word": "and",
          "startFrame": 771,
          "endFrame": 780
        },
        {
          "word": "it",
          "startFrame": 781,
          "endFrame": 791
        },
        {
          "word": "drags",
          "startFrame": 792,
          "endFrame": 802
        },
        {
          "word": "you",
          "startFrame": 803,
          "endFrame": 812
        },
        {
          "word": "back",
          "startFrame": 813,
          "endFrame": 823
        },
        {
          "word": "down.",
          "startFrame": 824,
          "endFrame": 834
        }
      ]
    },
    {
      "text": "You slow down, and almost reach the other side.",
      "karaoke": [
        {
          "word": "You",
          "startFrame": 838,
          "endFrame": 844
        },
        {
          "word": "slow",
          "startFrame": 845,
          "endFrame": 855
        },
        {
          "word": "down,",
          "startFrame": 869,
          "endFrame": 873
        },
        {
          "word": "and",
          "startFrame": 874,
          "endFrame": 895
        },
        {
          "word": "almost",
          "startFrame": 896,
          "endFrame": 904
        },
        {
          "word": "reach",
          "startFrame": 905,
          "endFrame": 912
        },
        {
          "word": "the",
          "startFrame": 913,
          "endFrame": 916
        },
        {
          "word": "other",
          "startFrame": 917,
          "endFrame": 928
        },
        {
          "word": "side.",
          "startFrame": 937,
          "endFrame": 945
        }
      ]
    },
    {
      "text": "Almost. You stop just short, then fall back again.",
      "karaoke": [
        {
          "word": "Almost.",
          "startFrame": 935,
          "endFrame": 947
        },
        {
          "word": "You",
          "startFrame": 948,
          "endFrame": 960
        },
        {
          "word": "stop",
          "startFrame": 961,
          "endFrame": 972
        },
        {
          "word": "just",
          "startFrame": 973,
          "endFrame": 985
        },
        {
          "word": "short,",
          "startFrame": 986,
          "endFrame": 998
        },
        {
          "word": "then",
          "startFrame": 999,
          "endFrame": 1010
        },
        {
          "word": "fall",
          "startFrame": 1011,
          "endFrame": 1023
        },
        {
          "word": "back",
          "startFrame": 1024,
          "endFrame": 1036
        },
        {
          "word": "again.",
          "startFrame": 1037,
          "endFrame": 1048
        }
      ]
    },
    {
      "text": "Back and forth, forever, like a human pendulum.",
      "karaoke": [
        {
          "word": "Back",
          "startFrame": 1050,
          "endFrame": 1061
        },
        {
          "word": "and",
          "startFrame": 1062,
          "endFrame": 1073
        },
        {
          "word": "forth,",
          "startFrame": 1074,
          "endFrame": 1085
        },
        {
          "word": "forever,",
          "startFrame": 1086,
          "endFrame": 1098
        },
        {
          "word": "like",
          "startFrame": 1099,
          "endFrame": 1110
        },
        {
          "word": "a",
          "startFrame": 1111,
          "endFrame": 1122
        },
        {
          "word": "human",
          "startFrame": 1123,
          "endFrame": 1134
        },
        {
          "word": "pendulum.",
          "startFrame": 1135,
          "endFrame": 1146
        }
      ]
    },
    {
      "text": "One full trip takes about forty-two minutes.",
      "karaoke": [
        {
          "word": "One",
          "startFrame": 1148,
          "endFrame": 1160
        },
        {
          "word": "full",
          "startFrame": 1161,
          "endFrame": 1174
        },
        {
          "word": "trip",
          "startFrame": 1175,
          "endFrame": 1187
        },
        {
          "word": "takes",
          "startFrame": 1188,
          "endFrame": 1200
        },
        {
          "word": "about",
          "startFrame": 1201,
          "endFrame": 1214
        },
        {
          "word": "forty-two",
          "startFrame": 1215,
          "endFrame": 1227
        },
        {
          "word": "minutes.",
          "startFrame": 1228,
          "endFrame": 1240
        }
      ]
    },
    {
      "text": "So never jump in. The Earth will keep you.",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 1241,
          "endFrame": 1249
        },
        {
          "word": "never",
          "startFrame": 1250,
          "endFrame": 1267
        },
        {
          "word": "jump",
          "startFrame": 1268,
          "endFrame": 1276
        },
        {
          "word": "in.",
          "startFrame": 1277,
          "endFrame": 1283
        },
        {
          "word": "The",
          "startFrame": 1294,
          "endFrame": 1296
        },
        {
          "word": "Earth",
          "startFrame": 1297,
          "endFrame": 1308
        },
        {
          "word": "will",
          "startFrame": 1309,
          "endFrame": 1315
        },
        {
          "word": "keep",
          "startFrame": 1316,
          "endFrame": 1325
        },
        {
          "word": "you.",
          "startFrame": 1326,
          "endFrame": 1334
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-earth",
      "camera": {
        "from": [
          16,
          66,
          34
        ],
        "to": [
          13,
          65,
          29
        ],
        "lookFrom": [
          0,
          60,
          0
        ],
        "lookTo": [
          0,
          60,
          0
        ]
      },
      "char": "char-fall-stand",
      "charPos": null,
      "anim": null,
      "charAnim": "stand",
      "charScale": 0.8,
      "startFrame": 0,
      "endFrame": 99
    },
    {
      "line": 1,
      "set": "set-earth",
      "camera": {
        "from": [
          10,
          54,
          24
        ],
        "to": [
          9,
          50,
          21
        ],
        "lookFrom": [
          0,
          52,
          0
        ],
        "lookTo": [
          0,
          48,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "fall",
      "charScale": 0.85,
      "startFrame": 100,
      "endFrame": 228
    },
    {
      "line": 2,
      "set": "set-earth",
      "camera": {
        "from": [
          11,
          46,
          25
        ],
        "to": [
          10,
          42,
          22
        ],
        "lookFrom": [
          0,
          44,
          0
        ],
        "lookTo": [
          0,
          40,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "fall-fast",
      "charScale": 0.85,
      "startFrame": 229,
      "endFrame": 356
    },
    {
      "line": 3,
      "set": "set-earth",
      "camera": {
        "from": [
          12,
          36,
          26
        ],
        "to": [
          11,
          33,
          23
        ],
        "lookFrom": [
          0,
          34,
          0
        ],
        "lookTo": [
          0,
          31,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "fall-fast",
      "charScale": 0.85,
      "startFrame": 357,
      "endFrame": 456
    },
    {
      "line": 4,
      "set": "set-earth",
      "camera": {
        "from": [
          13,
          30,
          30
        ],
        "to": [
          12,
          30,
          26
        ],
        "lookFrom": [
          0,
          30,
          0
        ],
        "lookTo": [
          0,
          30,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "fall",
      "charScale": 0.85,
      "startFrame": 457,
      "endFrame": 558
    },
    {
      "line": 5,
      "set": "set-earth",
      "camera": {
        "from": [
          9,
          30,
          20
        ],
        "to": [
          8,
          30,
          17
        ],
        "lookFrom": [
          0,
          30,
          0
        ],
        "lookTo": [
          0,
          30,
          0
        ]
      },
      "char": "char-fall-float",
      "charPos": null,
      "anim": null,
      "charAnim": "float",
      "charScale": 0.9,
      "startFrame": 559,
      "endFrame": 648
    },
    {
      "line": 6,
      "set": "set-earth",
      "camera": {
        "from": [
          14,
          26,
          28
        ],
        "to": [
          12,
          22,
          24
        ],
        "lookFrom": [
          0,
          25,
          0
        ],
        "lookTo": [
          0,
          21,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "fall-fast",
      "charScale": 0.85,
      "startFrame": 649,
      "endFrame": 738
    },
    {
      "line": 7,
      "set": "set-earth",
      "camera": {
        "from": [
          11,
          18,
          24
        ],
        "to": [
          10,
          15,
          21
        ],
        "lookFrom": [
          0,
          17,
          0
        ],
        "lookTo": [
          0,
          14,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "rise",
      "charScale": 0.85,
      "startFrame": 739,
      "endFrame": 834
    },
    {
      "line": 8,
      "set": "set-earth",
      "camera": {
        "from": [
          12,
          8,
          26
        ],
        "to": [
          11,
          6,
          23
        ],
        "lookFrom": [
          0,
          6,
          0
        ],
        "lookTo": [
          0,
          4,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "rise",
      "charScale": 0.85,
      "startFrame": 835,
      "endFrame": 934
    },
    {
      "line": 9,
      "set": "set-earth",
      "camera": {
        "from": [
          13,
          10,
          28
        ],
        "to": [
          12,
          12,
          25
        ],
        "lookFrom": [
          0,
          7,
          0
        ],
        "lookTo": [
          0,
          7,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "sink-back",
      "charScale": 0.85,
      "startFrame": 935,
      "endFrame": 1049
    },
    {
      "line": 10,
      "set": "set-earth",
      "camera": {
        "from": [
          30,
          32,
          74
        ],
        "to": [
          27,
          31,
          67
        ],
        "lookFrom": [
          0,
          30,
          0
        ],
        "lookTo": [
          0,
          30,
          0
        ]
      },
      "char": "char-fall-scream",
      "charPos": null,
      "anim": null,
      "charAnim": "pendulum",
      "charScale": 0.55,
      "startFrame": 1050,
      "endFrame": 1147
    },
    {
      "line": 11,
      "set": "set-earth",
      "camera": {
        "from": [
          26,
          34,
          64
        ],
        "to": [
          23,
          33,
          57
        ],
        "lookFrom": [
          0,
          31,
          0
        ],
        "lookTo": [
          0,
          31,
          0
        ]
      },
      "char": "char-fall-float",
      "charPos": null,
      "anim": null,
      "charAnim": "pendulum",
      "charScale": 0.55,
      "startFrame": 1148,
      "endFrame": 1241
    },
    {
      "line": 12,
      "set": "set-earth",
      "camera": {
        "from": [
          15,
          66,
          32
        ],
        "to": [
          13,
          65,
          28
        ],
        "lookFrom": [
          0,
          60,
          0
        ],
        "lookTo": [
          0,
          60,
          0
        ]
      },
      "char": "char-fall-stand",
      "charPos": null,
      "anim": null,
      "charAnim": "stand",
      "charScale": 0.8,
      "startFrame": 1242,
      "endFrame": 1340
    }
  ],
  "totalFrames": 1341
};
