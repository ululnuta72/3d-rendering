// AUTO-GENERATED locally by tools/build_dynamic_assets.py — do not edit by hand.
// Source: Muse-written spec.json + local TTS line durations and WhisperX word timings.
// types.ts — Types for the LayeredVideo pipeline. The single source
// of truth: src/videos/layered/spec.ts imports these, and
// tools/build_dynamic_assets.py reads this file (via
// --type-header-file) and embeds it into the generated spec-timed.ts,
// so the generated file can replace spec.ts and stand on its own.
//
// LayeredVideo differs from DynamicVideo: each shot has TWO image
// layers instead of one flat image — a background (bg-NN.jpg) and an
// optional transparent character PNG (char-NN.png, background removed
// with a magenta key). Remotion animates both layers: the character
// moves (rides/walks across, enters, bobs) while the background pans
// or zooms — real animation, not a slideshow.

export type CharMotion =
  | "ride-across"
  | "walk-across"
  | "enter-left"
  | "enter-right"
  | "static"
  | "bob";

export type BgMotion = "pan-left" | "pan-right" | "zoom-in" | "zoom-out" | "static";

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };

export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type LayeredShot = {
  line: number;
  /** Background image file in public/layered/, e.g. "bg-00.jpg". */
  bg: string;
  /** Transparent character PNG in public/layered/, e.g. "char-00.png", or null for bg-only shots. */
  char: string | null;
  charMotion: CharMotion;
  bgMotion: BgMotion;
  startFrame?: number;
  endFrame?: number;
};

export type LayeredSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: LayeredShot[];
};

export type TimedLayeredShot = LayeredShot & { startFrame: number; endFrame: number };

export type TimedLayeredSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: TimedLayeredShot[];
  totalFrames: number;
};

export const SPEC: TimedLayeredSpec = {
  "character": "A man with an oversized round egg-shaped head taking up half his visible height, pale peach skin, two small black dot eyes, a small dark wavy moustache, no nose and no neck, short squat body in a red tunic with a thin yellow belt stripe, very long thin dark stick-like arms with small round hands, flat blue cap, simple flat 2D cartoon with thick black outlines and flat solid colours, almost no shading",
  "language": "en",
  "lines": [
    {
      "text": "You step into the lift,",
      "karaoke": [
        {
          "word": "You",
          "startFrame": 0,
          "endFrame": 6
        },
        {
          "word": "step",
          "startFrame": 7,
          "endFrame": 13
        },
        {
          "word": "into",
          "startFrame": 14,
          "endFrame": 20
        },
        {
          "word": "the",
          "startFrame": 21,
          "endFrame": 25
        },
        {
          "word": "lift,",
          "startFrame": 26,
          "endFrame": 33
        }
      ]
    },
    {
      "text": "press seven,",
      "karaoke": [
        {
          "word": "press",
          "startFrame": 49,
          "endFrame": 63
        },
        {
          "word": "seven,",
          "startFrame": 64,
          "endFrame": 78
        }
      ]
    },
    {
      "text": "and the doors close behind you.",
      "karaoke": [
        {
          "word": "and",
          "startFrame": 84,
          "endFrame": 93
        },
        {
          "word": "the",
          "startFrame": 94,
          "endFrame": 104
        },
        {
          "word": "doors",
          "startFrame": 105,
          "endFrame": 115
        },
        {
          "word": "close",
          "startFrame": 116,
          "endFrame": 125
        },
        {
          "word": "behind",
          "startFrame": 126,
          "endFrame": 136
        },
        {
          "word": "you.",
          "startFrame": 137,
          "endFrame": 146
        }
      ]
    },
    {
      "text": "Day one. You press the help button",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 156,
          "endFrame": 159
        },
        {
          "word": "one.",
          "startFrame": 160,
          "endFrame": 166
        },
        {
          "word": "You",
          "startFrame": 182,
          "endFrame": 185
        },
        {
          "word": "press",
          "startFrame": 186,
          "endFrame": 192
        },
        {
          "word": "the",
          "startFrame": 193,
          "endFrame": 198
        },
        {
          "word": "help",
          "startFrame": 199,
          "endFrame": 202
        },
        {
          "word": "button",
          "startFrame": 203,
          "endFrame": 212
        }
      ]
    },
    {
      "text": "and wait, calm as ever.",
      "karaoke": [
        {
          "word": "and",
          "startFrame": 235,
          "endFrame": 237
        },
        {
          "word": "wait,",
          "startFrame": 238,
          "endFrame": 244
        },
        {
          "word": "calm",
          "startFrame": 262,
          "endFrame": 266
        },
        {
          "word": "as",
          "startFrame": 267,
          "endFrame": 271
        },
        {
          "word": "ever.",
          "startFrame": 272,
          "endFrame": 277
        }
      ]
    },
    {
      "text": "Day two. No answer.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 301,
          "endFrame": 303
        },
        {
          "word": "two.",
          "startFrame": 304,
          "endFrame": 310
        },
        {
          "word": "No",
          "startFrame": 325,
          "endFrame": 330
        },
        {
          "word": "answer.",
          "startFrame": 331,
          "endFrame": 340
        }
      ]
    },
    {
      "text": "So you start counting the ceiling lights,",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 363,
          "endFrame": 367
        },
        {
          "word": "you",
          "startFrame": 368,
          "endFrame": 370
        },
        {
          "word": "start",
          "startFrame": 371,
          "endFrame": 376
        },
        {
          "word": "counting",
          "startFrame": 377,
          "endFrame": 389
        },
        {
          "word": "the",
          "startFrame": 390,
          "endFrame": 394
        },
        {
          "word": "ceiling",
          "startFrame": 395,
          "endFrame": 403
        },
        {
          "word": "lights,",
          "startFrame": 404,
          "endFrame": 413
        }
      ]
    },
    {
      "text": "one by one.",
      "karaoke": [
        {
          "word": "one",
          "startFrame": 437,
          "endFrame": 444
        },
        {
          "word": "by",
          "startFrame": 445,
          "endFrame": 448
        },
        {
          "word": "one.",
          "startFrame": 449,
          "endFrame": 457
        }
      ]
    },
    {
      "text": "Day three. You talk to your own reflection in the mirror,",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 479,
          "endFrame": 483
        },
        {
          "word": "three.",
          "startFrame": 484,
          "endFrame": 490
        },
        {
          "word": "You",
          "startFrame": 509,
          "endFrame": 514
        },
        {
          "word": "talk",
          "startFrame": 515,
          "endFrame": 519
        },
        {
          "word": "to",
          "startFrame": 520,
          "endFrame": 524
        },
        {
          "word": "your",
          "startFrame": 525,
          "endFrame": 526
        },
        {
          "word": "own",
          "startFrame": 527,
          "endFrame": 532
        },
        {
          "word": "reflection",
          "startFrame": 533,
          "endFrame": 546
        },
        {
          "word": "in",
          "startFrame": 547,
          "endFrame": 551
        },
        {
          "word": "the",
          "startFrame": 552,
          "endFrame": 553
        },
        {
          "word": "mirror,",
          "startFrame": 554,
          "endFrame": 560
        }
      ]
    },
    {
      "text": "and it waves back.",
      "karaoke": [
        {
          "word": "and",
          "startFrame": 578,
          "endFrame": 586
        },
        {
          "word": "it",
          "startFrame": 587,
          "endFrame": 589
        },
        {
          "word": "waves",
          "startFrame": 590,
          "endFrame": 596
        },
        {
          "word": "back.",
          "startFrame": 597,
          "endFrame": 606
        }
      ]
    },
    {
      "text": "Day four. You write rules on the board.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 630,
          "endFrame": 636
        },
        {
          "word": "four.",
          "startFrame": 637,
          "endFrame": 643
        },
        {
          "word": "You",
          "startFrame": 661,
          "endFrame": 663
        },
        {
          "word": "write",
          "startFrame": 664,
          "endFrame": 669
        },
        {
          "word": "rules",
          "startFrame": 670,
          "endFrame": 679
        },
        {
          "word": "on",
          "startFrame": 680,
          "endFrame": 689
        },
        {
          "word": "the",
          "startFrame": 690,
          "endFrame": 691
        },
        {
          "word": "board.",
          "startFrame": 692,
          "endFrame": 698
        }
      ]
    },
    {
      "text": "Rule one: do not panic.",
      "karaoke": [
        {
          "word": "Rule",
          "startFrame": 725,
          "endFrame": 728
        },
        {
          "word": "one:",
          "startFrame": 729,
          "endFrame": 739
        },
        {
          "word": "do",
          "startFrame": 754,
          "endFrame": 758
        },
        {
          "word": "not",
          "startFrame": 759,
          "endFrame": 766
        },
        {
          "word": "panic.",
          "startFrame": 767,
          "endFrame": 778
        }
      ]
    },
    {
      "text": "Day five. You guard your last sweet",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 800,
          "endFrame": 807
        },
        {
          "word": "five.",
          "startFrame": 808,
          "endFrame": 816
        },
        {
          "word": "You",
          "startFrame": 834,
          "endFrame": 840
        },
        {
          "word": "guard",
          "startFrame": 841,
          "endFrame": 848
        },
        {
          "word": "your",
          "startFrame": 849,
          "endFrame": 855
        },
        {
          "word": "last",
          "startFrame": 856,
          "endFrame": 864
        },
        {
          "word": "sweet",
          "startFrame": 865,
          "endFrame": 878
        }
      ]
    },
    {
      "text": "like it's treasure.",
      "karaoke": [
        {
          "word": "like",
          "startFrame": 900,
          "endFrame": 906
        },
        {
          "word": "it's",
          "startFrame": 907,
          "endFrame": 913
        },
        {
          "word": "treasure.",
          "startFrame": 914,
          "endFrame": 923
        }
      ]
    },
    {
      "text": "Day six. You hear a voice outside,",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 949,
          "endFrame": 952
        },
        {
          "word": "six.",
          "startFrame": 953,
          "endFrame": 963
        },
        {
          "word": "You",
          "startFrame": 977,
          "endFrame": 982
        },
        {
          "word": "hear",
          "startFrame": 983,
          "endFrame": 986
        },
        {
          "word": "a",
          "startFrame": 987,
          "endFrame": 990
        },
        {
          "word": "voice",
          "startFrame": 991,
          "endFrame": 996
        },
        {
          "word": "outside,",
          "startFrame": 997,
          "endFrame": 1012
        }
      ]
    },
    {
      "text": "and you shout until your throat is raw.",
      "karaoke": [
        {
          "word": "and",
          "startFrame": 1031,
          "endFrame": 1037
        },
        {
          "word": "you",
          "startFrame": 1038,
          "endFrame": 1040
        },
        {
          "word": "shout",
          "startFrame": 1041,
          "endFrame": 1048
        },
        {
          "word": "until",
          "startFrame": 1049,
          "endFrame": 1060
        },
        {
          "word": "your",
          "startFrame": 1061,
          "endFrame": 1065
        },
        {
          "word": "throat",
          "startFrame": 1066,
          "endFrame": 1074
        },
        {
          "word": "is",
          "startFrame": 1075,
          "endFrame": 1079
        },
        {
          "word": "raw.",
          "startFrame": 1080,
          "endFrame": 1086
        }
      ]
    },
    {
      "text": "Day seven. The doors finally open,",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 1110,
          "endFrame": 1113
        },
        {
          "word": "seven.",
          "startFrame": 1114,
          "endFrame": 1124
        },
        {
          "word": "The",
          "startFrame": 1138,
          "endFrame": 1144
        },
        {
          "word": "doors",
          "startFrame": 1145,
          "endFrame": 1152
        },
        {
          "word": "finally",
          "startFrame": 1153,
          "endFrame": 1167
        },
        {
          "word": "open,",
          "startFrame": 1168,
          "endFrame": 1180
        }
      ]
    },
    {
      "text": "and a guard is standing there, laughing.",
      "karaoke": [
        {
          "word": "and",
          "startFrame": 1203,
          "endFrame": 1205
        },
        {
          "word": "a",
          "startFrame": 1206,
          "endFrame": 1208
        },
        {
          "word": "guard",
          "startFrame": 1209,
          "endFrame": 1216
        },
        {
          "word": "is",
          "startFrame": 1217,
          "endFrame": 1221
        },
        {
          "word": "standing",
          "startFrame": 1222,
          "endFrame": 1230
        },
        {
          "word": "there,",
          "startFrame": 1231,
          "endFrame": 1239
        },
        {
          "word": "laughing.",
          "startFrame": 1255,
          "endFrame": 1262
        }
      ]
    },
    {
      "text": "Seven days? The guard laughs.",
      "karaoke": [
        {
          "word": "Seven",
          "startFrame": 1288,
          "endFrame": 1297
        },
        {
          "word": "days?",
          "startFrame": 1298,
          "endFrame": 1307
        },
        {
          "word": "The",
          "startFrame": 1326,
          "endFrame": 1330
        },
        {
          "word": "guard",
          "startFrame": 1331,
          "endFrame": 1337
        },
        {
          "word": "laughs.",
          "startFrame": 1338,
          "endFrame": 1346
        }
      ]
    },
    {
      "text": "The lift was only stuck for seven minutes.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1372,
          "endFrame": 1377
        },
        {
          "word": "lift",
          "startFrame": 1378,
          "endFrame": 1383
        },
        {
          "word": "was",
          "startFrame": 1384,
          "endFrame": 1387
        },
        {
          "word": "only",
          "startFrame": 1388,
          "endFrame": 1393
        },
        {
          "word": "stuck",
          "startFrame": 1394,
          "endFrame": 1402
        },
        {
          "word": "for",
          "startFrame": 1403,
          "endFrame": 1408
        },
        {
          "word": "seven",
          "startFrame": 1409,
          "endFrame": 1416
        },
        {
          "word": "minutes.",
          "startFrame": 1417,
          "endFrame": 1425
        }
      ]
    },
    {
      "text": "Your beard was never real. Neither were the seven days.",
      "karaoke": [
        {
          "word": "Your",
          "startFrame": 1449,
          "endFrame": 1454
        },
        {
          "word": "beard",
          "startFrame": 1455,
          "endFrame": 1461
        },
        {
          "word": "was",
          "startFrame": 1462,
          "endFrame": 1467
        },
        {
          "word": "never",
          "startFrame": 1468,
          "endFrame": 1473
        },
        {
          "word": "real.",
          "startFrame": 1474,
          "endFrame": 1485
        },
        {
          "word": "Neither",
          "startFrame": 1502,
          "endFrame": 1507
        },
        {
          "word": "were",
          "startFrame": 1508,
          "endFrame": 1513
        },
        {
          "word": "the",
          "startFrame": 1514,
          "endFrame": 1516
        },
        {
          "word": "seven",
          "startFrame": 1517,
          "endFrame": 1524
        },
        {
          "word": "days.",
          "startFrame": 1525,
          "endFrame": 1533
        }
      ]
    },
    {
      "text": "Only the panic was.",
      "karaoke": [
        {
          "word": "Only",
          "startFrame": 1557,
          "endFrame": 1568
        },
        {
          "word": "the",
          "startFrame": 1569,
          "endFrame": 1579
        },
        {
          "word": "panic",
          "startFrame": 1580,
          "endFrame": 1591
        },
        {
          "word": "was.",
          "startFrame": 1592,
          "endFrame": 1603
        }
      ]
    },
    {
      "text": "Follow for more stories that mess with your head.",
      "karaoke": [
        {
          "word": "Follow",
          "startFrame": 1608,
          "endFrame": 1615
        },
        {
          "word": "for",
          "startFrame": 1616,
          "endFrame": 1623
        },
        {
          "word": "more",
          "startFrame": 1624,
          "endFrame": 1632
        },
        {
          "word": "stories",
          "startFrame": 1633,
          "endFrame": 1640
        },
        {
          "word": "that",
          "startFrame": 1641,
          "endFrame": 1648
        },
        {
          "word": "mess",
          "startFrame": 1649,
          "endFrame": 1656
        },
        {
          "word": "with",
          "startFrame": 1657,
          "endFrame": 1664
        },
        {
          "word": "your",
          "startFrame": 1665,
          "endFrame": 1672
        },
        {
          "word": "head.",
          "startFrame": 1673,
          "endFrame": 1681
        }
      ]
    }
  ],
  "niche": "WHAT IF",
  "shots": [
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-01.png",
      "charMotion": "static",
      "line": 0,
      "startFrame": 0,
      "endFrame": 48
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 1,
      "startFrame": 49,
      "endFrame": 83
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 2,
      "startFrame": 84,
      "endFrame": 151
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-00.png",
      "charMotion": "static",
      "line": 3,
      "startFrame": 152,
      "endFrame": 229
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": "char-01.png",
      "charMotion": "bob",
      "line": 4,
      "startFrame": 230,
      "endFrame": 295
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 5,
      "startFrame": 296,
      "endFrame": 359
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "pan-left",
      "char": "char-02.png",
      "charMotion": "static",
      "line": 6,
      "startFrame": 360,
      "endFrame": 434
    },
    {
      "bg": "bg-06.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 7,
      "startFrame": 435,
      "endFrame": 474
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-in",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 8,
      "startFrame": 475,
      "endFrame": 578
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 9,
      "startFrame": 579,
      "endFrame": 627
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": "char-04.png",
      "charMotion": "static",
      "line": 10,
      "startFrame": 628,
      "endFrame": 718
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 11,
      "startFrame": 719,
      "endFrame": 800
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-05.png",
      "charMotion": "bob",
      "line": 12,
      "startFrame": 801,
      "endFrame": 898
    },
    {
      "bg": "bg-07.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 13,
      "startFrame": 899,
      "endFrame": 944
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "pan-right",
      "char": "char-06.png",
      "charMotion": "bob",
      "line": 14,
      "startFrame": 945,
      "endFrame": 1030
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-06.png",
      "charMotion": "bob",
      "line": 15,
      "startFrame": 1031,
      "endFrame": 1105
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 16,
      "startFrame": 1106,
      "endFrame": 1198
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": "char-08.png",
      "charMotion": "static",
      "line": 17,
      "startFrame": 1199,
      "endFrame": 1283
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": "char-10.png",
      "charMotion": "static",
      "line": 18,
      "startFrame": 1284,
      "endFrame": 1370
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": "char-07.png",
      "charMotion": "static",
      "line": 19,
      "startFrame": 1371,
      "endFrame": 1447
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": "char-09.png",
      "charMotion": "static",
      "line": 20,
      "startFrame": 1448,
      "endFrame": 1556
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-09.png",
      "charMotion": "static",
      "line": 21,
      "startFrame": 1557,
      "endFrame": 1607
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": "char-00.png",
      "charMotion": "static",
      "line": 22,
      "startFrame": 1608,
      "endFrame": 1681
    }
  ],
  "target_duration_seconds": 60,
  "title": "You're Trapped in a Lift for 7 Days",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 1682
};
