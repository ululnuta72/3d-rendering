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
      "text": "A mayor promises to end traffic forever.",
      "karaoke": [
        {
          "word": "A",
          "startFrame": 0,
          "endFrame": 4
        },
        {
          "word": "mayor",
          "startFrame": 5,
          "endFrame": 11
        },
        {
          "word": "promises",
          "startFrame": 12,
          "endFrame": 24
        },
        {
          "word": "to",
          "startFrame": 25,
          "endFrame": 32
        },
        {
          "word": "end",
          "startFrame": 33,
          "endFrame": 42
        },
        {
          "word": "traffic",
          "startFrame": 43,
          "endFrame": 56
        },
        {
          "word": "forever.",
          "startFrame": 57,
          "endFrame": 69
        }
      ]
    },
    {
      "text": "He builds the widest highway on Earth. Twelve lanes.",
      "karaoke": [
        {
          "word": "He",
          "startFrame": 84,
          "endFrame": 86
        },
        {
          "word": "builds",
          "startFrame": 87,
          "endFrame": 93
        },
        {
          "word": "the",
          "startFrame": 94,
          "endFrame": 100
        },
        {
          "word": "widest",
          "startFrame": 101,
          "endFrame": 115
        },
        {
          "word": "highway",
          "startFrame": 116,
          "endFrame": 123
        },
        {
          "word": "on",
          "startFrame": 124,
          "endFrame": 129
        },
        {
          "word": "Earth.",
          "startFrame": 130,
          "endFrame": 139
        },
        {
          "word": "Twelve",
          "startFrame": 155,
          "endFrame": 163
        },
        {
          "word": "lanes.",
          "startFrame": 164,
          "endFrame": 172
        }
      ]
    },
    {
      "text": "His rival keeps the old road. Two lanes. Slow. Honest.",
      "karaoke": [
        {
          "word": "His",
          "startFrame": 190,
          "endFrame": 193
        },
        {
          "word": "rival",
          "startFrame": 194,
          "endFrame": 200
        },
        {
          "word": "keeps",
          "startFrame": 201,
          "endFrame": 207
        },
        {
          "word": "the",
          "startFrame": 208,
          "endFrame": 212
        },
        {
          "word": "old",
          "startFrame": 213,
          "endFrame": 216
        },
        {
          "word": "road.",
          "startFrame": 217,
          "endFrame": 222
        },
        {
          "word": "Two",
          "startFrame": 234,
          "endFrame": 236
        },
        {
          "word": "lanes.",
          "startFrame": 237,
          "endFrame": 241
        },
        {
          "word": "Slow.",
          "startFrame": 242,
          "endFrame": 261
        },
        {
          "word": "Honest.",
          "startFrame": 274,
          "endFrame": 282
        }
      ]
    },
    {
      "text": "The new highway looks perfect. Wide. Smooth. Serious.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 299,
          "endFrame": 300
        },
        {
          "word": "new",
          "startFrame": 301,
          "endFrame": 304
        },
        {
          "word": "highway",
          "startFrame": 305,
          "endFrame": 310
        },
        {
          "word": "looks",
          "startFrame": 311,
          "endFrame": 317
        },
        {
          "word": "perfect.",
          "startFrame": 318,
          "endFrame": 333
        },
        {
          "word": "Wide.",
          "startFrame": 346,
          "endFrame": 352
        },
        {
          "word": "Smooth.",
          "startFrame": 359,
          "endFrame": 369
        },
        {
          "word": "Serious.",
          "startFrame": 380,
          "endFrame": 393
        }
      ]
    },
    {
      "text": "The old road looks like a mistake.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 409,
          "endFrame": 412
        },
        {
          "word": "old",
          "startFrame": 413,
          "endFrame": 418
        },
        {
          "word": "road",
          "startFrame": 419,
          "endFrame": 427
        },
        {
          "word": "looks",
          "startFrame": 428,
          "endFrame": 437
        },
        {
          "word": "like",
          "startFrame": 438,
          "endFrame": 449
        },
        {
          "word": "a",
          "startFrame": 450,
          "endFrame": 453
        },
        {
          "word": "mistake.",
          "startFrame": 454,
          "endFrame": 469
        }
      ]
    },
    {
      "text": "The mayor laughs. 'A road is a road. Wider is better.'",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 487,
          "endFrame": 488
        },
        {
          "word": "mayor",
          "startFrame": 489,
          "endFrame": 493
        },
        {
          "word": "laughs.",
          "startFrame": 494,
          "endFrame": 500
        },
        {
          "word": "'A",
          "startFrame": 515,
          "endFrame": 517
        },
        {
          "word": "road",
          "startFrame": 518,
          "endFrame": 525
        },
        {
          "word": "is",
          "startFrame": 526,
          "endFrame": 529
        },
        {
          "word": "a",
          "startFrame": 530,
          "endFrame": 532
        },
        {
          "word": "road.",
          "startFrame": 533,
          "endFrame": 538
        },
        {
          "word": "Wider",
          "startFrame": 551,
          "endFrame": 557
        },
        {
          "word": "is",
          "startFrame": 558,
          "endFrame": 567
        },
        {
          "word": "better.'",
          "startFrame": 568,
          "endFrame": 577
        }
      ]
    },
    {
      "text": "Drivers call the old road 'the snail.'",
      "karaoke": [
        {
          "word": "Drivers",
          "startFrame": 595,
          "endFrame": 601
        },
        {
          "word": "call",
          "startFrame": 602,
          "endFrame": 608
        },
        {
          "word": "the",
          "startFrame": 609,
          "endFrame": 613
        },
        {
          "word": "old",
          "startFrame": 614,
          "endFrame": 618
        },
        {
          "word": "road",
          "startFrame": 619,
          "endFrame": 627
        },
        {
          "word": "'the",
          "startFrame": 628,
          "endFrame": 637
        },
        {
          "word": "snail.'",
          "startFrame": 638,
          "endFrame": 647
        }
      ]
    },
    {
      "text": "The engineer says nothing. He just watches the cars.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 664,
          "endFrame": 667
        },
        {
          "word": "engineer",
          "startFrame": 668,
          "endFrame": 676
        },
        {
          "word": "says",
          "startFrame": 677,
          "endFrame": 684
        },
        {
          "word": "nothing.",
          "startFrame": 685,
          "endFrame": 695
        },
        {
          "word": "He",
          "startFrame": 703,
          "endFrame": 704
        },
        {
          "word": "just",
          "startFrame": 705,
          "endFrame": 708
        },
        {
          "word": "watches",
          "startFrame": 709,
          "endFrame": 722
        },
        {
          "word": "the",
          "startFrame": 723,
          "endFrame": 729
        },
        {
          "word": "cars.",
          "startFrame": 730,
          "endFrame": 735
        }
      ]
    },
    {
      "text": "The highway opens first. Everyone cheers.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 749,
          "endFrame": 760
        },
        {
          "word": "highway",
          "startFrame": 761,
          "endFrame": 772
        },
        {
          "word": "opens",
          "startFrame": 773,
          "endFrame": 785
        },
        {
          "word": "first.",
          "startFrame": 786,
          "endFrame": 797
        },
        {
          "word": "Everyone",
          "startFrame": 798,
          "endFrame": 809
        },
        {
          "word": "cheers.",
          "startFrame": 810,
          "endFrame": 821
        }
      ]
    },
    {
      "text": "The first week, it flows like water.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 826,
          "endFrame": 835
        },
        {
          "word": "first",
          "startFrame": 836,
          "endFrame": 845
        },
        {
          "word": "week,",
          "startFrame": 846,
          "endFrame": 855
        },
        {
          "word": "it",
          "startFrame": 856,
          "endFrame": 866
        },
        {
          "word": "flows",
          "startFrame": 867,
          "endFrame": 876
        },
        {
          "word": "like",
          "startFrame": 877,
          "endFrame": 886
        },
        {
          "word": "water.",
          "startFrame": 887,
          "endFrame": 896
        }
      ]
    },
    {
      "text": "The old road stays quiet. Too quiet.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 906,
          "endFrame": 906
        },
        {
          "word": "old",
          "startFrame": 907,
          "endFrame": 909
        },
        {
          "word": "road",
          "startFrame": 910,
          "endFrame": 915
        },
        {
          "word": "stays",
          "startFrame": 916,
          "endFrame": 925
        },
        {
          "word": "quiet.",
          "startFrame": 926,
          "endFrame": 936
        },
        {
          "word": "Too",
          "startFrame": 956,
          "endFrame": 960
        },
        {
          "word": "quiet.",
          "startFrame": 961,
          "endFrame": 972
        }
      ]
    },
    {
      "text": "Then the cars come. Cars that never drove before.",
      "karaoke": [
        {
          "word": "Then",
          "startFrame": 988,
          "endFrame": 991
        },
        {
          "word": "the",
          "startFrame": 992,
          "endFrame": 999
        },
        {
          "word": "cars",
          "startFrame": 1000,
          "endFrame": 1005
        },
        {
          "word": "come.",
          "startFrame": 1006,
          "endFrame": 1011
        },
        {
          "word": "Cars",
          "startFrame": 1022,
          "endFrame": 1026
        },
        {
          "word": "that",
          "startFrame": 1027,
          "endFrame": 1032
        },
        {
          "word": "never",
          "startFrame": 1033,
          "endFrame": 1044
        },
        {
          "word": "drove",
          "startFrame": 1045,
          "endFrame": 1052
        },
        {
          "word": "before.",
          "startFrame": 1053,
          "endFrame": 1063
        }
      ]
    },
    {
      "text": "People who took the train start driving.",
      "karaoke": [
        {
          "word": "People",
          "startFrame": 1078,
          "endFrame": 1081
        },
        {
          "word": "who",
          "startFrame": 1082,
          "endFrame": 1086
        },
        {
          "word": "took",
          "startFrame": 1087,
          "endFrame": 1093
        },
        {
          "word": "the",
          "startFrame": 1094,
          "endFrame": 1096
        },
        {
          "word": "train",
          "startFrame": 1097,
          "endFrame": 1105
        },
        {
          "word": "start",
          "startFrame": 1106,
          "endFrame": 1121
        },
        {
          "word": "driving.",
          "startFrame": 1122,
          "endFrame": 1135
        }
      ]
    },
    {
      "text": "People who stayed home start driving.",
      "karaoke": [
        {
          "word": "People",
          "startFrame": 1150,
          "endFrame": 1155
        },
        {
          "word": "who",
          "startFrame": 1156,
          "endFrame": 1161
        },
        {
          "word": "stayed",
          "startFrame": 1162,
          "endFrame": 1169
        },
        {
          "word": "home",
          "startFrame": 1170,
          "endFrame": 1180
        },
        {
          "word": "start",
          "startFrame": 1181,
          "endFrame": 1192
        },
        {
          "word": "driving.",
          "startFrame": 1193,
          "endFrame": 1204
        }
      ]
    },
    {
      "text": "That night, the engineer puts two toy cars on a table.",
      "karaoke": [
        {
          "word": "That",
          "startFrame": 1219,
          "endFrame": 1222
        },
        {
          "word": "night,",
          "startFrame": 1223,
          "endFrame": 1228
        },
        {
          "word": "the",
          "startFrame": 1237,
          "endFrame": 1239
        },
        {
          "word": "engineer",
          "startFrame": 1240,
          "endFrame": 1250
        },
        {
          "word": "puts",
          "startFrame": 1251,
          "endFrame": 1258
        },
        {
          "word": "two",
          "startFrame": 1259,
          "endFrame": 1272
        },
        {
          "word": "toy",
          "startFrame": 1273,
          "endFrame": 1283
        },
        {
          "word": "cars",
          "startFrame": 1284,
          "endFrame": 1291
        },
        {
          "word": "on",
          "startFrame": 1292,
          "endFrame": 1300
        },
        {
          "word": "a",
          "startFrame": 1301,
          "endFrame": 1303
        },
        {
          "word": "table.",
          "startFrame": 1304,
          "endFrame": 1310
        }
      ]
    },
    {
      "text": "One road. Two lanes. He pushes a car through.",
      "karaoke": [
        {
          "word": "One",
          "startFrame": 1325,
          "endFrame": 1327
        },
        {
          "word": "road.",
          "startFrame": 1328,
          "endFrame": 1336
        },
        {
          "word": "Two",
          "startFrame": 1346,
          "endFrame": 1350
        },
        {
          "word": "lanes.",
          "startFrame": 1351,
          "endFrame": 1356
        },
        {
          "word": "He",
          "startFrame": 1374,
          "endFrame": 1375
        },
        {
          "word": "pushes",
          "startFrame": 1376,
          "endFrame": 1386
        },
        {
          "word": "a",
          "startFrame": 1387,
          "endFrame": 1392
        },
        {
          "word": "car",
          "startFrame": 1393,
          "endFrame": 1398
        },
        {
          "word": "through.",
          "startFrame": 1399,
          "endFrame": 1407
        }
      ]
    },
    {
      "text": "It crawls. But it moves.",
      "karaoke": [
        {
          "word": "It",
          "startFrame": 1420,
          "endFrame": 1423
        },
        {
          "word": "crawls.",
          "startFrame": 1424,
          "endFrame": 1441
        },
        {
          "word": "But",
          "startFrame": 1448,
          "endFrame": 1452
        },
        {
          "word": "it",
          "startFrame": 1453,
          "endFrame": 1464
        },
        {
          "word": "moves.",
          "startFrame": 1465,
          "endFrame": 1475
        }
      ]
    },
    {
      "text": "Twelve lanes. He pushes twelve cars through.",
      "karaoke": [
        {
          "word": "Twelve",
          "startFrame": 1491,
          "endFrame": 1495
        },
        {
          "word": "lanes.",
          "startFrame": 1496,
          "endFrame": 1504
        },
        {
          "word": "He",
          "startFrame": 1519,
          "endFrame": 1520
        },
        {
          "word": "pushes",
          "startFrame": 1521,
          "endFrame": 1527
        },
        {
          "word": "twelve",
          "startFrame": 1528,
          "endFrame": 1539
        },
        {
          "word": "cars",
          "startFrame": 1540,
          "endFrame": 1550
        },
        {
          "word": "through.",
          "startFrame": 1551,
          "endFrame": 1558
        }
      ]
    },
    {
      "text": "They all arrive — at the same red light.",
      "karaoke": [
        {
          "word": "They",
          "startFrame": 1569,
          "endFrame": 1576
        },
        {
          "word": "all",
          "startFrame": 1577,
          "endFrame": 1585
        },
        {
          "word": "arrive",
          "startFrame": 1586,
          "endFrame": 1593
        },
        {
          "word": "—",
          "startFrame": 1594,
          "endFrame": 1601
        },
        {
          "word": "at",
          "startFrame": 1602,
          "endFrame": 1609
        },
        {
          "word": "the",
          "startFrame": 1610,
          "endFrame": 1618
        },
        {
          "word": "same",
          "startFrame": 1619,
          "endFrame": 1626
        },
        {
          "word": "red",
          "startFrame": 1627,
          "endFrame": 1634
        },
        {
          "word": "light.",
          "startFrame": 1635,
          "endFrame": 1642
        }
      ]
    },
    {
      "text": "The mayor snorts. 'Toys are not traffic.'",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1649,
          "endFrame": 1651
        },
        {
          "word": "mayor",
          "startFrame": 1652,
          "endFrame": 1657
        },
        {
          "word": "snorts.",
          "startFrame": 1658,
          "endFrame": 1670
        },
        {
          "word": "'Toys",
          "startFrame": 1671,
          "endFrame": 1692
        },
        {
          "word": "are",
          "startFrame": 1693,
          "endFrame": 1696
        },
        {
          "word": "not",
          "startFrame": 1697,
          "endFrame": 1705
        },
        {
          "word": "traffic.'",
          "startFrame": 1706,
          "endFrame": 1722
        }
      ]
    },
    {
      "text": "The engineer just smiles. The jam is the same.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1738,
          "endFrame": 1739
        },
        {
          "word": "engineer",
          "startFrame": 1740,
          "endFrame": 1745
        },
        {
          "word": "just",
          "startFrame": 1746,
          "endFrame": 1752
        },
        {
          "word": "smiles.",
          "startFrame": 1753,
          "endFrame": 1761
        },
        {
          "word": "The",
          "startFrame": 1774,
          "endFrame": 1776
        },
        {
          "word": "jam",
          "startFrame": 1777,
          "endFrame": 1784
        },
        {
          "word": "is",
          "startFrame": 1785,
          "endFrame": 1792
        },
        {
          "word": "the",
          "startFrame": 1793,
          "endFrame": 1797
        },
        {
          "word": "same.",
          "startFrame": 1798,
          "endFrame": 1807
        }
      ]
    },
    {
      "text": "Meanwhile, the cars keep coming.",
      "karaoke": [
        {
          "word": "Meanwhile,",
          "startFrame": 1822,
          "endFrame": 1831
        },
        {
          "word": "the",
          "startFrame": 1843,
          "endFrame": 1846
        },
        {
          "word": "cars",
          "startFrame": 1847,
          "endFrame": 1858
        },
        {
          "word": "keep",
          "startFrame": 1859,
          "endFrame": 1867
        },
        {
          "word": "coming.",
          "startFrame": 1868,
          "endFrame": 1878
        }
      ]
    },
    {
      "text": "The old road groans. But it moves.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1892,
          "endFrame": 1894
        },
        {
          "word": "old",
          "startFrame": 1895,
          "endFrame": 1899
        },
        {
          "word": "road",
          "startFrame": 1900,
          "endFrame": 1905
        },
        {
          "word": "groans.",
          "startFrame": 1906,
          "endFrame": 1917
        },
        {
          "word": "But",
          "startFrame": 1933,
          "endFrame": 1937
        },
        {
          "word": "it",
          "startFrame": 1938,
          "endFrame": 1948
        },
        {
          "word": "moves.",
          "startFrame": 1949,
          "endFrame": 1957
        }
      ]
    },
    {
      "text": "The twelve-lane highway takes the same city — and stops.",
      "karaoke": [
        {
          "word": "The",
          "startFrame": 1976,
          "endFrame": 1979
        },
        {
          "word": "twelve-lane",
          "startFrame": 1980,
          "endFrame": 1987
        },
        {
          "word": "highway",
          "startFrame": 1988,
          "endFrame": 1994
        },
        {
          "word": "takes",
          "startFrame": 1995,
          "endFrame": 2002
        },
        {
          "word": "the",
          "startFrame": 2003,
          "endFrame": 2010
        },
        {
          "word": "same",
          "startFrame": 2011,
          "endFrame": 2016
        },
        {
          "word": "city",
          "startFrame": 2017,
          "endFrame": 2024
        },
        {
          "word": "—",
          "startFrame": 2025,
          "endFrame": 2032
        },
        {
          "word": "and",
          "startFrame": 2033,
          "endFrame": 2047
        },
        {
          "word": "stops.",
          "startFrame": 2048,
          "endFrame": 2068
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
      "charMotion": "bob",
      "line": 0,
      "startFrame": 0,
      "endFrame": 82
    },
    {
      "bg": "bg-01.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 1,
      "startFrame": 83,
      "endFrame": 188
    },
    {
      "bg": "bg-02.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 2,
      "startFrame": 189,
      "endFrame": 296
    },
    {
      "bg": "bg-03.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 3,
      "startFrame": 297,
      "endFrame": 407
    },
    {
      "bg": "bg-04.jpg",
      "bgMotion": "pan-right",
      "char": null,
      "charMotion": "static",
      "line": 4,
      "startFrame": 408,
      "endFrame": 484
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "zoom-in",
      "char": "char-01.png",
      "charMotion": "static",
      "line": 5,
      "startFrame": 485,
      "endFrame": 590
    },
    {
      "bg": "bg-06.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 6,
      "startFrame": 591,
      "endFrame": 661
    },
    {
      "bg": "bg-07.jpg",
      "bgMotion": "pan-left",
      "char": "char-00.png",
      "charMotion": "bob",
      "line": 7,
      "startFrame": 662,
      "endFrame": 748
    },
    {
      "bg": "bg-08.jpg",
      "bgMotion": "zoom-out",
      "char": "char-00.png",
      "charMotion": "bob",
      "line": 8,
      "startFrame": 749,
      "endFrame": 825
    },
    {
      "bg": "bg-09.jpg",
      "bgMotion": "pan-right",
      "char": null,
      "charMotion": "static",
      "line": 9,
      "startFrame": 826,
      "endFrame": 900
    },
    {
      "bg": "bg-10.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 10,
      "startFrame": 901,
      "endFrame": 984
    },
    {
      "bg": "bg-11.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 11,
      "startFrame": 985,
      "endFrame": 1074
    },
    {
      "bg": "bg-12.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 12,
      "startFrame": 1075,
      "endFrame": 1149
    },
    {
      "bg": "bg-13.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 13,
      "startFrame": 1150,
      "endFrame": 1216
    },
    {
      "bg": "bg-14.jpg",
      "bgMotion": "zoom-in",
      "char": "char-02.png",
      "charMotion": "static",
      "line": 14,
      "startFrame": 1217,
      "endFrame": 1320
    },
    {
      "bg": "bg-15.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 15,
      "startFrame": 1321,
      "endFrame": 1417
    },
    {
      "bg": "bg-15.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 16,
      "startFrame": 1418,
      "endFrame": 1488
    },
    {
      "bg": "bg-16.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 17,
      "startFrame": 1489,
      "endFrame": 1568
    },
    {
      "bg": "bg-17.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 18,
      "startFrame": 1569,
      "endFrame": 1647
    },
    {
      "bg": "bg-05.jpg",
      "bgMotion": "pan-right",
      "char": "char-01.png",
      "charMotion": "static",
      "line": 19,
      "startFrame": 1648,
      "endFrame": 1733
    },
    {
      "bg": "bg-14.jpg",
      "bgMotion": "zoom-in",
      "char": "char-03.png",
      "charMotion": "bob",
      "line": 20,
      "startFrame": 1734,
      "endFrame": 1819
    },
    {
      "bg": "bg-18.jpg",
      "bgMotion": "zoom-out",
      "char": null,
      "charMotion": "static",
      "line": 21,
      "startFrame": 1820,
      "endFrame": 1889
    },
    {
      "bg": "bg-19.jpg",
      "bgMotion": "pan-left",
      "char": null,
      "charMotion": "static",
      "line": 22,
      "startFrame": 1890,
      "endFrame": 1974
    },
    {
      "bg": "bg-20.jpg",
      "bgMotion": "zoom-in",
      "char": null,
      "charMotion": "static",
      "line": 23,
      "startFrame": 1975,
      "endFrame": 2078
    }
  ],
  "target_duration_seconds": 66,
  "title": "Why Perfect Roads Don't Work",
  "voice": "avocado_v2:MAI_03",
  "totalFrames": 2079
};
