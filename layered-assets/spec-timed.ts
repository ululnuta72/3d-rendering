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
  "character": "Budi, a 40-year-old Indonesian ojek driver wearing a green helmet and green jacket, riding an old black motorbike, tired kind eyes, night-shift worker in Jakarta",
  "language": "id",
  "lines": [
    {
      "text": "Tengah malam, di gang gelap Jakarta, seorang tukang ojek menjemput penumpang terakhirnya.",
      "karaoke": [
        {
          "word": "Tengah",
          "startFrame": 0,
          "endFrame": 12
        },
        {
          "word": "malam,",
          "startFrame": 13,
          "endFrame": 25
        },
        {
          "word": "di",
          "startFrame": 26,
          "endFrame": 38
        },
        {
          "word": "gang",
          "startFrame": 39,
          "endFrame": 51
        },
        {
          "word": "gelap",
          "startFrame": 52,
          "endFrame": 64
        },
        {
          "word": "Jakarta,",
          "startFrame": 65,
          "endFrame": 77
        },
        {
          "word": "seorang",
          "startFrame": 78,
          "endFrame": 91
        },
        {
          "word": "tukang",
          "startFrame": 92,
          "endFrame": 104
        },
        {
          "word": "ojek",
          "startFrame": 105,
          "endFrame": 117
        },
        {
          "word": "menjemput",
          "startFrame": 118,
          "endFrame": 130
        },
        {
          "word": "penumpang",
          "startFrame": 131,
          "endFrame": 143
        },
        {
          "word": "terakhirnya.",
          "startFrame": 144,
          "endFrame": 156
        }
      ]
    },
    {
      "text": "Penumpangnya seorang perempuan berbaju putih, berdiri diam di bawah lampu jalan yang redup.",
      "karaoke": [
        {
          "word": "Penumpangnya",
          "startFrame": 170,
          "endFrame": 189
        },
        {
          "word": "seorang",
          "startFrame": 190,
          "endFrame": 200
        },
        {
          "word": "perempuan",
          "startFrame": 201,
          "endFrame": 215
        },
        {
          "word": "berbaju",
          "startFrame": 216,
          "endFrame": 231
        },
        {
          "word": "putih,",
          "startFrame": 232,
          "endFrame": 244
        },
        {
          "word": "berdiri",
          "startFrame": 256,
          "endFrame": 265
        },
        {
          "word": "diam",
          "startFrame": 266,
          "endFrame": 279
        },
        {
          "word": "di",
          "startFrame": 280,
          "endFrame": 281
        },
        {
          "word": "bawah",
          "startFrame": 282,
          "endFrame": 289
        },
        {
          "word": "lampu",
          "startFrame": 290,
          "endFrame": 300
        },
        {
          "word": "jalan",
          "startFrame": 301,
          "endFrame": 308
        },
        {
          "word": "yang",
          "startFrame": 309,
          "endFrame": 316
        },
        {
          "word": "redup.",
          "startFrame": 317,
          "endFrame": 330
        }
      ]
    },
    {
      "text": "Tanpa banyak bicara, perempuan itu naik ke jok belakang, dan motor pun melaju menembus malam.",
      "karaoke": [
        {
          "word": "Tanpa",
          "startFrame": 343,
          "endFrame": 352
        },
        {
          "word": "banyak",
          "startFrame": 353,
          "endFrame": 363
        },
        {
          "word": "bicara,",
          "startFrame": 364,
          "endFrame": 374
        },
        {
          "word": "perempuan",
          "startFrame": 375,
          "endFrame": 385
        },
        {
          "word": "itu",
          "startFrame": 386,
          "endFrame": 395
        },
        {
          "word": "naik",
          "startFrame": 396,
          "endFrame": 406
        },
        {
          "word": "ke",
          "startFrame": 407,
          "endFrame": 417
        },
        {
          "word": "jok",
          "startFrame": 418,
          "endFrame": 427
        },
        {
          "word": "belakang,",
          "startFrame": 428,
          "endFrame": 438
        },
        {
          "word": "dan",
          "startFrame": 439,
          "endFrame": 449
        },
        {
          "word": "motor",
          "startFrame": 450,
          "endFrame": 459
        },
        {
          "word": "pun",
          "startFrame": 460,
          "endFrame": 470
        },
        {
          "word": "melaju",
          "startFrame": 471,
          "endFrame": 481
        },
        {
          "word": "menembus",
          "startFrame": 482,
          "endFrame": 492
        },
        {
          "word": "malam.",
          "startFrame": 493,
          "endFrame": 502
        }
      ]
    },
    {
      "text": "Sepanjang jalan, Budi merasa jok belakangnya makin berat, seperti ada yang menekan bahunya.",
      "karaoke": [
        {
          "word": "Sepanjang",
          "startFrame": 514,
          "endFrame": 529
        },
        {
          "word": "jalan,",
          "startFrame": 530,
          "endFrame": 538
        },
        {
          "word": "Budi",
          "startFrame": 545,
          "endFrame": 550
        },
        {
          "word": "merasa",
          "startFrame": 551,
          "endFrame": 559
        },
        {
          "word": "jok",
          "startFrame": 560,
          "endFrame": 568
        },
        {
          "word": "belakangnya",
          "startFrame": 569,
          "endFrame": 582
        },
        {
          "word": "makin",
          "startFrame": 583,
          "endFrame": 595
        },
        {
          "word": "berat,",
          "startFrame": 596,
          "endFrame": 607
        },
        {
          "word": "seperti",
          "startFrame": 613,
          "endFrame": 616
        },
        {
          "word": "ada",
          "startFrame": 617,
          "endFrame": 627
        },
        {
          "word": "yang",
          "startFrame": 628,
          "endFrame": 634
        },
        {
          "word": "menekan",
          "startFrame": 635,
          "endFrame": 645
        },
        {
          "word": "bahunya.",
          "startFrame": 646,
          "endFrame": 659
        }
      ]
    },
    {
      "text": "Ia menoleh ke kaca spion, tapi yang terlihat hanya jalanan kosong di belakangnya.",
      "karaoke": [
        {
          "word": "Ia",
          "startFrame": 679,
          "endFrame": 685
        },
        {
          "word": "menoleh",
          "startFrame": 686,
          "endFrame": 699
        },
        {
          "word": "ke",
          "startFrame": 700,
          "endFrame": 702
        },
        {
          "word": "kaca",
          "startFrame": 703,
          "endFrame": 711
        },
        {
          "word": "spion,",
          "startFrame": 712,
          "endFrame": 720
        },
        {
          "word": "tapi",
          "startFrame": 731,
          "endFrame": 736
        },
        {
          "word": "yang",
          "startFrame": 737,
          "endFrame": 739
        },
        {
          "word": "terlihat",
          "startFrame": 740,
          "endFrame": 751
        },
        {
          "word": "hanya",
          "startFrame": 752,
          "endFrame": 759
        },
        {
          "word": "jalanan",
          "startFrame": 760,
          "endFrame": 773
        },
        {
          "word": "kosong",
          "startFrame": 774,
          "endFrame": 783
        },
        {
          "word": "di",
          "startFrame": 784,
          "endFrame": 788
        },
        {
          "word": "belakangnya.",
          "startFrame": 789,
          "endFrame": 805
        }
      ]
    },
    {
      "text": "Jantungnya berdegup kencang, tapi ia terus melaju, tak berani berhenti di tengah kegelapan.",
      "karaoke": [
        {
          "word": "Jantungnya",
          "startFrame": 824,
          "endFrame": 842
        },
        {
          "word": "berdegup",
          "startFrame": 843,
          "endFrame": 854
        },
        {
          "word": "kencang,",
          "startFrame": 855,
          "endFrame": 870
        },
        {
          "word": "tapi",
          "startFrame": 878,
          "endFrame": 883
        },
        {
          "word": "ia",
          "startFrame": 884,
          "endFrame": 888
        },
        {
          "word": "terus",
          "startFrame": 889,
          "endFrame": 895
        },
        {
          "word": "melaju,",
          "startFrame": 896,
          "endFrame": 909
        },
        {
          "word": "tak",
          "startFrame": 920,
          "endFrame": 922
        },
        {
          "word": "berani",
          "startFrame": 923,
          "endFrame": 930
        },
        {
          "word": "berhenti",
          "startFrame": 931,
          "endFrame": 944
        },
        {
          "word": "di",
          "startFrame": 945,
          "endFrame": 948
        },
        {
          "word": "tengah",
          "startFrame": 949,
          "endFrame": 957
        },
        {
          "word": "kegelapan.",
          "startFrame": 958,
          "endFrame": 972
        }
      ]
    },
    {
      "text": "Akhirnya ia sampai di alamat tujuan, sebuah rumah tua yang lampunya sudah padam.",
      "karaoke": [
        {
          "word": "Akhirnya",
          "startFrame": 995,
          "endFrame": 1008
        },
        {
          "word": "ia",
          "startFrame": 1009,
          "endFrame": 1014
        },
        {
          "word": "sampai",
          "startFrame": 1015,
          "endFrame": 1023
        },
        {
          "word": "di",
          "startFrame": 1024,
          "endFrame": 1030
        },
        {
          "word": "alamat",
          "startFrame": 1031,
          "endFrame": 1038
        },
        {
          "word": "tujuan,",
          "startFrame": 1039,
          "endFrame": 1053
        },
        {
          "word": "sebuah",
          "startFrame": 1064,
          "endFrame": 1070
        },
        {
          "word": "rumah",
          "startFrame": 1071,
          "endFrame": 1075
        },
        {
          "word": "tua",
          "startFrame": 1076,
          "endFrame": 1084
        },
        {
          "word": "yang",
          "startFrame": 1085,
          "endFrame": 1091
        },
        {
          "word": "lampunya",
          "startFrame": 1092,
          "endFrame": 1105
        },
        {
          "word": "sudah",
          "startFrame": 1106,
          "endFrame": 1112
        },
        {
          "word": "padam.",
          "startFrame": 1113,
          "endFrame": 1126
        }
      ]
    },
    {
      "text": "Budi menoleh ke belakang untuk menagih ongkos, dan jok belakangnya kosong melompong.",
      "karaoke": [
        {
          "word": "Budi",
          "startFrame": 1145,
          "endFrame": 1154
        },
        {
          "word": "menoleh",
          "startFrame": 1155,
          "endFrame": 1166
        },
        {
          "word": "ke",
          "startFrame": 1167,
          "endFrame": 1169
        },
        {
          "word": "belakang",
          "startFrame": 1170,
          "endFrame": 1183
        },
        {
          "word": "untuk",
          "startFrame": 1184,
          "endFrame": 1191
        },
        {
          "word": "menagih",
          "startFrame": 1192,
          "endFrame": 1201
        },
        {
          "word": "ongkos,",
          "startFrame": 1202,
          "endFrame": 1219
        },
        {
          "word": "dan",
          "startFrame": 1232,
          "endFrame": 1237
        },
        {
          "word": "jok",
          "startFrame": 1238,
          "endFrame": 1245
        },
        {
          "word": "belakangnya",
          "startFrame": 1246,
          "endFrame": 1262
        },
        {
          "word": "kosong",
          "startFrame": 1263,
          "endFrame": 1279
        },
        {
          "word": "melompong.",
          "startFrame": 1280,
          "endFrame": 1296
        }
      ]
    },
    {
      "text": "Tak ada siapa-siapa. Hanya udara dingin dan bau melati yang tertinggal di jok motornya.",
      "karaoke": [
        {
          "word": "Tak",
          "startFrame": 1316,
          "endFrame": 1325
        },
        {
          "word": "ada",
          "startFrame": 1326,
          "endFrame": 1336
        },
        {
          "word": "siapa-siapa.",
          "startFrame": 1337,
          "endFrame": 1350
        },
        {
          "word": "Hanya",
          "startFrame": 1358,
          "endFrame": 1361
        },
        {
          "word": "udara",
          "startFrame": 1362,
          "endFrame": 1370
        },
        {
          "word": "dingin",
          "startFrame": 1371,
          "endFrame": 1381
        },
        {
          "word": "dan",
          "startFrame": 1382,
          "endFrame": 1387
        },
        {
          "word": "bau",
          "startFrame": 1388,
          "endFrame": 1394
        },
        {
          "word": "melati",
          "startFrame": 1395,
          "endFrame": 1406
        },
        {
          "word": "yang",
          "startFrame": 1407,
          "endFrame": 1418
        },
        {
          "word": "tertinggal",
          "startFrame": 1419,
          "endFrame": 1434
        },
        {
          "word": "di",
          "startFrame": 1435,
          "endFrame": 1440
        },
        {
          "word": "jok",
          "startFrame": 1441,
          "endFrame": 1446
        },
        {
          "word": "motornya.",
          "startFrame": 1447,
          "endFrame": 1461
        }
      ]
    },
    {
      "text": "Sejak malam itu, Budi tak pernah lagi mengambil penumpang setelah tengah malam.",
      "karaoke": [
        {
          "word": "Sejak",
          "startFrame": 1475,
          "endFrame": 1484
        },
        {
          "word": "malam",
          "startFrame": 1485,
          "endFrame": 1494
        },
        {
          "word": "itu,",
          "startFrame": 1495,
          "endFrame": 1505
        },
        {
          "word": "Budi",
          "startFrame": 1506,
          "endFrame": 1515
        },
        {
          "word": "tak",
          "startFrame": 1516,
          "endFrame": 1525
        },
        {
          "word": "pernah",
          "startFrame": 1526,
          "endFrame": 1535
        },
        {
          "word": "lagi",
          "startFrame": 1536,
          "endFrame": 1545
        },
        {
          "word": "mengambil",
          "startFrame": 1546,
          "endFrame": 1556
        },
        {
          "word": "penumpang",
          "startFrame": 1557,
          "endFrame": 1566
        },
        {
          "word": "setelah",
          "startFrame": 1567,
          "endFrame": 1576
        },
        {
          "word": "tengah",
          "startFrame": 1577,
          "endFrame": 1586
        },
        {
          "word": "malam.",
          "startFrame": 1587,
          "endFrame": 1596
        }
      ]
    },
    {
      "text": "Follow untuk kisah misteri lainnya, penumpang berikutnya mungkin duduk di belakangmu.",
      "karaoke": [
        {
          "word": "Follow",
          "startFrame": 1606,
          "endFrame": 1617
        },
        {
          "word": "untuk",
          "startFrame": 1618,
          "endFrame": 1630
        },
        {
          "word": "kisah",
          "startFrame": 1631,
          "endFrame": 1642
        },
        {
          "word": "misteri",
          "startFrame": 1643,
          "endFrame": 1654
        },
        {
          "word": "lainnya,",
          "startFrame": 1655,
          "endFrame": 1666
        },
        {
          "word": "penumpang",
          "startFrame": 1667,
          "endFrame": 1678
        },
        {
          "word": "berikutnya",
          "startFrame": 1679,
          "endFrame": 1690
        },
        {
          "word": "mungkin",
          "startFrame": 1691,
          "endFrame": 1702
        },
        {
          "word": "duduk",
          "startFrame": 1703,
          "endFrame": 1714
        },
        {
          "word": "di",
          "startFrame": 1715,
          "endFrame": 1726
        },
        {
          "word": "belakangmu.",
          "startFrame": 1727,
          "endFrame": 1739
        }
      ]
    }
  ],
  "niche": "MISTERI",
  "shots": [
    {
      "line": 0,
      "bg": "bg-00.jpg",
      "char": "char-00.png",
      "charMotion": "ride-across",
      "bgMotion": "pan-left",
      "startFrame": 0,
      "endFrame": 165
    },
    {
      "line": 1,
      "bg": "bg-01.jpg",
      "char": "char-01.png",
      "charMotion": "enter-right",
      "bgMotion": "zoom-in",
      "startFrame": 166,
      "endFrame": 342
    },
    {
      "line": 2,
      "bg": "bg-02.jpg",
      "char": "char-02.png",
      "charMotion": "ride-across",
      "bgMotion": "pan-left",
      "startFrame": 343,
      "endFrame": 511
    },
    {
      "line": 3,
      "bg": "bg-03.jpg",
      "char": "char-03.png",
      "charMotion": "bob",
      "bgMotion": "zoom-in",
      "startFrame": 512,
      "endFrame": 675
    },
    {
      "line": 4,
      "bg": "bg-04.jpg",
      "char": null,
      "charMotion": "static",
      "bgMotion": "pan-left",
      "startFrame": 676,
      "endFrame": 821
    },
    {
      "line": 5,
      "bg": "bg-05.jpg",
      "char": "char-00.png",
      "charMotion": "ride-across",
      "bgMotion": "pan-left",
      "startFrame": 822,
      "endFrame": 992
    },
    {
      "line": 6,
      "bg": "bg-06.jpg",
      "char": "char-06.png",
      "charMotion": "enter-left",
      "bgMotion": "static",
      "startFrame": 993,
      "endFrame": 1140
    },
    {
      "line": 7,
      "bg": "bg-06.jpg",
      "char": "char-07.png",
      "charMotion": "bob",
      "bgMotion": "static",
      "startFrame": 1141,
      "endFrame": 1312
    },
    {
      "line": 8,
      "bg": "bg-08.jpg",
      "char": null,
      "charMotion": "static",
      "bgMotion": "zoom-in",
      "startFrame": 1313,
      "endFrame": 1474
    },
    {
      "line": 9,
      "bg": "bg-09.jpg",
      "char": "char-00.png",
      "charMotion": "ride-across",
      "bgMotion": "pan-right",
      "startFrame": 1475,
      "endFrame": 1605
    },
    {
      "line": 10,
      "bg": "bg-09.jpg",
      "char": "char-00.png",
      "charMotion": "static",
      "bgMotion": "zoom-out",
      "startFrame": 1606,
      "endFrame": 1739
    }
  ],
  "target_duration_seconds": 60,
  "title": "Penumpang Terakhir di Gang Gelap",
  "voice": "id-ID-ArdiNeural",
  "totalFrames": 1740
};
