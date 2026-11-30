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
  "character": "Alex, a young man in his late 20s with short brown hair, wearing a grey hoodie and dark jeans, an ordinary guy in an ordinary apartment",
  "language": "en",
  "lines": [
    {
      "text": "What if gravity just stopped — for ten seconds?",
      "karaoke": [
        {
          "word": "What",
          "startFrame": 0,
          "endFrame": 6
        },
        {
          "word": "if",
          "startFrame": 7,
          "endFrame": 10
        },
        {
          "word": "gravity",
          "startFrame": 11,
          "endFrame": 20
        },
        {
          "word": "just",
          "startFrame": 21,
          "endFrame": 28
        },
        {
          "word": "stopped",
          "startFrame": 29,
          "endFrame": 39
        },
        {
          "word": "—",
          "startFrame": 40,
          "endFrame": 60
        },
        {
          "word": "for",
          "startFrame": 61,
          "endFrame": 69
        },
        {
          "word": "ten",
          "startFrame": 70,
          "endFrame": 81
        },
        {
          "word": "seconds?",
          "startFrame": 107,
          "endFrame": 115
        }
      ]
    },
    {
      "text": "Right now, gravity is holding everything down. Your phone, your coffee, even you.",
      "karaoke": [
        {
          "word": "Right",
          "startFrame": 108,
          "endFrame": 119
        },
        {
          "word": "now,",
          "startFrame": 120,
          "endFrame": 132
        },
        {
          "word": "gravity",
          "startFrame": 133,
          "endFrame": 145
        },
        {
          "word": "is",
          "startFrame": 146,
          "endFrame": 158
        },
        {
          "word": "holding",
          "startFrame": 159,
          "endFrame": 171
        },
        {
          "word": "everything",
          "startFrame": 172,
          "endFrame": 184
        },
        {
          "word": "down.",
          "startFrame": 185,
          "endFrame": 197
        },
        {
          "word": "Your",
          "startFrame": 198,
          "endFrame": 209
        },
        {
          "word": "phone,",
          "startFrame": 210,
          "endFrame": 222
        },
        {
          "word": "your",
          "startFrame": 223,
          "endFrame": 235
        },
        {
          "word": "coffee,",
          "startFrame": 236,
          "endFrame": 248
        },
        {
          "word": "even",
          "startFrame": 249,
          "endFrame": 261
        },
        {
          "word": "you.",
          "startFrame": 262,
          "endFrame": 274
        }
      ]
    },
    {
      "text": "But if it switched off, everything not tied down would start to float.",
      "karaoke": [
        {
          "word": "But",
          "startFrame": 290,
          "endFrame": 292
        },
        {
          "word": "if",
          "startFrame": 293,
          "endFrame": 294
        },
        {
          "word": "it",
          "startFrame": 295,
          "endFrame": 304
        },
        {
          "word": "switched",
          "startFrame": 305,
          "endFrame": 314
        },
        {
          "word": "off,",
          "startFrame": 328,
          "endFrame": 339
        },
        {
          "word": "everything",
          "startFrame": 340,
          "endFrame": 347
        },
        {
          "word": "not",
          "startFrame": 348,
          "endFrame": 355
        },
        {
          "word": "tied",
          "startFrame": 356,
          "endFrame": 366
        },
        {
          "word": "down",
          "startFrame": 367,
          "endFrame": 375
        },
        {
          "word": "would",
          "startFrame": 376,
          "endFrame": 382
        },
        {
          "word": "start",
          "startFrame": 383,
          "endFrame": 387
        },
        {
          "word": "to",
          "startFrame": 388,
          "endFrame": 393
        },
        {
          "word": "float.",
          "startFrame": 416,
          "endFrame": 425
        }
      ]
    },
    {
      "text": "Your coffee would hang in the air as a perfect, wobbling bubble.",
      "karaoke": [
        {
          "word": "Your",
          "startFrame": 426,
          "endFrame": 433
        },
        {
          "word": "coffee",
          "startFrame": 434,
          "endFrame": 440
        },
        {
          "word": "would",
          "startFrame": 441,
          "endFrame": 446
        },
        {
          "word": "hang",
          "startFrame": 447,
          "endFrame": 450
        },
        {
          "word": "in",
          "startFrame": 451,
          "endFrame": 453
        },
        {
          "word": "the",
          "startFrame": 454,
          "endFrame": 459
        },
        {
          "word": "air",
          "startFrame": 460,
          "endFrame": 465
        },
        {
          "word": "as",
          "startFrame": 466,
          "endFrame": 467
        },
        {
          "word": "a",
          "startFrame": 468,
          "endFrame": 480
        },
        {
          "word": "perfect,",
          "startFrame": 481,
          "endFrame": 498
        },
        {
          "word": "wobbling",
          "startFrame": 499,
          "endFrame": 508
        },
        {
          "word": "bubble.",
          "startFrame": 529,
          "endFrame": 538
        }
      ]
    },
    {
      "text": "You would lift off your chair and drift slowly through the room.",
      "karaoke": [
        {
          "word": "You",
          "startFrame": 539,
          "endFrame": 541
        },
        {
          "word": "would",
          "startFrame": 542,
          "endFrame": 547
        },
        {
          "word": "lift",
          "startFrame": 548,
          "endFrame": 554
        },
        {
          "word": "off",
          "startFrame": 555,
          "endFrame": 559
        },
        {
          "word": "your",
          "startFrame": 560,
          "endFrame": 567
        },
        {
          "word": "chair",
          "startFrame": 568,
          "endFrame": 573
        },
        {
          "word": "and",
          "startFrame": 574,
          "endFrame": 579
        },
        {
          "word": "drift",
          "startFrame": 580,
          "endFrame": 595
        },
        {
          "word": "slowly",
          "startFrame": 596,
          "endFrame": 604
        },
        {
          "word": "through",
          "startFrame": 605,
          "endFrame": 607
        },
        {
          "word": "the",
          "startFrame": 608,
          "endFrame": 616
        },
        {
          "word": "room.",
          "startFrame": 638,
          "endFrame": 651
        }
      ]
    },
    {
      "text": "Outside, cars would bounce off the road, and rivers would lift away in giant blobs.",
      "karaoke": [
        {
          "word": "Outside,",
          "startFrame": 637,
          "endFrame": 647
        },
        {
          "word": "cars",
          "startFrame": 648,
          "endFrame": 657
        },
        {
          "word": "would",
          "startFrame": 658,
          "endFrame": 668
        },
        {
          "word": "bounce",
          "startFrame": 669,
          "endFrame": 679
        },
        {
          "word": "off",
          "startFrame": 680,
          "endFrame": 689
        },
        {
          "word": "the",
          "startFrame": 690,
          "endFrame": 700
        },
        {
          "word": "road,",
          "startFrame": 701,
          "endFrame": 711
        },
        {
          "word": "and",
          "startFrame": 712,
          "endFrame": 721
        },
        {
          "word": "rivers",
          "startFrame": 722,
          "endFrame": 732
        },
        {
          "word": "would",
          "startFrame": 733,
          "endFrame": 743
        },
        {
          "word": "lift",
          "startFrame": 744,
          "endFrame": 754
        },
        {
          "word": "away",
          "startFrame": 755,
          "endFrame": 764
        },
        {
          "word": "in",
          "startFrame": 765,
          "endFrame": 775
        },
        {
          "word": "giant",
          "startFrame": 776,
          "endFrame": 786
        },
        {
          "word": "blobs.",
          "startFrame": 787,
          "endFrame": 796
        }
      ]
    },
    {
      "text": "Even the air would start to escape — Earth slowly losing its sky.",
      "karaoke": [
        {
          "word": "Even",
          "startFrame": 805,
          "endFrame": 814
        },
        {
          "word": "the",
          "startFrame": 815,
          "endFrame": 819
        },
        {
          "word": "air",
          "startFrame": 820,
          "endFrame": 824
        },
        {
          "word": "would",
          "startFrame": 825,
          "endFrame": 829
        },
        {
          "word": "start",
          "startFrame": 830,
          "endFrame": 836
        },
        {
          "word": "to",
          "startFrame": 837,
          "endFrame": 842
        },
        {
          "word": "escape",
          "startFrame": 843,
          "endFrame": 851
        },
        {
          "word": "—",
          "startFrame": 871,
          "endFrame": 877
        },
        {
          "word": "Earth",
          "startFrame": 878,
          "endFrame": 894
        },
        {
          "word": "slowly",
          "startFrame": 895,
          "endFrame": 905
        },
        {
          "word": "losing",
          "startFrame": 906,
          "endFrame": 911
        },
        {
          "word": "its",
          "startFrame": 912,
          "endFrame": 921
        },
        {
          "word": "sky.",
          "startFrame": 944,
          "endFrame": 951
        }
      ]
    },
    {
      "text": "And the planet would keep spinning, the ground sliding away beneath you.",
      "karaoke": [
        {
          "word": "And",
          "startFrame": 944,
          "endFrame": 951
        },
        {
          "word": "the",
          "startFrame": 952,
          "endFrame": 953
        },
        {
          "word": "planet",
          "startFrame": 954,
          "endFrame": 961
        },
        {
          "word": "would",
          "startFrame": 962,
          "endFrame": 967
        },
        {
          "word": "keep",
          "startFrame": 968,
          "endFrame": 972
        },
        {
          "word": "spinning,",
          "startFrame": 973,
          "endFrame": 982
        },
        {
          "word": "the",
          "startFrame": 998,
          "endFrame": 999
        },
        {
          "word": "ground",
          "startFrame": 1000,
          "endFrame": 1008
        },
        {
          "word": "sliding",
          "startFrame": 1009,
          "endFrame": 1022
        },
        {
          "word": "away",
          "startFrame": 1023,
          "endFrame": 1030
        },
        {
          "word": "beneath",
          "startFrame": 1031,
          "endFrame": 1038
        },
        {
          "word": "you.",
          "startFrame": 1039,
          "endFrame": 1046
        }
      ]
    },
    {
      "text": "Then, ten seconds later, gravity snaps back on.",
      "karaoke": [
        {
          "word": "Then,",
          "startFrame": 1068,
          "endFrame": 1080
        },
        {
          "word": "ten",
          "startFrame": 1081,
          "endFrame": 1092
        },
        {
          "word": "seconds",
          "startFrame": 1093,
          "endFrame": 1105
        },
        {
          "word": "later,",
          "startFrame": 1106,
          "endFrame": 1118
        },
        {
          "word": "gravity",
          "startFrame": 1119,
          "endFrame": 1131
        },
        {
          "word": "snaps",
          "startFrame": 1132,
          "endFrame": 1143
        },
        {
          "word": "back",
          "startFrame": 1144,
          "endFrame": 1156
        },
        {
          "word": "on.",
          "startFrame": 1157,
          "endFrame": 1169
        }
      ]
    },
    {
      "text": "Everything that floated up comes crashing down. Cars, water, and you.",
      "karaoke": [
        {
          "word": "Everything",
          "startFrame": 1180,
          "endFrame": 1189
        },
        {
          "word": "that",
          "startFrame": 1190,
          "endFrame": 1195
        },
        {
          "word": "floated",
          "startFrame": 1196,
          "endFrame": 1207
        },
        {
          "word": "up",
          "startFrame": 1208,
          "endFrame": 1213
        },
        {
          "word": "comes",
          "startFrame": 1214,
          "endFrame": 1220
        },
        {
          "word": "crashing",
          "startFrame": 1221,
          "endFrame": 1235
        },
        {
          "word": "down.",
          "startFrame": 1236,
          "endFrame": 1244
        },
        {
          "word": "Cars,",
          "startFrame": 1262,
          "endFrame": 1270
        },
        {
          "word": "water,",
          "startFrame": 1281,
          "endFrame": 1287
        },
        {
          "word": "and",
          "startFrame": 1298,
          "endFrame": 1308
        },
        {
          "word": "you.",
          "startFrame": 1309,
          "endFrame": 1314
        }
      ]
    },
    {
      "text": "Follow for more what-ifs — next time, what if the Moon just vanished?",
      "karaoke": [
        {
          "word": "Follow",
          "startFrame": 1340,
          "endFrame": 1346
        },
        {
          "word": "for",
          "startFrame": 1347,
          "endFrame": 1351
        },
        {
          "word": "more",
          "startFrame": 1352,
          "endFrame": 1357
        },
        {
          "word": "what-ifs",
          "startFrame": 1358,
          "endFrame": 1366
        },
        {
          "word": "—",
          "startFrame": 1367,
          "endFrame": 1378
        },
        {
          "word": "next",
          "startFrame": 1393,
          "endFrame": 1396
        },
        {
          "word": "time,",
          "startFrame": 1397,
          "endFrame": 1404
        },
        {
          "word": "what",
          "startFrame": 1414,
          "endFrame": 1418
        },
        {
          "word": "if",
          "startFrame": 1419,
          "endFrame": 1421
        },
        {
          "word": "the",
          "startFrame": 1422,
          "endFrame": 1424
        },
        {
          "word": "Moon",
          "startFrame": 1425,
          "endFrame": 1430
        },
        {
          "word": "just",
          "startFrame": 1431,
          "endFrame": 1438
        },
        {
          "word": "vanished?",
          "startFrame": 1439,
          "endFrame": 1450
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
      "endFrame": 107
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "static",
      "char": "char-01.png",
      "charMotion": "static",
      "line": 1,
      "startFrame": 108,
      "endFrame": 283
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "pan-left",
      "char": "char-02.png",
      "charMotion": "bob",
      "line": 2,
      "startFrame": 284,
      "endFrame": 419
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 3,
      "startFrame": 420,
      "endFrame": 531
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-out",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 4,
      "startFrame": 532,
      "endFrame": 636
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "pan-left",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 5,
      "startFrame": 637,
      "endFrame": 805
    },
    {
      "bg": "bg-06.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 6,
      "startFrame": 806,
      "endFrame": 944
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "static",
      "char": "char-04.png",
      "charMotion": "bob",
      "line": 7,
      "startFrame": 945,
      "endFrame": 1067
    },
    {
      "bg": "bg-07.jpg",
      "bgMotion": "zoom-in",
      "char": "char-05.png",
      "charMotion": "bob",
      "line": 8,
      "startFrame": 1068,
      "endFrame": 1178
    },
    {
      "bg": "bg-08.jpg",
      "bgMotion": "pan-right",
      "char": "char-05.png",
      "charMotion": "static",
      "line": 9,
      "startFrame": 1179,
      "endFrame": 1337
    },
    {
      "bg": "bg-09.jpg",
      "bgMotion": "zoom-out",
      "char": "char-00.png",
      "charMotion": "static",
      "line": 10,
      "startFrame": 1338,
      "endFrame": 1469
    }
  ],
  "target_duration_seconds": 60,
  "title": "What If Gravity Stopped for 10 Seconds?",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 1470
};
