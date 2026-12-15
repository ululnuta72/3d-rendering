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
  "title": "Why Bridges Are Built With a Gap",
  "niche": "ENGINEERING",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 65,
  "character": "none",
  "lines": [
    {
      "text": "This bridge is built with a gap in the middle. On purpose.",
      "karaoke": [
        {
          "word": "This",
          "startFrame": 0,
          "endFrame": 9
        },
        {
          "word": "bridge",
          "startFrame": 10,
          "endFrame": 19
        },
        {
          "word": "is",
          "startFrame": 20,
          "endFrame": 29
        },
        {
          "word": "built",
          "startFrame": 30,
          "endFrame": 39
        },
        {
          "word": "with",
          "startFrame": 40,
          "endFrame": 49
        },
        {
          "word": "a",
          "startFrame": 50,
          "endFrame": 59
        },
        {
          "word": "gap",
          "startFrame": 60,
          "endFrame": 69
        },
        {
          "word": "in",
          "startFrame": 70,
          "endFrame": 79
        },
        {
          "word": "the",
          "startFrame": 80,
          "endFrame": 88
        },
        {
          "word": "middle.",
          "startFrame": 89,
          "endFrame": 98
        },
        {
          "word": "On",
          "startFrame": 99,
          "endFrame": 108
        },
        {
          "word": "purpose.",
          "startFrame": 109,
          "endFrame": 118
        }
      ]
    },
    {
      "text": "It looks broken. But that gap is saving the bridge.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 122,
          "endFrame": 124
        },
        {
          "word": "looks",
          "startFrame": 125,
          "endFrame": 129
        },
        {
          "word": "broken.",
          "startFrame": 130,
          "endFrame": 143
        },
        {
          "word": "But",
          "startFrame": 154,
          "endFrame": 157
        },
        {
          "word": "that",
          "startFrame": 158,
          "endFrame": 163
        },
        {
          "word": "gap",
          "startFrame": 164,
          "endFrame": 175
        },
        {
          "word": "is",
          "startFrame": 176,
          "endFrame": 184
        },
        {
          "word": "saving",
          "startFrame": 185,
          "endFrame": 196
        },
        {
          "word": "the",
          "startFrame": 197,
          "endFrame": 202
        },
        {
          "word": "bridge.",
          "startFrame": 203,
          "endFrame": 211
        }
      ]
    },
    {
      "text": "In summer heat, steel and concrete grow. A long deck can grow by inches.",
      "karaoke": [
        {
          "word": "In",
          "startFrame": 219,
          "endFrame": 229
        },
        {
          "word": "summer",
          "startFrame": 230,
          "endFrame": 239
        },
        {
          "word": "heat,",
          "startFrame": 240,
          "endFrame": 250
        },
        {
          "word": "steel",
          "startFrame": 251,
          "endFrame": 260
        },
        {
          "word": "and",
          "startFrame": 261,
          "endFrame": 271
        },
        {
          "word": "concrete",
          "startFrame": 272,
          "endFrame": 281
        },
        {
          "word": "grow.",
          "startFrame": 282,
          "endFrame": 292
        },
        {
          "word": "A",
          "startFrame": 293,
          "endFrame": 303
        },
        {
          "word": "long",
          "startFrame": 304,
          "endFrame": 313
        },
        {
          "word": "deck",
          "startFrame": 314,
          "endFrame": 324
        },
        {
          "word": "can",
          "startFrame": 325,
          "endFrame": 334
        },
        {
          "word": "grow",
          "startFrame": 335,
          "endFrame": 345
        },
        {
          "word": "by",
          "startFrame": 346,
          "endFrame": 355
        },
        {
          "word": "inches.",
          "startFrame": 356,
          "endFrame": 366
        }
      ]
    },
    {
      "text": "With nowhere to go, that force cracks concrete and buckles steel.",
      "karaoke": [
        {
          "word": "With",
          "startFrame": 370,
          "endFrame": 373
        },
        {
          "word": "nowhere",
          "startFrame": 374,
          "endFrame": 386
        },
        {
          "word": "to",
          "startFrame": 387,
          "endFrame": 391
        },
        {
          "word": "go,",
          "startFrame": 392,
          "endFrame": 397
        },
        {
          "word": "that",
          "startFrame": 408,
          "endFrame": 410
        },
        {
          "word": "force",
          "startFrame": 411,
          "endFrame": 420
        },
        {
          "word": "cracks",
          "startFrame": 421,
          "endFrame": 433
        },
        {
          "word": "concrete",
          "startFrame": 434,
          "endFrame": 450
        },
        {
          "word": "and",
          "startFrame": 451,
          "endFrame": 457
        },
        {
          "word": "buckles",
          "startFrame": 458,
          "endFrame": 472
        },
        {
          "word": "steel.",
          "startFrame": 473,
          "endFrame": 483
        }
      ]
    },
    {
      "text": "So engineers leave a planned gap. This is called an expansion joint.",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 496,
          "endFrame": 499
        },
        {
          "word": "engineers",
          "startFrame": 500,
          "endFrame": 514
        },
        {
          "word": "leave",
          "startFrame": 515,
          "endFrame": 523
        },
        {
          "word": "a",
          "startFrame": 524,
          "endFrame": 528
        },
        {
          "word": "planned",
          "startFrame": 529,
          "endFrame": 540
        },
        {
          "word": "gap.",
          "startFrame": 541,
          "endFrame": 549
        },
        {
          "word": "This",
          "startFrame": 561,
          "endFrame": 563
        },
        {
          "word": "is",
          "startFrame": 564,
          "endFrame": 566
        },
        {
          "word": "called",
          "startFrame": 567,
          "endFrame": 571
        },
        {
          "word": "an",
          "startFrame": 572,
          "endFrame": 580
        },
        {
          "word": "expansion",
          "startFrame": 581,
          "endFrame": 599
        },
        {
          "word": "joint.",
          "startFrame": 600,
          "endFrame": 610
        }
      ]
    },
    {
      "text": "In summer, the gap closes. In winter, it opens back up.",
      "karaoke": [
        {
          "word": "In",
          "startFrame": 619,
          "endFrame": 629
        },
        {
          "word": "summer,",
          "startFrame": 630,
          "endFrame": 639
        },
        {
          "word": "the",
          "startFrame": 640,
          "endFrame": 649
        },
        {
          "word": "gap",
          "startFrame": 650,
          "endFrame": 660
        },
        {
          "word": "closes.",
          "startFrame": 661,
          "endFrame": 670
        },
        {
          "word": "In",
          "startFrame": 671,
          "endFrame": 680
        },
        {
          "word": "winter,",
          "startFrame": 681,
          "endFrame": 691
        },
        {
          "word": "it",
          "startFrame": 692,
          "endFrame": 701
        },
        {
          "word": "opens",
          "startFrame": 702,
          "endFrame": 711
        },
        {
          "word": "back",
          "startFrame": 712,
          "endFrame": 722
        },
        {
          "word": "up.",
          "startFrame": 723,
          "endFrame": 732
        }
      ]
    },
    {
      "text": "But cars still have to drive over it, without falling in.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 734,
          "endFrame": 742
        },
        {
          "word": "cars",
          "startFrame": 743,
          "endFrame": 752
        },
        {
          "word": "still",
          "startFrame": 753,
          "endFrame": 762
        },
        {
          "word": "have",
          "startFrame": 763,
          "endFrame": 771
        },
        {
          "word": "to",
          "startFrame": 772,
          "endFrame": 781
        },
        {
          "word": "drive",
          "startFrame": 782,
          "endFrame": 791
        },
        {
          "word": "over",
          "startFrame": 792,
          "endFrame": 800
        },
        {
          "word": "it,",
          "startFrame": 801,
          "endFrame": 810
        },
        {
          "word": "without",
          "startFrame": 811,
          "endFrame": 820
        },
        {
          "word": "falling",
          "startFrame": 821,
          "endFrame": 829
        },
        {
          "word": "in.",
          "startFrame": 830,
          "endFrame": 839
        }
      ]
    },
    {
      "text": "So they add interlocking steel teeth. This is called a finger joint.",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 841,
          "endFrame": 850
        },
        {
          "word": "they",
          "startFrame": 851,
          "endFrame": 860
        },
        {
          "word": "add",
          "startFrame": 861,
          "endFrame": 870
        },
        {
          "word": "interlocking",
          "startFrame": 871,
          "endFrame": 880
        },
        {
          "word": "steel",
          "startFrame": 881,
          "endFrame": 890
        },
        {
          "word": "teeth.",
          "startFrame": 891,
          "endFrame": 900
        },
        {
          "word": "This",
          "startFrame": 901,
          "endFrame": 910
        },
        {
          "word": "is",
          "startFrame": 911,
          "endFrame": 921
        },
        {
          "word": "called",
          "startFrame": 922,
          "endFrame": 931
        },
        {
          "word": "a",
          "startFrame": 932,
          "endFrame": 941
        },
        {
          "word": "finger",
          "startFrame": 942,
          "endFrame": 951
        },
        {
          "word": "joint.",
          "startFrame": 952,
          "endFrame": 961
        }
      ]
    },
    {
      "text": "The teeth slide past each other, and your tires never notice.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 965,
          "endFrame": 966
        },
        {
          "word": "teeth",
          "startFrame": 967,
          "endFrame": 973
        },
        {
          "word": "slide",
          "startFrame": 974,
          "endFrame": 984
        },
        {
          "word": "past",
          "startFrame": 985,
          "endFrame": 993
        },
        {
          "word": "each",
          "startFrame": 994,
          "endFrame": 1000
        },
        {
          "word": "other,",
          "startFrame": 1001,
          "endFrame": 1007
        },
        {
          "word": "and",
          "startFrame": 1018,
          "endFrame": 1021
        },
        {
          "word": "your",
          "startFrame": 1022,
          "endFrame": 1026
        },
        {
          "word": "tires",
          "startFrame": 1027,
          "endFrame": 1035
        },
        {
          "word": "never",
          "startFrame": 1036,
          "endFrame": 1050
        },
        {
          "word": "notice.",
          "startFrame": 1051,
          "endFrame": 1061
        }
      ]
    },
    {
      "text": "Underneath, the whole deck rests on sliding pads. These are called bearings.",
      "karaoke": [
        {
          "word": "Underneath,",
          "startFrame": 1072,
          "endFrame": 1082
        },
        {
          "word": "the",
          "startFrame": 1083,
          "endFrame": 1093
        },
        {
          "word": "whole",
          "startFrame": 1094,
          "endFrame": 1104
        },
        {
          "word": "deck",
          "startFrame": 1105,
          "endFrame": 1116
        },
        {
          "word": "rests",
          "startFrame": 1117,
          "endFrame": 1127
        },
        {
          "word": "on",
          "startFrame": 1128,
          "endFrame": 1138
        },
        {
          "word": "sliding",
          "startFrame": 1139,
          "endFrame": 1149
        },
        {
          "word": "pads.",
          "startFrame": 1150,
          "endFrame": 1160
        },
        {
          "word": "These",
          "startFrame": 1161,
          "endFrame": 1172
        },
        {
          "word": "are",
          "startFrame": 1173,
          "endFrame": 1183
        },
        {
          "word": "called",
          "startFrame": 1184,
          "endFrame": 1194
        },
        {
          "word": "bearings.",
          "startFrame": 1195,
          "endFrame": 1205
        }
      ]
    },
    {
      "text": "The bearings carry thousands of tons, while letting the bridge breathe.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1207,
          "endFrame": 1217
        },
        {
          "word": "bearings",
          "startFrame": 1218,
          "endFrame": 1229
        },
        {
          "word": "carry",
          "startFrame": 1230,
          "endFrame": 1240
        },
        {
          "word": "thousands",
          "startFrame": 1241,
          "endFrame": 1252
        },
        {
          "word": "of",
          "startFrame": 1253,
          "endFrame": 1263
        },
        {
          "word": "tons,",
          "startFrame": 1264,
          "endFrame": 1275
        },
        {
          "word": "while",
          "startFrame": 1276,
          "endFrame": 1286
        },
        {
          "word": "letting",
          "startFrame": 1287,
          "endFrame": 1297
        },
        {
          "word": "the",
          "startFrame": 1298,
          "endFrame": 1309
        },
        {
          "word": "bridge",
          "startFrame": 1310,
          "endFrame": 1320
        },
        {
          "word": "breathe.",
          "startFrame": 1321,
          "endFrame": 1332
        }
      ]
    },
    {
      "text": "That thump you feel on every bridge? That's the joint, doing its job.",
      "karaoke": [
        {
          "word": "That",
          "startFrame": 1333,
          "endFrame": 1343
        },
        {
          "word": "thump",
          "startFrame": 1344,
          "endFrame": 1353
        },
        {
          "word": "you",
          "startFrame": 1354,
          "endFrame": 1363
        },
        {
          "word": "feel",
          "startFrame": 1364,
          "endFrame": 1373
        },
        {
          "word": "on",
          "startFrame": 1374,
          "endFrame": 1383
        },
        {
          "word": "every",
          "startFrame": 1384,
          "endFrame": 1394
        },
        {
          "word": "bridge?",
          "startFrame": 1395,
          "endFrame": 1404
        },
        {
          "word": "That's",
          "startFrame": 1405,
          "endFrame": 1414
        },
        {
          "word": "the",
          "startFrame": 1415,
          "endFrame": 1424
        },
        {
          "word": "joint,",
          "startFrame": 1425,
          "endFrame": 1434
        },
        {
          "word": "doing",
          "startFrame": 1435,
          "endFrame": 1444
        },
        {
          "word": "its",
          "startFrame": 1445,
          "endFrame": 1455
        },
        {
          "word": "job.",
          "startFrame": 1456,
          "endFrame": 1465
        }
      ]
    },
    {
      "text": "The bridge was never broken. It was built to move.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1466,
          "endFrame": 1476
        },
        {
          "word": "bridge",
          "startFrame": 1477,
          "endFrame": 1487
        },
        {
          "word": "was",
          "startFrame": 1488,
          "endFrame": 1498
        },
        {
          "word": "never",
          "startFrame": 1499,
          "endFrame": 1509
        },
        {
          "word": "broken.",
          "startFrame": 1510,
          "endFrame": 1520
        },
        {
          "word": "It",
          "startFrame": 1521,
          "endFrame": 1530
        },
        {
          "word": "was",
          "startFrame": 1531,
          "endFrame": 1541
        },
        {
          "word": "built",
          "startFrame": 1542,
          "endFrame": 1552
        },
        {
          "word": "to",
          "startFrame": 1553,
          "endFrame": 1563
        },
        {
          "word": "move.",
          "startFrame": 1564,
          "endFrame": 1574
        }
      ]
    },
    {
      "text": "What should we build next? Tell me in the comments.",
      "karaoke": [
        {
          "word": "What",
          "startFrame": 1577,
          "endFrame": 1584
        },
        {
          "word": "should",
          "startFrame": 1585,
          "endFrame": 1589
        },
        {
          "word": "we",
          "startFrame": 1590,
          "endFrame": 1593
        },
        {
          "word": "build",
          "startFrame": 1594,
          "endFrame": 1601
        },
        {
          "word": "next?",
          "startFrame": 1602,
          "endFrame": 1611
        },
        {
          "word": "Tell",
          "startFrame": 1630,
          "endFrame": 1633
        },
        {
          "word": "me",
          "startFrame": 1634,
          "endFrame": 1638
        },
        {
          "word": "in",
          "startFrame": 1639,
          "endFrame": 1640
        },
        {
          "word": "the",
          "startFrame": 1641,
          "endFrame": 1642
        },
        {
          "word": "comments.",
          "startFrame": 1643,
          "endFrame": 1650
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-bridge",
      "camera": {
        "from": [
          20,
          22,
          44
        ],
        "to": [
          17,
          21,
          39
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
      "anim": "stage2",
      "label": "BUILT WITH A GAP",
      "sub": "phrase",
      "startFrame": 0,
      "endFrame": 119
    },
    {
      "line": 1,
      "set": "set-bridge",
      "camera": {
        "from": [
          13,
          20,
          30
        ],
        "to": [
          11,
          19,
          26
        ],
        "lookFrom": [
          0,
          15,
          0
        ],
        "lookTo": [
          0,
          15,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2s",
      "label": "IT LOOKS BROKEN",
      "sub": "phrase",
      "startFrame": 120,
      "endFrame": 218
    },
    {
      "line": 2,
      "set": "set-bridge",
      "camera": {
        "from": [
          16,
          24,
          36
        ],
        "to": [
          14,
          23,
          32
        ],
        "lookFrom": [
          0,
          15,
          0
        ],
        "lookTo": [
          0,
          15,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2s",
      "label": "STEEL GROWS IN HEAT",
      "sub": "phrase",
      "startFrame": 219,
      "endFrame": 366
    },
    {
      "line": 3,
      "set": "set-bridge",
      "camera": {
        "from": [
          12,
          19,
          27
        ],
        "to": [
          10,
          18,
          24
        ],
        "lookFrom": [
          -2,
          15,
          0
        ],
        "lookTo": [
          -2,
          15,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2s",
      "label": "NOWHERE TO GO",
      "sub": "phrase",
      "startFrame": 367,
      "endFrame": 492
    },
    {
      "line": 4,
      "set": "set-bridge",
      "camera": {
        "from": [
          10,
          21,
          24
        ],
        "to": [
          9,
          20,
          21
        ],
        "lookFrom": [
          0,
          15.5,
          0
        ],
        "lookTo": [
          0,
          15.5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3",
      "label": "EXPANSION JOINT",
      "sub": "phrase",
      "startFrame": 493,
      "endFrame": 618
    },
    {
      "line": 5,
      "set": "set-bridge",
      "camera": {
        "from": [
          11,
          22,
          26
        ],
        "to": [
          10,
          21,
          23
        ],
        "lookFrom": [
          0,
          15,
          0
        ],
        "lookTo": [
          0,
          15,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "SUMMER CLOSES, WINTER OPENS",
      "sub": "phrase",
      "startFrame": 619,
      "endFrame": 733
    },
    {
      "line": 6,
      "set": "set-bridge",
      "camera": {
        "from": [
          15,
          21,
          32
        ],
        "to": [
          13,
          20,
          28
        ],
        "lookFrom": [
          -4,
          16,
          0
        ],
        "lookTo": [
          -4,
          16,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "CARS DRIVE OVER IT",
      "sub": "phrase",
      "startFrame": 734,
      "endFrame": 840
    },
    {
      "line": 7,
      "set": "set-bridge",
      "camera": {
        "from": [
          8,
          22,
          18
        ],
        "to": [
          7,
          21,
          16
        ],
        "lookFrom": [
          0,
          15.8,
          0
        ],
        "lookTo": [
          0,
          15.8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "FINGER JOINT",
      "sub": "phrase",
      "startFrame": 841,
      "endFrame": 962
    },
    {
      "line": 8,
      "set": "set-bridge",
      "camera": {
        "from": [
          14,
          20,
          28
        ],
        "to": [
          12,
          19,
          25
        ],
        "lookFrom": [
          -5,
          16.5,
          0
        ],
        "lookTo": [
          -5,
          16.5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3s",
      "label": "TEETH SLIDE PAST",
      "sub": "phrase",
      "startFrame": 963,
      "endFrame": 1071
    },
    {
      "line": 9,
      "set": "set-bridge",
      "camera": {
        "from": [
          18,
          13,
          34
        ],
        "to": [
          16,
          13,
          30
        ],
        "lookFrom": [
          0,
          11,
          0
        ],
        "lookTo": [
          0,
          11,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4",
      "label": "BEARINGS",
      "sub": "phrase",
      "startFrame": 1072,
      "endFrame": 1206
    },
    {
      "line": 10,
      "set": "set-bridge",
      "camera": {
        "from": [
          20,
          15,
          38
        ],
        "to": [
          18,
          15,
          34
        ],
        "lookFrom": [
          0,
          12,
          0
        ],
        "lookTo": [
          0,
          12,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage4s",
      "label": "THOUSANDS OF TONS",
      "sub": "phrase",
      "startFrame": 1207,
      "endFrame": 1332
    },
    {
      "line": 11,
      "set": "set-bridge",
      "camera": {
        "from": [
          17,
          21,
          36
        ],
        "to": [
          15,
          20,
          32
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
      "anim": "stage5",
      "label": "THAT THUMP?",
      "sub": "phrase",
      "startFrame": 1333,
      "endFrame": 1465
    },
    {
      "line": 12,
      "set": "set-bridge",
      "camera": {
        "from": [
          22,
          23,
          48
        ],
        "to": [
          19,
          22,
          42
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
      "anim": "stage6",
      "label": "BUILT TO MOVE",
      "sub": "phrase",
      "startFrame": 1466,
      "endFrame": 1574
    },
    {
      "line": 13,
      "set": "set-bridge",
      "camera": {
        "from": [
          18,
          21,
          40
        ],
        "to": [
          16,
          20,
          35
        ],
        "lookFrom": [
          0,
          14.5,
          0
        ],
        "lookTo": [
          0,
          14.5,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6s",
      "label": "BUILD WHAT NEXT?",
      "sub": "phrase",
      "startFrame": 1575,
      "endFrame": 1662
    }
  ],
  "totalFrames": 1663
};
