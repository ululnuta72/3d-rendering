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
  "character": "Adi, a young engineer with an oversized round egg-shaped head taking up half his visible height, pale peach skin, two small black dot eyes, a small dark wavy moustache, no nose and no neck, short squat body, blue hard hat, orange high-visibility vest, simple flat 2D cartoon with thick black outlines and flat solid colours, almost no shading",
  "language": "en",
  "lines": [
    {
      "text": "An engineer builds his dam bent like a bow.",
      "karaoke": [
        {
          "word": "An",
          "startFrame": 0,
          "endFrame": 5
        },
        {
          "word": "engineer",
          "startFrame": 6,
          "endFrame": 15
        },
        {
          "word": "builds",
          "startFrame": 16,
          "endFrame": 27
        },
        {
          "word": "his",
          "startFrame": 28,
          "endFrame": 33
        },
        {
          "word": "dam",
          "startFrame": 34,
          "endFrame": 39
        },
        {
          "word": "bent",
          "startFrame": 40,
          "endFrame": 53
        },
        {
          "word": "like",
          "startFrame": 54,
          "endFrame": 61
        },
        {
          "word": "a",
          "startFrame": 62,
          "endFrame": 65
        },
        {
          "word": "bow.",
          "startFrame": 66,
          "endFrame": 70
        }
      ]
    },
    {
      "text": "His rival builds his straight as a ruler.",
      "karaoke": [
        {
          "word": "His",
          "startFrame": 86,
          "endFrame": 88
        },
        {
          "word": "rival",
          "startFrame": 89,
          "endFrame": 97
        },
        {
          "word": "builds",
          "startFrame": 98,
          "endFrame": 108
        },
        {
          "word": "his",
          "startFrame": 109,
          "endFrame": 113
        },
        {
          "word": "straight",
          "startFrame": 114,
          "endFrame": 126
        },
        {
          "word": "as",
          "startFrame": 127,
          "endFrame": 133
        },
        {
          "word": "a",
          "startFrame": 134,
          "endFrame": 136
        },
        {
          "word": "ruler.",
          "startFrame": 137,
          "endFrame": 146
        }
      ]
    },
    {
      "text": "A river behind them could drown a whole town.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 159,
          "endFrame": 161
        },
        {
          "word": "river",
          "startFrame": 162,
          "endFrame": 167
        },
        {
          "word": "behind",
          "startFrame": 168,
          "endFrame": 177
        },
        {
          "word": "them",
          "startFrame": 178,
          "endFrame": 183
        },
        {
          "word": "could",
          "startFrame": 184,
          "endFrame": 188
        },
        {
          "word": "drown",
          "startFrame": 189,
          "endFrame": 201
        },
        {
          "word": "a",
          "startFrame": 202,
          "endFrame": 208
        },
        {
          "word": "whole",
          "startFrame": 209,
          "endFrame": 212
        },
        {
          "word": "town.",
          "startFrame": 213,
          "endFrame": 220
        }
      ]
    },
    {
      "text": "The straight dam looks perfect. Thick. Solid. Serious.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 236,
          "endFrame": 237
        },
        {
          "word": "straight",
          "startFrame": 238,
          "endFrame": 243
        },
        {
          "word": "dam",
          "startFrame": 244,
          "endFrame": 250
        },
        {
          "word": "looks",
          "startFrame": 251,
          "endFrame": 256
        },
        {
          "word": "perfect.",
          "startFrame": 257,
          "endFrame": 272
        },
        {
          "word": "Thick.",
          "startFrame": 284,
          "endFrame": 290
        },
        {
          "word": "Solid.",
          "startFrame": 298,
          "endFrame": 310
        },
        {
          "word": "Serious.",
          "startFrame": 319,
          "endFrame": 334
        }
      ]
    },
    {
      "text": "The curved one looks like a mistake.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 350,
          "endFrame": 354
        },
        {
          "word": "curved",
          "startFrame": 355,
          "endFrame": 369
        },
        {
          "word": "one",
          "startFrame": 370,
          "endFrame": 375
        },
        {
          "word": "looks",
          "startFrame": 376,
          "endFrame": 388
        },
        {
          "word": "like",
          "startFrame": 389,
          "endFrame": 395
        },
        {
          "word": "a",
          "startFrame": 396,
          "endFrame": 404
        },
        {
          "word": "mistake.",
          "startFrame": 405,
          "endFrame": 413
        }
      ]
    },
    {
      "text": "The boss laughs. 'A dam is a wall, not a smile.'",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 432,
          "endFrame": 433
        },
        {
          "word": "boss",
          "startFrame": 434,
          "endFrame": 438
        },
        {
          "word": "laughs.",
          "startFrame": 439,
          "endFrame": 445
        },
        {
          "word": "'A",
          "startFrame": 463,
          "endFrame": 465
        },
        {
          "word": "dam",
          "startFrame": 466,
          "endFrame": 472
        },
        {
          "word": "is",
          "startFrame": 473,
          "endFrame": 478
        },
        {
          "word": "a",
          "startFrame": 479,
          "endFrame": 482
        },
        {
          "word": "wall,",
          "startFrame": 483,
          "endFrame": 490
        },
        {
          "word": "not",
          "startFrame": 501,
          "endFrame": 503
        },
        {
          "word": "a",
          "startFrame": 504,
          "endFrame": 508
        },
        {
          "word": "smile.'",
          "startFrame": 509,
          "endFrame": 519
        }
      ]
    },
    {
      "text": "The workers call the curved dam 'the banana.'",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 534,
          "endFrame": 536
        },
        {
          "word": "workers",
          "startFrame": 537,
          "endFrame": 544
        },
        {
          "word": "call",
          "startFrame": 545,
          "endFrame": 551
        },
        {
          "word": "the",
          "startFrame": 552,
          "endFrame": 556
        },
        {
          "word": "curved",
          "startFrame": 557,
          "endFrame": 568
        },
        {
          "word": "dam",
          "startFrame": 569,
          "endFrame": 576
        },
        {
          "word": "'the",
          "startFrame": 577,
          "endFrame": 589
        },
        {
          "word": "banana.'",
          "startFrame": 590,
          "endFrame": 601
        }
      ]
    },
    {
      "text": "The engineer says nothing. He just keeps building.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 617,
          "endFrame": 618
        },
        {
          "word": "engineer",
          "startFrame": 619,
          "endFrame": 624
        },
        {
          "word": "says",
          "startFrame": 625,
          "endFrame": 631
        },
        {
          "word": "nothing.",
          "startFrame": 632,
          "endFrame": 643
        },
        {
          "word": "He",
          "startFrame": 651,
          "endFrame": 653
        },
        {
          "word": "just",
          "startFrame": 654,
          "endFrame": 657
        },
        {
          "word": "keeps",
          "startFrame": 658,
          "endFrame": 668
        },
        {
          "word": "building.",
          "startFrame": 669,
          "endFrame": 679
        }
      ]
    },
    {
      "text": "The straight dam finishes first. Everyone cheers.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 695,
          "endFrame": 697
        },
        {
          "word": "straight",
          "startFrame": 698,
          "endFrame": 706
        },
        {
          "word": "dam",
          "startFrame": 707,
          "endFrame": 714
        },
        {
          "word": "finishes",
          "startFrame": 715,
          "endFrame": 722
        },
        {
          "word": "first.",
          "startFrame": 723,
          "endFrame": 731
        },
        {
          "word": "Everyone",
          "startFrame": 744,
          "endFrame": 751
        },
        {
          "word": "cheers.",
          "startFrame": 752,
          "endFrame": 759
        }
      ]
    },
    {
      "text": "Water rises behind it. Not a crack.",
      "karaoke": [
        {
          "word": "Water",
          "startFrame": 773,
          "endFrame": 783
        },
        {
          "word": "rises",
          "startFrame": 784,
          "endFrame": 793
        },
        {
          "word": "behind",
          "startFrame": 794,
          "endFrame": 803
        },
        {
          "word": "it.",
          "startFrame": 804,
          "endFrame": 813
        },
        {
          "word": "Not",
          "startFrame": 814,
          "endFrame": 824
        },
        {
          "word": "a",
          "startFrame": 825,
          "endFrame": 834
        },
        {
          "word": "crack.",
          "startFrame": 835,
          "endFrame": 844
        }
      ]
    },
    {
      "text": "The curved dam creaks as the water rises.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 849,
          "endFrame": 859
        },
        {
          "word": "curved",
          "startFrame": 860,
          "endFrame": 870
        },
        {
          "word": "dam",
          "startFrame": 871,
          "endFrame": 880
        },
        {
          "word": "creaks",
          "startFrame": 881,
          "endFrame": 891
        },
        {
          "word": "as",
          "startFrame": 892,
          "endFrame": 902
        },
        {
          "word": "the",
          "startFrame": 903,
          "endFrame": 912
        },
        {
          "word": "water",
          "startFrame": 913,
          "endFrame": 923
        },
        {
          "word": "rises.",
          "startFrame": 924,
          "endFrame": 933
        }
      ]
    },
    {
      "text": "The straight dam says nothing.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 942,
          "endFrame": 944
        },
        {
          "word": "straight",
          "startFrame": 945,
          "endFrame": 955
        },
        {
          "word": "dam",
          "startFrame": 956,
          "endFrame": 963
        },
        {
          "word": "says",
          "startFrame": 964,
          "endFrame": 973
        },
        {
          "word": "nothing.",
          "startFrame": 974,
          "endFrame": 988
        }
      ]
    },
    {
      "text": "That night, the engineer puts two strips of paper on a table.",
      "karaoke": [
        {
          "word": "That",
          "startFrame": 1004,
          "endFrame": 1008
        },
        {
          "word": "night,",
          "startFrame": 1009,
          "endFrame": 1014
        },
        {
          "word": "the",
          "startFrame": 1021,
          "endFrame": 1024
        },
        {
          "word": "engineer",
          "startFrame": 1025,
          "endFrame": 1033
        },
        {
          "word": "puts",
          "startFrame": 1034,
          "endFrame": 1041
        },
        {
          "word": "two",
          "startFrame": 1042,
          "endFrame": 1053
        },
        {
          "word": "strips",
          "startFrame": 1054,
          "endFrame": 1061
        },
        {
          "word": "of",
          "startFrame": 1062,
          "endFrame": 1068
        },
        {
          "word": "paper",
          "startFrame": 1069,
          "endFrame": 1074
        },
        {
          "word": "on",
          "startFrame": 1075,
          "endFrame": 1084
        },
        {
          "word": "a",
          "startFrame": 1085,
          "endFrame": 1086
        },
        {
          "word": "table.",
          "startFrame": 1087,
          "endFrame": 1095
        }
      ]
    },
    {
      "text": "One flat. One bent into an arch.",
      "karaoke": [
        {
          "word": "One",
          "startFrame": 1109,
          "endFrame": 1113
        },
        {
          "word": "flat.",
          "startFrame": 1114,
          "endFrame": 1122
        },
        {
          "word": "One",
          "startFrame": 1132,
          "endFrame": 1141
        },
        {
          "word": "bent",
          "startFrame": 1142,
          "endFrame": 1151
        },
        {
          "word": "into",
          "startFrame": 1152,
          "endFrame": 1162
        },
        {
          "word": "an",
          "startFrame": 1163,
          "endFrame": 1167
        },
        {
          "word": "arch.",
          "startFrame": 1168,
          "endFrame": 1171
        }
      ]
    },
    {
      "text": "He drops a coin on the flat one. It sags.",
      "karaoke": [
        {
          "word": "He",
          "startFrame": 1187,
          "endFrame": 1189
        },
        {
          "word": "drops",
          "startFrame": 1190,
          "endFrame": 1193
        },
        {
          "word": "a",
          "startFrame": 1194,
          "endFrame": 1200
        },
        {
          "word": "coin",
          "startFrame": 1201,
          "endFrame": 1205
        },
        {
          "word": "on",
          "startFrame": 1206,
          "endFrame": 1212
        },
        {
          "word": "the",
          "startFrame": 1213,
          "endFrame": 1215
        },
        {
          "word": "flat",
          "startFrame": 1216,
          "endFrame": 1221
        },
        {
          "word": "one.",
          "startFrame": 1222,
          "endFrame": 1227
        },
        {
          "word": "It",
          "startFrame": 1237,
          "endFrame": 1240
        },
        {
          "word": "sags.",
          "startFrame": 1241,
          "endFrame": 1258
        }
      ]
    },
    {
      "text": "He drops coin after coin on the curved one.",
      "karaoke": [
        {
          "word": "He",
          "startFrame": 1270,
          "endFrame": 1271
        },
        {
          "word": "drops",
          "startFrame": 1272,
          "endFrame": 1277
        },
        {
          "word": "coin",
          "startFrame": 1278,
          "endFrame": 1290
        },
        {
          "word": "after",
          "startFrame": 1291,
          "endFrame": 1297
        },
        {
          "word": "coin",
          "startFrame": 1298,
          "endFrame": 1307
        },
        {
          "word": "on",
          "startFrame": 1308,
          "endFrame": 1315
        },
        {
          "word": "the",
          "startFrame": 1316,
          "endFrame": 1321
        },
        {
          "word": "curved",
          "startFrame": 1322,
          "endFrame": 1333
        },
        {
          "word": "one.",
          "startFrame": 1334,
          "endFrame": 1339
        }
      ]
    },
    {
      "text": "It holds them all.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 1353,
          "endFrame": 1356
        },
        {
          "word": "holds",
          "startFrame": 1357,
          "endFrame": 1365
        },
        {
          "word": "them",
          "startFrame": 1366,
          "endFrame": 1371
        },
        {
          "word": "all.",
          "startFrame": 1372,
          "endFrame": 1380
        }
      ]
    },
    {
      "text": "The boss snorts. 'Paper is not concrete.'",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1395,
          "endFrame": 1395
        },
        {
          "word": "boss",
          "startFrame": 1396,
          "endFrame": 1401
        },
        {
          "word": "snorts.",
          "startFrame": 1402,
          "endFrame": 1413
        },
        {
          "word": "'Paper",
          "startFrame": 1426,
          "endFrame": 1435
        },
        {
          "word": "is",
          "startFrame": 1436,
          "endFrame": 1443
        },
        {
          "word": "not",
          "startFrame": 1444,
          "endFrame": 1452
        },
        {
          "word": "concrete.'",
          "startFrame": 1453,
          "endFrame": 1467
        }
      ]
    },
    {
      "text": "The engineer just smiles. The shape is the same.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1483,
          "endFrame": 1485
        },
        {
          "word": "engineer",
          "startFrame": 1486,
          "endFrame": 1491
        },
        {
          "word": "just",
          "startFrame": 1492,
          "endFrame": 1498
        },
        {
          "word": "smiles.",
          "startFrame": 1499,
          "endFrame": 1505
        },
        {
          "word": "The",
          "startFrame": 1518,
          "endFrame": 1521
        },
        {
          "word": "shape",
          "startFrame": 1522,
          "endFrame": 1533
        },
        {
          "word": "is",
          "startFrame": 1534,
          "endFrame": 1540
        },
        {
          "word": "the",
          "startFrame": 1541,
          "endFrame": 1543
        },
        {
          "word": "same.",
          "startFrame": 1544,
          "endFrame": 1550
        }
      ]
    },
    {
      "text": "Meanwhile, the river keeps rising.",
      "karaoke": [
        {
          "word": "Meanwhile,",
          "startFrame": 1561,
          "endFrame": 1575
        },
        {
          "word": "the",
          "startFrame": 1576,
          "endFrame": 1589
        },
        {
          "word": "river",
          "startFrame": 1590,
          "endFrame": 1603
        },
        {
          "word": "keeps",
          "startFrame": 1604,
          "endFrame": 1618
        },
        {
          "word": "rising.",
          "startFrame": 1619,
          "endFrame": 1632
        }
      ]
    },
    {
      "text": "The straight dam groans. A crack runs down its face.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1638,
          "endFrame": 1647
        },
        {
          "word": "straight",
          "startFrame": 1648,
          "endFrame": 1657
        },
        {
          "word": "dam",
          "startFrame": 1658,
          "endFrame": 1667
        },
        {
          "word": "groans.",
          "startFrame": 1668,
          "endFrame": 1677
        },
        {
          "word": "A",
          "startFrame": 1678,
          "endFrame": 1687
        },
        {
          "word": "crack",
          "startFrame": 1688,
          "endFrame": 1697
        },
        {
          "word": "runs",
          "startFrame": 1698,
          "endFrame": 1707
        },
        {
          "word": "down",
          "startFrame": 1708,
          "endFrame": 1718
        },
        {
          "word": "its",
          "startFrame": 1719,
          "endFrame": 1728
        },
        {
          "word": "face.",
          "startFrame": 1729,
          "endFrame": 1738
        }
      ]
    },
    {
      "text": "The water finds the crack. And pushes.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1743,
          "endFrame": 1746
        },
        {
          "word": "water",
          "startFrame": 1747,
          "endFrame": 1754
        },
        {
          "word": "finds",
          "startFrame": 1755,
          "endFrame": 1765
        },
        {
          "word": "the",
          "startFrame": 1766,
          "endFrame": 1770
        },
        {
          "word": "crack.",
          "startFrame": 1771,
          "endFrame": 1777
        },
        {
          "word": "And",
          "startFrame": 1778,
          "endFrame": 1794
        },
        {
          "word": "pushes.",
          "startFrame": 1795,
          "endFrame": 1806
        }
      ]
    },
    {
      "text": "The river hits hardest. The curved dam holds.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1822,
          "endFrame": 1824
        },
        {
          "word": "river",
          "startFrame": 1825,
          "endFrame": 1830
        },
        {
          "word": "hits",
          "startFrame": 1831,
          "endFrame": 1839
        },
        {
          "word": "hardest.",
          "startFrame": 1840,
          "endFrame": 1848
        },
        {
          "word": "The",
          "startFrame": 1861,
          "endFrame": 1863
        },
        {
          "word": "curved",
          "startFrame": 1864,
          "endFrame": 1870
        },
        {
          "word": "dam",
          "startFrame": 1871,
          "endFrame": 1878
        },
        {
          "word": "holds.",
          "startFrame": 1879,
          "endFrame": 1890
        }
      ]
    },
    {
      "text": "The straight dam takes the same river — and bursts.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1905,
          "endFrame": 1912
        },
        {
          "word": "straight",
          "startFrame": 1913,
          "endFrame": 1921
        },
        {
          "word": "dam",
          "startFrame": 1922,
          "endFrame": 1929
        },
        {
          "word": "takes",
          "startFrame": 1930,
          "endFrame": 1938
        },
        {
          "word": "the",
          "startFrame": 1939,
          "endFrame": 1946
        },
        {
          "word": "same",
          "startFrame": 1947,
          "endFrame": 1955
        },
        {
          "word": "river",
          "startFrame": 1956,
          "endFrame": 1963
        },
        {
          "word": "—",
          "startFrame": 1964,
          "endFrame": 1972
        },
        {
          "word": "and",
          "startFrame": 1973,
          "endFrame": 1980
        },
        {
          "word": "bursts.",
          "startFrame": 1981,
          "endFrame": 1989
        }
      ]
    }
  ],
  "niche": "WHAT IF",
  "shots": [
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-in",
      "char": "char-00.png",
      "charMotion": "bob",
      "line": 0,
      "startFrame": 0,
      "endFrame": 83
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "pan-left",
      "char": "char-01.png",
      "charMotion": "static",
      "line": 1,
      "startFrame": 84,
      "endFrame": 157
    },
    {
      "bg": "bg-00.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 2,
      "startFrame": 158,
      "endFrame": 233
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 3,
      "startFrame": 234,
      "endFrame": 347
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "pan-right",
      "char": null,
      "charMotion": "static",
      "line": 4,
      "startFrame": 348,
      "endFrame": 428
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": "char-02.png",
      "charMotion": "static",
      "line": 5,
      "startFrame": 429,
      "endFrame": 531
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-in",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 6,
      "startFrame": 532,
      "endFrame": 614
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "pan-left",
      "char": "char-00.png",
      "charMotion": "bob",
      "line": 7,
      "startFrame": 615,
      "endFrame": 692
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "zoom-out",
      "char": "char-04.png",
      "charMotion": "bob",
      "line": 8,
      "startFrame": 693,
      "endFrame": 772
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 9,
      "startFrame": 773,
      "endFrame": 848
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 10,
      "startFrame": 849,
      "endFrame": 938
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 11,
      "startFrame": 939,
      "endFrame": 1001
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": "char-05.png",
      "charMotion": "static",
      "line": 12,
      "startFrame": 1002,
      "endFrame": 1104
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 13,
      "startFrame": 1105,
      "endFrame": 1185
    },
    {
      "bg": "bg-06.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 14,
      "startFrame": 1186,
      "endFrame": 1267
    },
    {
      "bg": "bg-07.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 15,
      "startFrame": 1268,
      "endFrame": 1350
    },
    {
      "bg": "bg-07.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 16,
      "startFrame": 1351,
      "endFrame": 1391
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": "char-06.png",
      "charMotion": "static",
      "line": 17,
      "startFrame": 1392,
      "endFrame": 1481
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": "char-07.png",
      "charMotion": "static",
      "line": 18,
      "startFrame": 1482,
      "endFrame": 1560
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 19,
      "startFrame": 1561,
      "endFrame": 1637
    },
    {
      "bg": "bg-08.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 20,
      "startFrame": 1638,
      "endFrame": 1742
    },
    {
      "bg": "bg-08.jpg",
      "bgMotion": "pan-right",
      "char": null,
      "charMotion": "static",
      "line": 21,
      "startFrame": 1743,
      "endFrame": 1820
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 22,
      "startFrame": 1821,
      "endFrame": 1904
    },
    {
      "bg": "bg-09.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 23,
      "startFrame": 1905,
      "endFrame": 1989
    }
  ],
  "target_duration_seconds": 66,
  "title": "Why Perfect Dams Don't Work",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 1990
};
