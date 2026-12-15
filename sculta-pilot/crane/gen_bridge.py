#!/usr/bin/env python3
"""Bridge expansion-joint set, US pilot. Deck along X at z=14,
gap at x=0. Stages: 1 piers+left deck, 2 right deck, 3 finger
joint teeth, 4 bearings, 5 car, 6 second car + lights."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import CONCRETE, CONCRETE2, DARK, ORANGE, STEEL, WHITE, YELLOW, Emitter, mat, write  # noqa: E402

GRASS = (0.25, 0.78, 0.28)
WATER = (0.05, 0.55, 1.0)
ASPHALT = (0.22, 0.22, 0.26)
SKIN = (0.85, 0.62, 0.45)
RED = (0.9, 0.2, 0.18)
BLUE = (0.1, 0.4, 0.95)


def sphere(e, name, r, x, y, z, material):
    e.raw(f"{name} = sphere({r}, at=({x:.2f}, {y:.2f}, {z:.2f})) | {material}")


e = Emitter()
# river + banks
e.box("river", 90, 46, 1, 0, 8, -0.6, mat("water_m", WATER, rough=0.25))
e.box("bankL", 26, 46, 7, -38, 8, 3.5, mat("grass_m", GRASS, rough=1.0))
e.box("bankR", 26, 46, 7, 38, 8, 3.5, mat("grass2_m", GRASS, rough=1.0))
e.box("roadL", 26, 11, 0.6, -38, 0, 7.3, mat("road_m", ASPHALT, rough=1.0))
e.box("roadR", 26, 11, 0.6, 38, 0, 7.3, mat("road2_m", ASPHALT, rough=1.0))
# sun + clouds + trees
sphere(e, "sun", 4.2, 30, 26, 34, mat("sun_m", YELLOW, rough=0.6))
for i, (x, z) in enumerate([(-28, 36), (8, 40)]):
    sphere(e, f"cloud{i}", 3.4, x, 24, z, mat(f"cloud{i}_m", WHITE, rough=1.0))
    sphere(e, f"cloud{i}b", 2.3, x + 3.4, 24, z - 0.7, mat(f"cloud{i}b_m", WHITE, rough=1.0))
for i, x in enumerate([-34, -42, 34, 43]):
    e.cyl(f"trunk{i}", 0.5, 4.5, x, 12, 9.2, mat(f"trunk{i}_m", (0.55, 0.38, 0.22), rough=1.0), segs=16)
    sphere(e, f"tree{i}", 2.8, x, 12, 13.4, mat(f"tree{i}_m", GRASS, rough=1.0))

# worker character on left deck
cx, cy, cz = -10, -3.4, 14.6
e.box("char_legL", 0.9, 0.9, 3.2, cx - 0.6, cy, cz + 1.6, mat("pants_m", (0.2, 0.25, 0.45), rough=1.0))
e.box("char_legR", 0.9, 0.9, 3.2, cx + 0.6, cy, cz + 1.6, mat("pants2_m", (0.2, 0.25, 0.45), rough=1.0))
e.box("char_torso", 2.8, 1.6, 3.4, cx, cy, cz + 4.9, mat("vest_m", ORANGE, rough=1.0))
e.raw(f"char_armL = box(0.8, 0.8, 3.4, at=({cx-1.85:.2f}, {cy:.2f}, {cz+4.7:.2f}), rot=(0, 14, 0)) | {mat('arm_m', SKIN, rough=1.0)}")
e.raw(f"char_armR = box(0.8, 0.8, 3.4, at=({cx+1.85:.2f}, {cy:.2f}, {cz+5.6:.2f}), rot=(0, -38, 0)) | {mat('arm2_m', SKIN, rough=1.0)}")
sphere(e, "char_head", 1.5, cx, cy, cz + 8.1, mat("skin_m", SKIN, rough=1.0))
sphere(e, "char_hat", 1.66, cx, cy, cz + 8.75, mat("hat_m", YELLOW, rough=0.7))
e.cyl("char_hatbrim", 1.95, 0.3, cx, cy, cz + 8.35, mat("hatbrim_m", YELLOW, rough=0.7), segs=28)

# stage1: piers + left deck
for i, px in enumerate([-17, 17]):
    e.box(f"stage1_pier{i}", 4.5, 9, 12.5, px, 0, 6.25, mat(f"pier{i}_m", CONCRETE, rough=1.0))
    e.box(f"stage1_cap{i}", 6.5, 11, 1.6, px, 0, 13.3, mat(f"cap{i}_m", CONCRETE2, rough=1.0))
e.box("stage1_deckL", 24, 11, 1.8, -13.5, 0, 15.0, mat("deck_m", ASPHALT, rough=1.0))
e.box("stage1_girderL", 24, 8, 2.2, -13.5, 0, 13.0, mat("girder_m", STEEL, rough=0.5, metal=0.5))
e.box("stage1_lineL", 23, 0.5, 0.15, -13.5, 0, 15.98, mat("line_m", YELLOW, rough=1.0))
for i in range(5):
    e.box(f"stage1_railL{i}", 0.4, 0.4, 2.2, -24 + i * 5.5, -5.2, 17.0, mat(f"railL{i}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage1_railbarL", 24, 0.35, 0.5, -13.5, -5.2, 18.0, mat("railbar_m", STEEL, rough=0.5, metal=0.6))

# stage2: right deck (gap 3 wide at center)
e.box("stage2_deckR", 24, 11, 1.8, 13.5, 0, 15.0, mat("deck2_m", ASPHALT, rough=1.0))
e.box("stage2_girderR", 24, 8, 2.2, 13.5, 0, 13.0, mat("girder2_m", STEEL, rough=0.5, metal=0.5))
e.box("stage2_lineR", 23, 0.5, 0.15, 13.5, 0, 15.98, mat("line2_m", YELLOW, rough=1.0))
for i in range(5):
    e.box(f"stage2_railR{i}", 0.4, 0.4, 2.2, 3 + i * 5.5, -5.2, 17.0, mat(f"railR{i}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage2_railbarR", 24, 0.35, 0.5, 13.5, -5.2, 18.0, mat("railbar2_m", STEEL, rough=0.5, metal=0.6))
# gap edge highlights
e.box("stage2_edgeL", 0.5, 11, 2.0, -1.7, 0, 15.0, mat("edge_m", RED, rough=0.8))
e.box("stage2_edgeR", 0.5, 11, 2.0, 1.7, 0, 15.0, mat("edge2_m", RED, rough=0.8))

# stage3: finger joint teeth interlocking across gap
for i in range(6):
    y = -4.6 + i * 1.85
    e.box(f"stage3_toothL{i}", 3.4, 0.95, 0.55, -0.4, y, 15.85, mat(f"toothL{i}_m", STEEL, rough=0.35, metal=0.8))
    e.box(f"stage3_toothR{i}", 3.4, 0.95, 0.55, 0.4, y + 0.92, 15.85, mat(f"toothR{i}_m", (0.45, 0.5, 0.58), rough=0.35, metal=0.8))

# stage4: bearings under deck ends on piers
for i, px in enumerate([-17, 17]):
    for j, py in enumerate([-3, 3]):
        e.box(f"stage4_bearing{i}{j}", 3.2, 3.2, 1.5, px, py, 11.4, mat(f"bearing{i}{j}_m", RED, rough=0.6))
        e.cyl(f"stage4_roller{i}{j}", 0.75, 3.4, px, py, 10.4, mat(f"roller{i}{j}_m", DARK, rough=0.5, metal=0.6), axis="y", segs=24)

# stage5: red car on deck near gap
def car(e, prefix, x, y, color):
    e.box(f"{prefix}_body", 7.5, 3.6, 1.9, x, y, 17.0, mat(f"{prefix}_m", color, rough=0.4, metal=0.3))
    e.box(f"{prefix}_cabin", 4.0, 3.2, 1.7, x - 0.3, y, 18.7, mat(f"{prefix}cab_m", (0.15, 0.3, 0.45), rough=0.25))
    for i, (dx, dy) in enumerate([(-2.5, -1.85), (2.5, -1.85), (-2.5, 1.85), (2.5, 1.85)]):
        e.cyl(f"{prefix}_wheel{i}", 0.95, 0.6, x + dx, y + dy, 16.15, mat(f"{prefix}w{i}_m", DARK, rough=0.9), axis="y", segs=28)


car(e, "stage5_car", -8, 2.6, RED)
car(e, "stage6_car", 14, -2.6, BLUE)
# stage6: lamp posts
for i, lx in enumerate([-22, 22]):
    e.cyl(f"stage6_lamp{i}", 0.3, 8, lx, -5, 19.9, mat(f"lamp{i}_m", STEEL, rough=0.5, metal=0.6), segs=16)
    sphere(e, f"stage6_bulb{i}", 0.8, lx, -5, 24.1, mat(f"bulb{i}_m", YELLOW, rough=0.4))

write("set-bridge", e.lines)
print("done")
