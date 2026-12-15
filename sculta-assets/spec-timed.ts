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
      "text": "In summer heat, steel grows. A long deck can grow by inches.",
      "karaoke": [
        {
          "word": "In",
          "startFrame": 219,
          "endFrame": 230
        },
        {
          "word": "summer",
          "startFrame": 231,
          "endFrame": 243
        },
        {
          "word": "heat,",
          "startFrame": 244,
          "endFrame": 255
        },
        {
          "word": "steel",
          "startFrame": 256,
          "endFrame": 267
        },
        {
          "word": "grows.",
          "startFrame": 268,
          "endFrame": 280
        },
        {
          "word": "A",
          "startFrame": 281,
          "endFrame": 292
        },
        {
          "word": "long",
          "startFrame": 293,
          "endFrame": 304
        },
        {
          "word": "deck",
          "startFrame": 305,
          "endFrame": 317
        },
        {
          "word": "can",
          "startFrame": 318,
          "endFrame": 329
        },
        {
          "word": "grow",
          "startFrame": 330,
          "endFrame": 341
        },
        {
          "word": "by",
          "startFrame": 342,
          "endFrame": 354
        },
        {
          "word": "inches.",
          "startFrame": 355,
          "endFrame": 366
        }
      ]
    },
    {
      "text": "But never lock both ends solid. The force cracks concrete and buckles steel.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 367,
          "endFrame": 376
        },
        {
          "word": "never",
          "startFrame": 377,
          "endFrame": 386
        },
        {
          "word": "lock",
          "startFrame": 387,
          "endFrame": 395
        },
        {
          "word": "both",
          "startFrame": 396,
          "endFrame": 405
        },
        {
          "word": "ends",
          "startFrame": 406,
          "endFrame": 414
        },
        {
          "word": "solid.",
          "startFrame": 415,
          "endFrame": 424
        },
        {
          "word": "The",
          "startFrame": 425,
          "endFrame": 434
        },
        {
          "word": "force",
          "startFrame": 435,
          "endFrame": 443
        },
        {
          "word": "cracks",
          "startFrame": 444,
          "endFrame": 453
        },
        {
          "word": "concrete",
          "startFrame": 454,
          "endFrame": 462
        },
        {
          "word": "and",
          "startFrame": 463,
          "endFrame": 472
        },
        {
          "word": "buckles",
          "startFrame": 473,
          "endFrame": 482
        },
        {
          "word": "steel.",
          "startFrame": 483,
          "endFrame": 491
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
      "text": "Summer closes it. Winter opens it back up.",
      "karaoke": [
        {
          "word": "Summer",
          "startFrame": 619,
          "endFrame": 633
        },
        {
          "word": "closes",
          "startFrame": 634,
          "endFrame": 647
        },
        {
          "word": "it.",
          "startFrame": 648,
          "endFrame": 661
        },
        {
          "word": "Winter",
          "startFrame": 662,
          "endFrame": 675
        },
        {
          "word": "opens",
          "startFrame": 676,
          "endFrame": 689
        },
        {
          "word": "it",
          "startFrame": 690,
          "endFrame": 704
        },
        {
          "word": "back",
          "startFrame": 705,
          "endFrame": 718
        },
        {
          "word": "up.",
          "startFrame": 719,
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
      "text": "The teeth slide past each other. Your tires never notice.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 963,
          "endFrame": 973
        },
        {
          "word": "teeth",
          "startFrame": 974,
          "endFrame": 983
        },
        {
          "word": "slide",
          "startFrame": 984,
          "endFrame": 994
        },
        {
          "word": "past",
          "startFrame": 995,
          "endFrame": 1005
        },
        {
          "word": "each",
          "startFrame": 1006,
          "endFrame": 1016
        },
        {
          "word": "other.",
          "startFrame": 1017,
          "endFrame": 1027
        },
        {
          "word": "Your",
          "startFrame": 1028,
          "endFrame": 1038
        },
        {
          "word": "tires",
          "startFrame": 1039,
          "endFrame": 1048
        },
        {
          "word": "never",
          "startFrame": 1049,
          "endFrame": 1059
        },
        {
          "word": "notice.",
          "startFrame": 1060,
          "endFrame": 1070
        }
      ]
    },
    {
      "text": "Underneath, the deck rests on sliding pads. These are called bearings.",
      "karaoke": [
        {
          "word": "Underneath,",
          "startFrame": 1072,
          "endFrame": 1083
        },
        {
          "word": "the",
          "startFrame": 1084,
          "endFrame": 1095
        },
        {
          "word": "deck",
          "startFrame": 1096,
          "endFrame": 1107
        },
        {
          "word": "rests",
          "startFrame": 1108,
          "endFrame": 1120
        },
        {
          "word": "on",
          "startFrame": 1121,
          "endFrame": 1132
        },
        {
          "word": "sliding",
          "startFrame": 1133,
          "endFrame": 1144
        },
        {
          "word": "pads.",
          "startFrame": 1145,
          "endFrame": 1156
        },
        {
          "word": "These",
          "startFrame": 1157,
          "endFrame": 1169
        },
        {
          "word": "are",
          "startFrame": 1170,
          "endFrame": 1181
        },
        {
          "word": "called",
          "startFrame": 1182,
          "endFrame": 1193
        },
        {
          "word": "bearings.",
          "startFrame": 1194,
          "endFrame": 1205
        }
      ]
    },
    {
      "text": "They carry thousands of tons, while letting the bridge breathe.",
      "karaoke": [
        {
          "word": "They",
          "startFrame": 1207,
          "endFrame": 1219
        },
        {
          "word": "carry",
          "startFrame": 1220,
          "endFrame": 1231
        },
        {
          "word": "thousands",
          "startFrame": 1232,
          "endFrame": 1244
        },
        {
          "word": "of",
          "startFrame": 1245,
          "endFrame": 1256
        },
        {
          "word": "tons,",
          "startFrame": 1257,
          "endFrame": 1269
        },
        {
          "word": "while",
          "startFrame": 1270,
          "endFrame": 1281
        },
        {
          "word": "letting",
          "startFrame": 1282,
          "endFrame": 1294
        },
        {
          "word": "the",
          "startFrame": 1295,
          "endFrame": 1307
        },
        {
          "word": "bridge",
          "startFrame": 1308,
          "endFrame": 1319
        },
        {
          "word": "breathe.",
          "startFrame": 1320,
          "endFrame": 1332
        }
      ]
    },
    {
      "text": "That thump on every bridge? That's the joint, doing its job.",
      "karaoke": [
        {
          "word": "That",
          "startFrame": 1333,
          "endFrame": 1344
        },
        {
          "word": "thump",
          "startFrame": 1345,
          "endFrame": 1356
        },
        {
          "word": "on",
          "startFrame": 1357,
          "endFrame": 1369
        },
        {
          "word": "every",
          "startFrame": 1370,
          "endFrame": 1381
        },
        {
          "word": "bridge?",
          "startFrame": 1382,
          "endFrame": 1393
        },
        {
          "word": "That's",
          "startFrame": 1394,
          "endFrame": 1405
        },
        {
          "word": "the",
          "startFrame": 1406,
          "endFrame": 1417
        },
        {
          "word": "joint,",
          "startFrame": 1418,
          "endFrame": 1429
        },
        {
          "word": "doing",
          "startFrame": 1430,
          "endFrame": 1441
        },
        {
          "word": "its",
          "startFrame": 1442,
          "endFrame": 1453
        },
        {
          "word": "job.",
          "startFrame": 1454,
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
      "text": "Dare to drive over it now? Tell me in the comments.",
      "karaoke": [
        {
          "word": "Dare",
          "startFrame": 1575,
          "endFrame": 1582
        },
        {
          "word": "to",
          "startFrame": 1583,
          "endFrame": 1590
        },
        {
          "word": "drive",
          "startFrame": 1591,
          "endFrame": 1598
        },
        {
          "word": "over",
          "startFrame": 1599,
          "endFrame": 1606
        },
        {
          "word": "it",
          "startFrame": 1607,
          "endFrame": 1614
        },
        {
          "word": "now?",
          "startFrame": 1615,
          "endFrame": 1622
        },
        {
          "word": "Tell",
          "startFrame": 1623,
          "endFrame": 1630
        },
        {
          "word": "me",
          "startFrame": 1631,
          "endFrame": 1637
        },
        {
          "word": "in",
          "startFrame": 1638,
          "endFrame": 1645
        },
        {
          "word": "the",
          "startFrame": 1646,
          "endFrame": 1653
        },
        {
          "word": "comments.",
          "startFrame": 1654,
          "endFrame": 1661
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
      "label": "NEVER LOCK IT SOLID",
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
      "label": "SUMMER CLOSES IT",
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
      "label": "DARE TO CROSS?",
      "sub": "phrase",
      "startFrame": 1575,
      "endFrame": 1662
    }
  ],
  "totalFrames": 1663
};
