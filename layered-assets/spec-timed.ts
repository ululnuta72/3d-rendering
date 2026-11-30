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
      "text": "You step into the lift, press seven, and the doors close behind you.",
      "karaoke": [
        {
          "word": "You",
          "startFrame": 0,
          "endFrame": 5
        },
        {
          "word": "step",
          "startFrame": 6,
          "endFrame": 10
        },
        {
          "word": "into",
          "startFrame": 11,
          "endFrame": 18
        },
        {
          "word": "the",
          "startFrame": 19,
          "endFrame": 24
        },
        {
          "word": "lift,",
          "startFrame": 25,
          "endFrame": 31
        },
        {
          "word": "press",
          "startFrame": 44,
          "endFrame": 48
        },
        {
          "word": "seven,",
          "startFrame": 49,
          "endFrame": 60
        },
        {
          "word": "and",
          "startFrame": 71,
          "endFrame": 76
        },
        {
          "word": "the",
          "startFrame": 77,
          "endFrame": 79
        },
        {
          "word": "doors",
          "startFrame": 80,
          "endFrame": 86
        },
        {
          "word": "close",
          "startFrame": 87,
          "endFrame": 96
        },
        {
          "word": "behind",
          "startFrame": 97,
          "endFrame": 108
        },
        {
          "word": "you.",
          "startFrame": 109,
          "endFrame": 121
        }
      ]
    },
    {
      "text": "Day one. You press the help button and wait, calm as ever.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 140,
          "endFrame": 144
        },
        {
          "word": "one.",
          "startFrame": 145,
          "endFrame": 151
        },
        {
          "word": "You",
          "startFrame": 166,
          "endFrame": 169
        },
        {
          "word": "press",
          "startFrame": 170,
          "endFrame": 175
        },
        {
          "word": "the",
          "startFrame": 176,
          "endFrame": 181
        },
        {
          "word": "help",
          "startFrame": 182,
          "endFrame": 184
        },
        {
          "word": "button",
          "startFrame": 185,
          "endFrame": 195
        },
        {
          "word": "and",
          "startFrame": 196,
          "endFrame": 202
        },
        {
          "word": "wait,",
          "startFrame": 203,
          "endFrame": 209
        },
        {
          "word": "calm",
          "startFrame": 227,
          "endFrame": 232
        },
        {
          "word": "as",
          "startFrame": 233,
          "endFrame": 237
        },
        {
          "word": "ever.",
          "startFrame": 238,
          "endFrame": 244
        }
      ]
    },
    {
      "text": "Day two. No answer, so you start counting the ceiling lights, one by one.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 271,
          "endFrame": 274
        },
        {
          "word": "two.",
          "startFrame": 275,
          "endFrame": 281
        },
        {
          "word": "No",
          "startFrame": 297,
          "endFrame": 302
        },
        {
          "word": "answer,",
          "startFrame": 303,
          "endFrame": 312
        },
        {
          "word": "so",
          "startFrame": 326,
          "endFrame": 330
        },
        {
          "word": "you",
          "startFrame": 331,
          "endFrame": 334
        },
        {
          "word": "start",
          "startFrame": 335,
          "endFrame": 339
        },
        {
          "word": "counting",
          "startFrame": 340,
          "endFrame": 350
        },
        {
          "word": "the",
          "startFrame": 351,
          "endFrame": 354
        },
        {
          "word": "ceiling",
          "startFrame": 355,
          "endFrame": 361
        },
        {
          "word": "lights,",
          "startFrame": 362,
          "endFrame": 370
        },
        {
          "word": "one",
          "startFrame": 383,
          "endFrame": 388
        },
        {
          "word": "by",
          "startFrame": 389,
          "endFrame": 393
        },
        {
          "word": "one.",
          "startFrame": 394,
          "endFrame": 402
        }
      ]
    },
    {
      "text": "Day three. You talk to your own reflection in the mirror, and it waves back.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 428,
          "endFrame": 431
        },
        {
          "word": "three.",
          "startFrame": 432,
          "endFrame": 439
        },
        {
          "word": "You",
          "startFrame": 455,
          "endFrame": 459
        },
        {
          "word": "talk",
          "startFrame": 460,
          "endFrame": 464
        },
        {
          "word": "to",
          "startFrame": 465,
          "endFrame": 469
        },
        {
          "word": "your",
          "startFrame": 470,
          "endFrame": 472
        },
        {
          "word": "own",
          "startFrame": 473,
          "endFrame": 478
        },
        {
          "word": "reflection",
          "startFrame": 479,
          "endFrame": 492
        },
        {
          "word": "in",
          "startFrame": 493,
          "endFrame": 496
        },
        {
          "word": "the",
          "startFrame": 497,
          "endFrame": 498
        },
        {
          "word": "mirror,",
          "startFrame": 499,
          "endFrame": 505
        },
        {
          "word": "and",
          "startFrame": 520,
          "endFrame": 522
        },
        {
          "word": "it",
          "startFrame": 523,
          "endFrame": 525
        },
        {
          "word": "waves",
          "startFrame": 526,
          "endFrame": 532
        },
        {
          "word": "back.",
          "startFrame": 533,
          "endFrame": 544
        }
      ]
    },
    {
      "text": "Day four. You write rules on the board. Rule one: do not panic.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 572,
          "endFrame": 576
        },
        {
          "word": "four.",
          "startFrame": 577,
          "endFrame": 583
        },
        {
          "word": "You",
          "startFrame": 599,
          "endFrame": 603
        },
        {
          "word": "write",
          "startFrame": 604,
          "endFrame": 607
        },
        {
          "word": "rules",
          "startFrame": 608,
          "endFrame": 617
        },
        {
          "word": "on",
          "startFrame": 618,
          "endFrame": 624
        },
        {
          "word": "the",
          "startFrame": 625,
          "endFrame": 627
        },
        {
          "word": "board.",
          "startFrame": 628,
          "endFrame": 633
        },
        {
          "word": "Rule",
          "startFrame": 654,
          "endFrame": 657
        },
        {
          "word": "one:",
          "startFrame": 658,
          "endFrame": 667
        },
        {
          "word": "do",
          "startFrame": 679,
          "endFrame": 681
        },
        {
          "word": "not",
          "startFrame": 682,
          "endFrame": 687
        },
        {
          "word": "panic.",
          "startFrame": 688,
          "endFrame": 697
        }
      ]
    },
    {
      "text": "Day five. You guard your last sweet like it's treasure.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 727,
          "endFrame": 737
        },
        {
          "word": "five.",
          "startFrame": 738,
          "endFrame": 749
        },
        {
          "word": "You",
          "startFrame": 750,
          "endFrame": 760
        },
        {
          "word": "guard",
          "startFrame": 761,
          "endFrame": 771
        },
        {
          "word": "your",
          "startFrame": 772,
          "endFrame": 783
        },
        {
          "word": "last",
          "startFrame": 784,
          "endFrame": 794
        },
        {
          "word": "sweet",
          "startFrame": 795,
          "endFrame": 805
        },
        {
          "word": "like",
          "startFrame": 806,
          "endFrame": 817
        },
        {
          "word": "it's",
          "startFrame": 818,
          "endFrame": 828
        },
        {
          "word": "treasure.",
          "startFrame": 829,
          "endFrame": 840
        }
      ]
    },
    {
      "text": "Day six. You hear a voice outside, and you shout until your throat is raw.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 857,
          "endFrame": 864
        },
        {
          "word": "six.",
          "startFrame": 884,
          "endFrame": 889
        },
        {
          "word": "You",
          "startFrame": 890,
          "endFrame": 894
        },
        {
          "word": "hear",
          "startFrame": 895,
          "endFrame": 898
        },
        {
          "word": "a",
          "startFrame": 899,
          "endFrame": 903
        },
        {
          "word": "voice",
          "startFrame": 904,
          "endFrame": 920
        },
        {
          "word": "outside,",
          "startFrame": 932,
          "endFrame": 932
        },
        {
          "word": "and",
          "startFrame": 932,
          "endFrame": 934
        },
        {
          "word": "you",
          "startFrame": 935,
          "endFrame": 941
        },
        {
          "word": "shout",
          "startFrame": 942,
          "endFrame": 951
        },
        {
          "word": "until",
          "startFrame": 952,
          "endFrame": 955
        },
        {
          "word": "your",
          "startFrame": 956,
          "endFrame": 964
        },
        {
          "word": "throat",
          "startFrame": 965,
          "endFrame": 969
        },
        {
          "word": "is",
          "startFrame": 970,
          "endFrame": 976
        },
        {
          "word": "raw.",
          "startFrame": 1001,
          "endFrame": 1008
        }
      ]
    },
    {
      "text": "Day seven. The doors finally open, and a guard is standing there, laughing.",
      "karaoke": [
        {
          "word": "Day",
          "startFrame": 1000,
          "endFrame": 1012
        },
        {
          "word": "seven.",
          "startFrame": 1013,
          "endFrame": 1024
        },
        {
          "word": "The",
          "startFrame": 1025,
          "endFrame": 1037
        },
        {
          "word": "doors",
          "startFrame": 1038,
          "endFrame": 1049
        },
        {
          "word": "finally",
          "startFrame": 1050,
          "endFrame": 1062
        },
        {
          "word": "open,",
          "startFrame": 1063,
          "endFrame": 1074
        },
        {
          "word": "and",
          "startFrame": 1075,
          "endFrame": 1087
        },
        {
          "word": "a",
          "startFrame": 1088,
          "endFrame": 1099
        },
        {
          "word": "guard",
          "startFrame": 1100,
          "endFrame": 1112
        },
        {
          "word": "is",
          "startFrame": 1113,
          "endFrame": 1124
        },
        {
          "word": "standing",
          "startFrame": 1125,
          "endFrame": 1137
        },
        {
          "word": "there,",
          "startFrame": 1138,
          "endFrame": 1149
        },
        {
          "word": "laughing.",
          "startFrame": 1150,
          "endFrame": 1161
        }
      ]
    },
    {
      "text": "Seven days? The guard laughs. The lift was only stuck for seven minutes.",
      "karaoke": [
        {
          "word": "Seven",
          "startFrame": 1171,
          "endFrame": 1182
        },
        {
          "word": "days?",
          "startFrame": 1183,
          "endFrame": 1194
        },
        {
          "word": "The",
          "startFrame": 1195,
          "endFrame": 1205
        },
        {
          "word": "guard",
          "startFrame": 1206,
          "endFrame": 1217
        },
        {
          "word": "laughs.",
          "startFrame": 1218,
          "endFrame": 1229
        },
        {
          "word": "The",
          "startFrame": 1230,
          "endFrame": 1240
        },
        {
          "word": "lift",
          "startFrame": 1241,
          "endFrame": 1252
        },
        {
          "word": "was",
          "startFrame": 1253,
          "endFrame": 1263
        },
        {
          "word": "only",
          "startFrame": 1264,
          "endFrame": 1275
        },
        {
          "word": "stuck",
          "startFrame": 1276,
          "endFrame": 1287
        },
        {
          "word": "for",
          "startFrame": 1288,
          "endFrame": 1298
        },
        {
          "word": "seven",
          "startFrame": 1299,
          "endFrame": 1310
        },
        {
          "word": "minutes.",
          "startFrame": 1311,
          "endFrame": 1322
        }
      ]
    },
    {
      "text": "Your beard was never real. Neither were the seven days. Only the panic was.",
      "karaoke": [
        {
          "word": "Your",
          "startFrame": 1331,
          "endFrame": 1338
        },
        {
          "word": "beard",
          "startFrame": 1339,
          "endFrame": 1345
        },
        {
          "word": "was",
          "startFrame": 1346,
          "endFrame": 1352
        },
        {
          "word": "never",
          "startFrame": 1353,
          "endFrame": 1357
        },
        {
          "word": "real.",
          "startFrame": 1358,
          "endFrame": 1369
        },
        {
          "word": "Neither",
          "startFrame": 1387,
          "endFrame": 1393
        },
        {
          "word": "were",
          "startFrame": 1394,
          "endFrame": 1399
        },
        {
          "word": "the",
          "startFrame": 1400,
          "endFrame": 1402
        },
        {
          "word": "seven",
          "startFrame": 1403,
          "endFrame": 1409
        },
        {
          "word": "days.",
          "startFrame": 1410,
          "endFrame": 1420
        },
        {
          "word": "Only",
          "startFrame": 1439,
          "endFrame": 1446
        },
        {
          "word": "the",
          "startFrame": 1447,
          "endFrame": 1451
        },
        {
          "word": "panic",
          "startFrame": 1452,
          "endFrame": 1460
        },
        {
          "word": "was.",
          "startFrame": 1461,
          "endFrame": 1470
        }
      ]
    },
    {
      "text": "Follow for more stories that mess with your head.",
      "karaoke": [
        {
          "word": "Follow",
          "startFrame": 1499,
          "endFrame": 1505
        },
        {
          "word": "for",
          "startFrame": 1506,
          "endFrame": 1510
        },
        {
          "word": "more",
          "startFrame": 1511,
          "endFrame": 1515
        },
        {
          "word": "stories",
          "startFrame": 1516,
          "endFrame": 1527
        },
        {
          "word": "that",
          "startFrame": 1528,
          "endFrame": 1533
        },
        {
          "word": "mess",
          "startFrame": 1534,
          "endFrame": 1540
        },
        {
          "word": "with",
          "startFrame": 1541,
          "endFrame": 1546
        },
        {
          "word": "your",
          "startFrame": 1547,
          "endFrame": 1550
        },
        {
          "word": "head.",
          "startFrame": 1551,
          "endFrame": 1557
        }
      ]
    }
  ],
  "niche": "WHAT IF",
  "shots": [
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-00.png",
      "charMotion": "static",
      "line": 0,
      "startFrame": 0,
      "endFrame": 136
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "static",
      "char": "char-01.png",
      "charMotion": "bob",
      "line": 1,
      "startFrame": 137,
      "endFrame": 265
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "pan-left",
      "char": "char-02.png",
      "charMotion": "static",
      "line": 2,
      "startFrame": 266,
      "endFrame": 423
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-in",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 3,
      "startFrame": 424,
      "endFrame": 568
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "static",
      "char": "char-04.png",
      "charMotion": "static",
      "line": 4,
      "startFrame": 569,
      "endFrame": 726
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-in",
      "char": "char-05.png",
      "charMotion": "bob",
      "line": 5,
      "startFrame": 727,
      "endFrame": 849
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "pan-right",
      "char": "char-06.png",
      "charMotion": "bob",
      "line": 6,
      "startFrame": 850,
      "endFrame": 999
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": "char-07.png",
      "charMotion": "static",
      "line": 7,
      "startFrame": 1000,
      "endFrame": 1170
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "static",
      "char": "char-08.png",
      "charMotion": "static",
      "line": 8,
      "startFrame": 1171,
      "endFrame": 1331
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": "char-09.png",
      "charMotion": "static",
      "line": 9,
      "startFrame": 1332,
      "endFrame": 1496
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": "char-00.png",
      "charMotion": "static",
      "line": 10,
      "startFrame": 1497,
      "endFrame": 1571
    }
  ],
  "target_duration_seconds": 60,
  "title": "You're Trapped in a Lift for 7 Days",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 1572
};
