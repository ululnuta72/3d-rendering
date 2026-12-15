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
          "endFrame": 13
        },
        {
          "word": "is",
          "startFrame": 14,
          "endFrame": 21
        },
        {
          "word": "about",
          "startFrame": 22,
          "endFrame": 24
        },
        {
          "word": "to",
          "startFrame": 25,
          "endFrame": 28
        },
        {
          "word": "lift",
          "startFrame": 29,
          "endFrame": 36
        },
        {
          "word": "itself.",
          "startFrame": 37,
          "endFrame": 47
        },
        {
          "word": "No",
          "startFrame": 61,
          "endFrame": 68
        },
        {
          "word": "bigger",
          "startFrame": 69,
          "endFrame": 78
        },
        {
          "word": "crane",
          "startFrame": 79,
          "endFrame": 86
        },
        {
          "word": "is",
          "startFrame": 87,
          "endFrame": 91
        },
        {
          "word": "coming.",
          "startFrame": 92,
          "endFrame": 97
        }
      ]
    },
    {
      "text": "So how does it grow, one section at a time?",
      "karaoke": [
        {
          "word": "So",
          "startFrame": 109,
          "endFrame": 114
        },
        {
          "word": "how",
          "startFrame": 122,
          "endFrame": 128
        },
        {
          "word": "does",
          "startFrame": 129,
          "endFrame": 131
        },
        {
          "word": "it",
          "startFrame": 132,
          "endFrame": 133
        },
        {
          "word": "grow,",
          "startFrame": 134,
          "endFrame": 141
        },
        {
          "word": "one",
          "startFrame": 142,
          "endFrame": 156
        },
        {
          "word": "section",
          "startFrame": 157,
          "endFrame": 169
        },
        {
          "word": "at",
          "startFrame": 170,
          "endFrame": 173
        },
        {
          "word": "a",
          "startFrame": 174,
          "endFrame": 175
        },
        {
          "word": "time?",
          "startFrame": 176,
          "endFrame": 182
        }
      ]
    },
    {
      "text": "Around the top of the mast sits a steel cage.",
      "karaoke": [
        {
          "word": "Around",
          "startFrame": 193,
          "endFrame": 198
        },
        {
          "word": "the",
          "startFrame": 199,
          "endFrame": 202
        },
        {
          "word": "top",
          "startFrame": 203,
          "endFrame": 210
        },
        {
          "word": "of",
          "startFrame": 211,
          "endFrame": 213
        },
        {
          "word": "the",
          "startFrame": 214,
          "endFrame": 216
        },
        {
          "word": "mast",
          "startFrame": 217,
          "endFrame": 223
        },
        {
          "word": "sits",
          "startFrame": 226,
          "endFrame": 236
        },
        {
          "word": "a",
          "startFrame": 237,
          "endFrame": 240
        },
        {
          "word": "steel",
          "startFrame": 241,
          "endFrame": 251
        },
        {
          "word": "cage.",
          "startFrame": 252,
          "endFrame": 261
        }
      ]
    },
    {
      "text": "First, the whole top is unbolted from the mast.",
      "karaoke": [
        {
          "word": "First,",
          "startFrame": 277,
          "endFrame": 282
        },
        {
          "word": "the",
          "startFrame": 290,
          "endFrame": 295
        },
        {
          "word": "whole",
          "startFrame": 296,
          "endFrame": 302
        },
        {
          "word": "top",
          "startFrame": 303,
          "endFrame": 310
        },
        {
          "word": "is",
          "startFrame": 311,
          "endFrame": 320
        },
        {
          "word": "unbolted",
          "startFrame": 321,
          "endFrame": 337
        },
        {
          "word": "from",
          "startFrame": 338,
          "endFrame": 342
        },
        {
          "word": "the",
          "startFrame": 343,
          "endFrame": 346
        },
        {
          "word": "mast.",
          "startFrame": 347,
          "endFrame": 351
        }
      ]
    },
    {
      "text": "It can weigh a hundred tons, so it must balance perfectly.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 365,
          "endFrame": 374
        },
        {
          "word": "can",
          "startFrame": 375,
          "endFrame": 384
        },
        {
          "word": "weigh",
          "startFrame": 385,
          "endFrame": 393
        },
        {
          "word": "a",
          "startFrame": 394,
          "endFrame": 403
        },
        {
          "word": "hundred",
          "startFrame": 404,
          "endFrame": 412
        },
        {
          "word": "tons,",
          "startFrame": 413,
          "endFrame": 422
        },
        {
          "word": "so",
          "startFrame": 423,
          "endFrame": 432
        },
        {
          "word": "it",
          "startFrame": 433,
          "endFrame": 441
        },
        {
          "word": "must",
          "startFrame": 442,
          "endFrame": 451
        },
        {
          "word": "balance",
          "startFrame": 452,
          "endFrame": 461
        },
        {
          "word": "perfectly.",
          "startFrame": 462,
          "endFrame": 470
        }
      ]
    },
    {
      "text": "The trolley is parked at exactly the right spot.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 476,
          "endFrame": 478
        },
        {
          "word": "trolley",
          "startFrame": 479,
          "endFrame": 487
        },
        {
          "word": "is",
          "startFrame": 488,
          "endFrame": 490
        },
        {
          "word": "parked",
          "startFrame": 491,
          "endFrame": 496
        },
        {
          "word": "at",
          "startFrame": 497,
          "endFrame": 501
        },
        {
          "word": "exactly",
          "startFrame": 502,
          "endFrame": 520
        },
        {
          "word": "the",
          "startFrame": 521,
          "endFrame": 528
        },
        {
          "word": "right",
          "startFrame": 529,
          "endFrame": 533
        },
        {
          "word": "spot.",
          "startFrame": 534,
          "endFrame": 541
        }
      ]
    },
    {
      "text": "A hydraulic ram inside the cage pushes it upward.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 554,
          "endFrame": 558
        },
        {
          "word": "hydraulic",
          "startFrame": 559,
          "endFrame": 571
        },
        {
          "word": "ram",
          "startFrame": 572,
          "endFrame": 579
        },
        {
          "word": "inside",
          "startFrame": 580,
          "endFrame": 591
        },
        {
          "word": "the",
          "startFrame": 592,
          "endFrame": 597
        },
        {
          "word": "cage",
          "startFrame": 598,
          "endFrame": 603
        },
        {
          "word": "pushes",
          "startFrame": 604,
          "endFrame": 616
        },
        {
          "word": "it",
          "startFrame": 617,
          "endFrame": 622
        },
        {
          "word": "upward.",
          "startFrame": 623,
          "endFrame": 631
        }
      ]
    },
    {
      "text": "A gap opens in the mast, one section tall.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 643,
          "endFrame": 646
        },
        {
          "word": "gap",
          "startFrame": 647,
          "endFrame": 652
        },
        {
          "word": "opens",
          "startFrame": 653,
          "endFrame": 664
        },
        {
          "word": "in",
          "startFrame": 665,
          "endFrame": 669
        },
        {
          "word": "the",
          "startFrame": 670,
          "endFrame": 672
        },
        {
          "word": "mast,",
          "startFrame": 673,
          "endFrame": 678
        },
        {
          "word": "one",
          "startFrame": 689,
          "endFrame": 692
        },
        {
          "word": "section",
          "startFrame": 693,
          "endFrame": 701
        },
        {
          "word": "tall.",
          "startFrame": 702,
          "endFrame": 708
        }
      ]
    },
    {
      "text": "The new section rolls in on a rail.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 720,
          "endFrame": 724
        },
        {
          "word": "new",
          "startFrame": 725,
          "endFrame": 732
        },
        {
          "word": "section",
          "startFrame": 733,
          "endFrame": 741
        },
        {
          "word": "rolls",
          "startFrame": 742,
          "endFrame": 750
        },
        {
          "word": "in",
          "startFrame": 751,
          "endFrame": 759
        },
        {
          "word": "on",
          "startFrame": 760,
          "endFrame": 766
        },
        {
          "word": "a",
          "startFrame": 767,
          "endFrame": 771
        },
        {
          "word": "rail.",
          "startFrame": 772,
          "endFrame": 779
        }
      ]
    },
    {
      "text": "It is pinned in place, top and bottom.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 789,
          "endFrame": 796
        },
        {
          "word": "is",
          "startFrame": 797,
          "endFrame": 805
        },
        {
          "word": "pinned",
          "startFrame": 806,
          "endFrame": 814
        },
        {
          "word": "in",
          "startFrame": 815,
          "endFrame": 823
        },
        {
          "word": "place,",
          "startFrame": 824,
          "endFrame": 831
        },
        {
          "word": "top",
          "startFrame": 832,
          "endFrame": 840
        },
        {
          "word": "and",
          "startFrame": 841,
          "endFrame": 849
        },
        {
          "word": "bottom.",
          "startFrame": 850,
          "endFrame": 857
        }
      ]
    },
    {
      "text": "The ram lets go. The crane stands taller.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 861,
          "endFrame": 871
        },
        {
          "word": "ram",
          "startFrame": 872,
          "endFrame": 882
        },
        {
          "word": "lets",
          "startFrame": 883,
          "endFrame": 892
        },
        {
          "word": "go.",
          "startFrame": 893,
          "endFrame": 903
        },
        {
          "word": "The",
          "startFrame": 904,
          "endFrame": 913
        },
        {
          "word": "crane",
          "startFrame": 914,
          "endFrame": 924
        },
        {
          "word": "stands",
          "startFrame": 925,
          "endFrame": 935
        },
        {
          "word": "taller.",
          "startFrame": 936,
          "endFrame": 945
        }
      ]
    },
    {
      "text": "Repeat, and the crane climbs with the building.",
      "karaoke": [
        {
          "word": "Repeat,",
          "startFrame": 953,
          "endFrame": 958
        },
        {
          "word": "and",
          "startFrame": 970,
          "endFrame": 972
        },
        {
          "word": "the",
          "startFrame": 973,
          "endFrame": 976
        },
        {
          "word": "crane",
          "startFrame": 977,
          "endFrame": 984
        },
        {
          "word": "climbs",
          "startFrame": 985,
          "endFrame": 999
        },
        {
          "word": "with",
          "startFrame": 1000,
          "endFrame": 1005
        },
        {
          "word": "the",
          "startFrame": 1006,
          "endFrame": 1008
        },
        {
          "word": "building.",
          "startFrame": 1009,
          "endFrame": 1017
        }
      ]
    },
    {
      "text": "Next time you see one, look for the cage.",
      "karaoke": [
        {
          "word": "Next",
          "startFrame": 1030,
          "endFrame": 1036
        },
        {
          "word": "time",
          "startFrame": 1037,
          "endFrame": 1040
        },
        {
          "word": "you",
          "startFrame": 1041,
          "endFrame": 1044
        },
        {
          "word": "see",
          "startFrame": 1045,
          "endFrame": 1048
        },
        {
          "word": "one,",
          "startFrame": 1049,
          "endFrame": 1054
        },
        {
          "word": "look",
          "startFrame": 1061,
          "endFrame": 1065
        },
        {
          "word": "for",
          "startFrame": 1066,
          "endFrame": 1070
        },
        {
          "word": "the",
          "startFrame": 1071,
          "endFrame": 1075
        },
        {
          "word": "cage.",
          "startFrame": 1076,
          "endFrame": 1087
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
      "endFrame": 107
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
      "startFrame": 108,
      "endFrame": 190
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
      "startFrame": 191,
      "endFrame": 274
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
      "startFrame": 275,
      "endFrame": 364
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
      "startFrame": 365,
      "endFrame": 473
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
      "startFrame": 474,
      "endFrame": 552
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
      "startFrame": 553,
      "endFrame": 642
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
      "startFrame": 643,
      "endFrame": 717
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
      "startFrame": 718,
      "endFrame": 788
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
      "startFrame": 789,
      "endFrame": 860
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
      "startFrame": 861,
      "endFrame": 948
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
      "startFrame": 949,
      "endFrame": 1028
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
      "startFrame": 1029,
      "endFrame": 1098
    }
  ],
  "totalFrames": 1099
};
