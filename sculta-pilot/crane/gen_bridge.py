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
e.box("roadL", 26, 11, 0.9, -38, 0, 7.45, mat("road_m", ASPHALT, rough=1.0))
e.box("roadR", 26, 11, 0.9, 38, 0, 7.45, mat("road2_m", ASPHALT, rough=1.0))
# sun + clouds + trees
sphere(e, "sun", 4.2, 30, 26, 34, mat("sun_m", YELLOW, rough=0.6))
for i, (x, z) in enumerate([(-28, 36), (8, 40)]):
    sphere(e, f"cloud{i}", 3.4, x, 24, z, mat(f"cloud{i}_m", WHITE, rough=1.0))
    sphere(e, f"cloud{i}b", 2.3, x + 3.4, 24, z - 0.7, mat(f"cloud{i}b_m", WHITE, rough=1.0))
for i, x in enumerate([-34, -42, 34, 43]):
    e.cyl(f"trunk{i}", 0.5, 4.5, x, 12, 9.2, mat(f"trunk{i}_m", (0.55, 0.38, 0.22), rough=1.0), segs=16)
    sphere(e, f"tree{i}", 2.8, x, 12, 13.4, mat(f"tree{i}_m", GRASS, rough=1.0))

# worker character on left deck
cx, cy, cz = -5.4, 3.4, 14.6
S = 0.72
e.box("char_legL", 0.9*S, 0.9*S, 3.2*S, cx - 0.6*S, cy, cz + 1.6*S, mat("pants_m", (0.2, 0.25, 0.45), rough=1.0))
e.box("char_legR", 0.9*S, 0.9*S, 3.2*S, cx + 0.6*S, cy, cz + 1.6*S, mat("pants2_m", (0.2, 0.25, 0.45), rough=1.0))
e.box("char_torso", 2.8*S, 1.6*S, 3.4*S, cx, cy, cz + 4.9*S, mat("vest_m", ORANGE, rough=1.0))
e.raw(f"char_armL = box({0.85*S:.2f}, {0.85*S:.2f}, {2.0*S:.2f}, at=({cx-1.42*S:.2f}, {cy:.2f}, {cz+5.4*S:.2f}), rot=(0, 0, 0)) | {mat('arm_m', ORANGE, rough=1.0)}")
e.raw(f"char_armR = box({0.85*S:.2f}, {0.85*S:.2f}, {2.0*S:.2f}, at=({cx+1.42*S:.2f}, {cy:.2f}, {cz+5.4*S:.2f}), rot=(0, 0, 0)) | {mat('arm2_m', ORANGE, rough=1.0)}")
sphere(e, "char_handL", 0.52*S, cx - 1.42*S, cy, cz + 4.25*S, mat("hand_m", SKIN, rough=1.0))
sphere(e, "char_handR", 0.52*S, cx + 1.42*S, cy, cz + 4.25*S, mat("hand2_m", SKIN, rough=1.0))
sphere(e, "char_head", 1.5*S, cx, cy, cz + 7.55*S, mat("skin_m", SKIN, rough=1.0))
sphere(e, "char_hat", 1.66*S, cx, cy, cz + 8.2*S, mat("hat_m", YELLOW, rough=0.7))
e.cyl("char_hatbrim", 1.95*S, 0.3*S, cx, cy, cz + 7.8*S, mat("hatbrim_m", YELLOW, rough=0.7), segs=28)

# stage1: piers + left deck
for i, px in enumerate([-17, 17]):
    e.box(f"stage1_pier{i}", 4.5, 9, 12.5, px, 0, 6.25, mat(f"pier{i}_m", CONCRETE, rough=1.0))
    e.box(f"stage1_cap{i}", 6.5, 11, 1.6, px, 0, 13.3, mat(f"cap{i}_m", CONCRETE2, rough=1.0))
e.box("stage1_deckL", 24, 11, 1.8, -13.5, 0, 15.0, mat("deck_m", ASPHALT, rough=1.0))
e.box("stage1_girderL", 24, 8, 2.2, -13.5, 0, 13.0, mat("girder_m", STEEL, rough=0.5, metal=0.5))
e.box("stage1_lineL", 23, 0.5, 0.3, -13.5, 0, 16.1, mat("line_m", YELLOW, rough=1.0))
for i in range(5):
    e.box(f"stage1_railL{i}", 0.4, 0.4, 2.2, -24 + i * 5.5, -5.2, 17.0, mat(f"railL{i}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage1_railbarL", 24, 0.35, 0.5, -13.5, -5.2, 18.0, mat("railbar_m", STEEL, rough=0.5, metal=0.6))

# stage2: right deck (gap 3 wide at center)
e.box("stage2_deckR", 24, 11, 1.8, 13.5, 0, 15.0, mat("deck2_m", ASPHALT, rough=1.0))
e.box("stage2_girderR", 24, 8, 2.2, 13.5, 0, 13.0, mat("girder2_m", STEEL, rough=0.5, metal=0.5))
e.box("stage2_lineR", 23, 0.5, 0.3, 13.5, 0, 16.1, mat("line2_m", YELLOW, rough=1.0))
for i in range(5):
    e.box(f"stage2_railR{i}", 0.4, 0.4, 2.2, 3 + i * 5.5, -5.2, 17.0, mat(f"railR{i}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage2_railbarR", 24, 0.35, 0.5, 13.5, -5.2, 18.0, mat("railbar2_m", STEEL, rough=0.5, metal=0.6))
# gap edge highlights
e.box("stage2_edgeL", 0.6, 11, 2.4, -1.85, 0, 15.2, mat("edge_m", RED, rough=0.8))
e.box("stage2_edgeR", 0.6, 11, 2.4, 1.85, 0, 15.2, mat("edge2_m", RED, rough=0.8))

# stage3: finger joint teeth interlocking across gap
for i in range(6):
    y = -4.6 + i * 1.85
    e.box(f"stage3_toothL{i}", 3.4, 0.95, 0.55, -0.4, y, 16.25, mat(f"toothL{i}_m", STEEL, rough=0.35, metal=0.8))
    e.box(f"stage3_toothR{i}", 3.4, 0.95, 0.55, 0.4, y + 0.92, 16.25, mat(f"toothR{i}_m", (0.45, 0.5, 0.58), rough=0.35, metal=0.8))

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


# --- detail pass v2 ---
# dashed lane lines + far guardrails
for i in range(6):
    e.box(f"stage1_dashL{i}", 2.2, 0.45, 0.3, -23 + i * 4, 2.8, 16.1, mat(f"dashL{i}_m", WHITE, rough=1.0))
    e.box(f"stage2_dashR{i}", 2.2, 0.45, 0.3, 4 + i * 4, -2.8, 16.1, mat(f"dashR{i}_m", WHITE, rough=1.0))
for i in range(5):
    e.box(f"stage1_railLb{i}", 0.4, 0.4, 2.2, -24 + i * 5.5, 5.2, 17.0, mat(f"railLb{i}_m", STEEL, rough=0.5, metal=0.6))
    e.box(f"stage2_railRb{i}", 0.4, 0.4, 2.2, 3 + i * 5.5, 5.2, 17.0, mat(f"railRb{i}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage1_railbarLb", 24, 0.35, 0.5, -13.5, 5.2, 18.0, mat("railbarLb_m", STEEL, rough=0.5, metal=0.6))
e.box("stage2_railbarRb", 24, 0.35, 0.5, 13.5, 5.2, 18.0, mat("railbarRb_m", STEEL, rough=0.5, metal=0.6))
# pier stripes + waterline
for i, px in enumerate([-17, 17]):
    e.box(f"stage1_stripe{i}", 4.9, 9.4, 1.6, px, 0, 2.2, mat(f"stripe{i}_m", ORANGE, rough=1.0))
# traffic cones near gap
for i, (x, y) in enumerate([(-4.5, -4.2), (-4.5, 4.2), (4.5, -4.2), (4.5, 4.2)]):
    e.raw(f"stage3_cone{i} = cone(r0=0.85, r1=0.05, h=2.0, at=({x}, {y}, 16.9)) | {mat(f'cone{i}_m', ORANGE, rough=0.9)}")
    e.cyl(f"stage3_coneband{i}", 0.55, 0.4, x, y, 16.8, mat(f"coneband{i}_m", WHITE, rough=0.9), segs=20)
# expansion arrows over gap (stage3)
for i, (x, sgn) in enumerate([(-5.5, 1), (5.5, -1)]):
    e.box(f"stage3_arrow{i}", 4.2, 0.8, 0.8, x, 0, 19.6, mat(f"arrow{i}_m", RED, rough=0.7))
    e.raw(f"stage3_arrowhead{i} = cone(r0=1.15, r1=0.05, h=2.2, at=({x + sgn * 3.1}, 0, 19.6), rot=(0, {90 * sgn}, 0)) | {mat(f'arrowhead{i}_m', RED, rough=0.7)}")
# boat on river (stage6) + hills
e.box("stage6_boat", 9, 3.4, 1.8, 6, 14, 0.9, mat("boat_m", RED, rough=0.8))
e.box("stage6_boathouse", 3.6, 2.8, 2.4, 5, 14, 3.0, mat("boathouse_m", WHITE, rough=1.0))
e.cyl("stage6_mast", 0.22, 7, 8.5, 14, 5.2, mat("mast_m", STEEL, rough=0.6), segs=12)
sphere(e, "hillL", 13, -46, 30, -4, mat("hillL_m", (0.2, 0.65, 0.3), rough=1.0))
sphere(e, "hillR", 16, 48, 32, -5, mat("hillR_m", (0.2, 0.65, 0.3), rough=1.0))
# truck stage6
e.box("stage6_truckcab", 3.2, 3.6, 3.4, 21, 2.6, 17.9, mat("truckcab_m", (0.95, 0.6, 0.1), rough=0.5))
e.box("stage6_truckbox", 7.5, 3.8, 4.0, 26.5, 2.6, 18.2, mat("truckbox_m", WHITE, rough=0.9))
for i, dx in enumerate([-1, 1, 4.5]):
    e.cyl(f"stage6_truckwheel{i}", 1.0, 0.6, 21 + dx * 1.6, 0.75, 16.2, mat(f"truckw{i}_m", DARK, rough=0.9), axis="y", segs=28)


# --- v4 Whynotbuild pass: flow chevrons, warning sign, toolbox ---
for i, x in enumerate([-14, -10, -6]):
    e.raw(f"stage3_flowL{i} = cone(r0=1.0, r1=0.05, h=2.4, at=({x}, 0, 17.6), rot=(0, 90, 0)) | {mat(f'flowL{i}_m', (1.0, 0.45, 0.05), rough=0.6)}")
for i, x in enumerate([14, 10, 6]):
    e.raw(f"stage3_flowR{i} = cone(r0=1.0, r1=0.05, h=2.4, at=({x}, 0, 17.6), rot=(0, -90, 0)) | {mat(f'flowR{i}_m', (1.0, 0.45, 0.05), rough=0.6)}")
# warning sign near gap
e.cyl("stage2_signpost", 0.22, 4.6, -4.2, -4.6, 18.2, mat("signpost_m", STEEL, rough=0.5, metal=0.6), segs=12)
e.box("stage2_sign", 3.4, 0.35, 2.4, -4.2, -4.6, 21.2, mat("sign_m", YELLOW, rough=0.7))
e.box("stage2_signbar", 0.55, 0.42, 1.5, -4.2, -4.75, 21.45, mat("signbar_m", DARK, rough=0.8))
e.sphere if False else None
sphere(e, "stage2_signdot", 0.34, -4.2, -4.85, 20.35, mat("signdot_m", DARK, rough=0.8))
# toolbox + wrench by character
e.box("toolbox", 3.0, 1.7, 1.5, -3.4, 3.2, 16.65, mat("toolbox_m", RED, rough=0.6))
e.box("toolbox_lid", 3.1, 1.8, 0.45, -3.4, 3.2, 17.6, mat("toolboxlid_m", (0.7, 0.12, 0.1), rough=0.6))
e.cyl("toolbox_handle", 0.16, 2.0, -3.4, 3.2, 18.15, mat("handle_m", DARK, rough=0.6), axis="x", segs=10)

write("set-bridge", e.lines)
print("done")
