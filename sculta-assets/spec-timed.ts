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
  "title": "How a Pile of Rocks Becomes a Battery",
  "niche": "ENGINEERING",
  "language": "en",
  "voice": "avocado_v2:MAI_03",
  "target_duration_seconds": 30,
  "character": "none",
  "lines": [
    {
      "text": "Bury a pile of rocks under your house, and you have a battery.",
      "karaoke": [
        {
          "word": "Bury",
          "startFrame": 0,
          "endFrame": 13
        },
        {
          "word": "a",
          "startFrame": 14,
          "endFrame": 19
        },
        {
          "word": "pile",
          "startFrame": 20,
          "endFrame": 27
        },
        {
          "word": "of",
          "startFrame": 28,
          "endFrame": 34
        },
        {
          "word": "rocks",
          "startFrame": 35,
          "endFrame": 40
        },
        {
          "word": "under",
          "startFrame": 41,
          "endFrame": 50
        },
        {
          "word": "your",
          "startFrame": 51,
          "endFrame": 55
        },
        {
          "word": "house,",
          "startFrame": 56,
          "endFrame": 62
        },
        {
          "word": "and",
          "startFrame": 63,
          "endFrame": 75
        },
        {
          "word": "you",
          "startFrame": 76,
          "endFrame": 91
        },
        {
          "word": "have",
          "startFrame": 92,
          "endFrame": 95
        },
        {
          "word": "a",
          "startFrame": 96,
          "endFrame": 98
        },
        {
          "word": "battery.",
          "startFrame": 99,
          "endFrame": 111
        }
      ]
    },
    {
      "text": "Wrap that rock bed in thick insulation, like a giant cooler.",
      "karaoke": [
        {
          "word": "Wrap",
          "startFrame": 128,
          "endFrame": 133
        },
        {
          "word": "that",
          "startFrame": 134,
          "endFrame": 140
        },
        {
          "word": "rock",
          "startFrame": 141,
          "endFrame": 149
        },
        {
          "word": "bed",
          "startFrame": 150,
          "endFrame": 157
        },
        {
          "word": "in",
          "startFrame": 158,
          "endFrame": 166
        },
        {
          "word": "thick",
          "startFrame": 167,
          "endFrame": 180
        },
        {
          "word": "insulation,",
          "startFrame": 181,
          "endFrame": 200
        },
        {
          "word": "like",
          "startFrame": 209,
          "endFrame": 214
        },
        {
          "word": "a",
          "startFrame": 215,
          "endFrame": 224
        },
        {
          "word": "giant",
          "startFrame": 225,
          "endFrame": 238
        },
        {
          "word": "cooler.",
          "startFrame": 239,
          "endFrame": 252
        }
      ]
    },
    {
      "text": "On sunny days, a solar collector sends hot air through the rocks, charging them with heat.",
      "karaoke": [
        {
          "word": "On",
          "startFrame": 272,
          "endFrame": 278
        },
        {
          "word": "sunny",
          "startFrame": 279,
          "endFrame": 289
        },
        {
          "word": "days,",
          "startFrame": 290,
          "endFrame": 298
        },
        {
          "word": "a",
          "startFrame": 307,
          "endFrame": 309
        },
        {
          "word": "solar",
          "startFrame": 310,
          "endFrame": 319
        },
        {
          "word": "collector",
          "startFrame": 320,
          "endFrame": 331
        },
        {
          "word": "sends",
          "startFrame": 332,
          "endFrame": 340
        },
        {
          "word": "hot",
          "startFrame": 341,
          "endFrame": 353
        },
        {
          "word": "air",
          "startFrame": 354,
          "endFrame": 361
        },
        {
          "word": "through",
          "startFrame": 362,
          "endFrame": 369
        },
        {
          "word": "the",
          "startFrame": 370,
          "endFrame": 372
        },
        {
          "word": "rocks,",
          "startFrame": 373,
          "endFrame": 381
        },
        {
          "word": "charging",
          "startFrame": 394,
          "endFrame": 400
        },
        {
          "word": "them",
          "startFrame": 401,
          "endFrame": 406
        },
        {
          "word": "with",
          "startFrame": 407,
          "endFrame": 412
        },
        {
          "word": "heat.",
          "startFrame": 413,
          "endFrame": 418
        }
      ]
    },
    {
      "text": "At night, a fan sends that stored heat back into the house.",
      "karaoke": [
        {
          "word": "At",
          "startFrame": 438,
          "endFrame": 440
        },
        {
          "word": "night,",
          "startFrame": 441,
          "endFrame": 448
        },
        {
          "word": "a",
          "startFrame": 457,
          "endFrame": 459
        },
        {
          "word": "fan",
          "startFrame": 460,
          "endFrame": 466
        },
        {
          "word": "sends",
          "startFrame": 467,
          "endFrame": 478
        },
        {
          "word": "that",
          "startFrame": 479,
          "endFrame": 486
        },
        {
          "word": "stored",
          "startFrame": 487,
          "endFrame": 499
        },
        {
          "word": "heat",
          "startFrame": 500,
          "endFrame": 510
        },
        {
          "word": "back",
          "startFrame": 511,
          "endFrame": 523
        },
        {
          "word": "into",
          "startFrame": 524,
          "endFrame": 533
        },
        {
          "word": "the",
          "startFrame": 534,
          "endFrame": 537
        },
        {
          "word": "house.",
          "startFrame": 538,
          "endFrame": 545
        }
      ]
    },
    {
      "text": "Even in snow, the house is sipping stored sunshine instead of burning fuel.",
      "karaoke": [
        {
          "word": "Even",
          "startFrame": 562,
          "endFrame": 569
        },
        {
          "word": "in",
          "startFrame": 570,
          "endFrame": 573
        },
        {
          "word": "snow,",
          "startFrame": 574,
          "endFrame": 584
        },
        {
          "word": "the",
          "startFrame": 596,
          "endFrame": 598
        },
        {
          "word": "house",
          "startFrame": 599,
          "endFrame": 603
        },
        {
          "word": "is",
          "startFrame": 604,
          "endFrame": 609
        },
        {
          "word": "sipping",
          "startFrame": 610,
          "endFrame": 621
        },
        {
          "word": "stored",
          "startFrame": 622,
          "endFrame": 637
        },
        {
          "word": "sunshine",
          "startFrame": 638,
          "endFrame": 649
        },
        {
          "word": "instead",
          "startFrame": 650,
          "endFrame": 664
        },
        {
          "word": "of",
          "startFrame": 665,
          "endFrame": 670
        },
        {
          "word": "burning",
          "startFrame": 671,
          "endFrame": 679
        },
        {
          "word": "fuel.",
          "startFrame": 680,
          "endFrame": 691
        }
      ]
    },
    {
      "text": "Rocks, heat, battery. Send this to someone whose heating bill hurts.",
      "karaoke": [
        {
          "word": "Rocks,",
          "startFrame": 710,
          "endFrame": 726
        },
        {
          "word": "heat,",
          "startFrame": 732,
          "endFrame": 734
        },
        {
          "word": "battery.",
          "startFrame": 746,
          "endFrame": 754
        },
        {
          "word": "Send",
          "startFrame": 769,
          "endFrame": 775
        },
        {
          "word": "this",
          "startFrame": 776,
          "endFrame": 780
        },
        {
          "word": "to",
          "startFrame": 781,
          "endFrame": 783
        },
        {
          "word": "someone",
          "startFrame": 784,
          "endFrame": 790
        },
        {
          "word": "whose",
          "startFrame": 791,
          "endFrame": 801
        },
        {
          "word": "heating",
          "startFrame": 802,
          "endFrame": 809
        },
        {
          "word": "bill",
          "startFrame": 810,
          "endFrame": 817
        },
        {
          "word": "hurts.",
          "startFrame": 818,
          "endFrame": 829
        }
      ]
    }
  ],
  "shots": [
    {
      "line": 0,
      "set": "set-rocks",
      "camera": {
        "from": [
          23.2,
          23.0,
          69.0
        ],
        "to": [
          20.3,
          21.8,
          60.0
        ],
        "lookFrom": [
          -2,
          7,
          0
        ],
        "lookTo": [
          -2,
          7,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage1",
      "sub": "phrase",
      "startFrame": 0,
      "endFrame": 125
    },
    {
      "line": 1,
      "set": "set-rocks",
      "camera": {
        "from": [
          20.3,
          14.2,
          48.0
        ],
        "to": [
          17.4,
          13.0,
          42.0
        ],
        "lookFrom": [
          -3,
          2,
          2
        ],
        "lookTo": [
          -3,
          2,
          2
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage2",
      "sub": "phrase",
      "startFrame": 126,
      "endFrame": 269
    },
    {
      "line": 2,
      "set": "set-rocks",
      "camera": {
        "from": [
          31.9,
          21.8,
          57.0
        ],
        "to": [
          29.0,
          20.5,
          49.5
        ],
        "lookFrom": [
          8,
          8,
          0
        ],
        "lookTo": [
          8,
          8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage3",
      "sub": "phrase",
      "startFrame": 270,
      "endFrame": 435
    },
    {
      "line": 3,
      "set": "set-rocks",
      "camera": {
        "from": [
          15.9,
          20.5,
          42.0
        ],
        "to": [
          14.5,
          19.2,
          36.0
        ],
        "lookFrom": [
          -3,
          10,
          0
        ],
        "lookTo": [
          -3,
          10,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage5",
      "sub": "phrase",
      "startFrame": 436,
      "endFrame": 561
    },
    {
      "line": 4,
      "set": "set-rocks",
      "camera": {
        "from": [
          27.6,
          24.2,
          66.0
        ],
        "to": [
          24.6,
          23.0,
          57.0
        ],
        "lookFrom": [
          -2,
          9,
          0
        ],
        "lookTo": [
          -2,
          9,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6",
      "sub": "phrase",
      "startFrame": 562,
      "endFrame": 708
    },
    {
      "line": 5,
      "set": "set-rocks",
      "camera": {
        "from": [
          24.6,
          23.0,
          63.0
        ],
        "to": [
          21.8,
          21.8,
          55.5
        ],
        "lookFrom": [
          -2,
          8,
          0
        ],
        "lookTo": [
          -2,
          8,
          0
        ]
      },
      "char": null,
      "charPos": null,
      "anim": "stage6s",
      "sub": "phrase",
      "startFrame": 709,
      "endFrame": 842
    }
  ],
  "totalFrames": 843
};
