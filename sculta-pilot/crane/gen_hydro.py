#!/usr/bin/env python3
"""Backyard micro-hydro set, Prompters-style. Stage groups:
stage1 kincir, stage2 bendungan+penstock, stage3 dinamo,
stage4 AVR, stage5 alternator, stage6 aki+lampu. wheel_* spins."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import CONCRETE, DARK, ORANGE, STEEL, WHITE, YELLOW, Emitter, mat, write  # noqa: E402

GRASS = (0.38, 0.68, 0.32)
WATER = (0.2, 0.55, 0.9)
BRICK = (0.72, 0.32, 0.24)
WOOD = (0.55, 0.38, 0.22)
SKIN = (0.85, 0.62, 0.45)
BLUE = (0.15, 0.35, 0.85)
RED = (0.85, 0.22, 0.18)


def sphere(e, name, r, x, y, z, material):
    e.raw(f"{name} = sphere({r}, at=({x:.2f}, {y:.2f}, {z:.2f})) | {material}")


e = Emitter()
# ground + stream channel front
e.box("ground", 64, 40, 1, 0, 10, -0.5, mat("grass_m", GRASS, rough=1.0))
e.box("stream_bed", 64, 7, 1.6, 0, -6, -0.9, mat("bed_m", (0.45, 0.36, 0.25), rough=1.0))
e.box("stream_water", 64, 6.4, 0.5, 0, -6, -0.25, mat("water_m", WATER, rough=0.25))
# house back-left
e.box("house_wall", 20, 2, 13, -17, 16, 6.5, mat("house_m", (0.95, 0.88, 0.72), rough=1.0))
e.raw(f"house_roof = box(23, 7, 1.2, at=(-17.00, 14.50, 14.60), rot=(28, 0, 0)) | {mat('roof_m', BRICK, rough=1.0)}")
e.box("house_door", 3.4, 0.4, 6.4, -20, 14.8, 3.2, mat("door_m", WOOD, rough=1.0))
e.box("house_window", 4.2, 0.4, 3.6, -12.5, 14.8, 7.5, mat("win_m", (0.2, 0.35, 0.5), rough=0.3))
# brick wall right + palm + fence
e.box("brick_wall", 26, 1.6, 7, 16, 17, 3.5, mat("brick_m", BRICK, rough=1.0))
e.cyl("palm_trunk", 0.55, 15, 24, 10, 7.5, mat("palm_m", WOOD, rough=1.0), segs=10)
for i, a in enumerate([0, 60, 120, 180, 240, 300]):
    e.raw(f"palm_leaf{i} = box(8.5, 1.1, 0.35, at=(24.00, 10.00, 15.60), rot=(0, -18, {a})) | {mat(f'leaf{i}_m', GRASS, rough=1.0)}")
for i in range(7):
    e.box(f"fence{i}", 0.5, 0.5, 4.4, -26 + i * 4.4, 4, 2.2, mat(f"fence{i}_m", WOOD, rough=1.0))
e.box("fence_rail", 27, 0.35, 0.5, -13, 4, 3.6, mat("rail_m", WOOD, rough=1.0))

# --- character: low-poly man standing left of rig, facing camera (-y) ---
cx, cy = -6.5, 1.5
e.box("char_legL", 0.95, 0.95, 3.4, cx - 0.65, cy, 1.7, mat("shorts_m", (0.2, 0.2, 0.28), rough=1.0))
e.box("char_legR", 0.95, 0.95, 3.4, cx + 0.65, cy, 1.7, mat("shorts2_m", (0.2, 0.2, 0.28), rough=1.0))
e.box("char_footL", 1.0, 1.7, 0.45, cx - 0.65, cy - 0.35, 0.22, mat("sandal_m", DARK, rough=1.0))
e.box("char_footR", 1.0, 1.7, 0.45, cx + 0.65, cy - 0.35, 0.22, mat("sandal2_m", DARK, rough=1.0))
e.box("char_torso", 2.9, 1.7, 3.6, cx, cy, 5.2, mat("tank_m", WHITE, rough=1.0))
e.raw(f"char_armL = box(0.85, 0.85, 3.6, at=({cx-1.95:.2f}, {cy:.2f}, 5.00), rot=(0, 12, 0)) | {mat('arm_m', SKIN, rough=1.0)}")
e.raw(f"char_armR = box(0.85, 0.85, 3.6, at=({cx+1.95:.2f}, {cy:.2f}, 5.00), rot=(0, -12, 0)) | {mat('arm2_m', SKIN, rough=1.0)}")
sphere(e, "char_head", 1.55, cx, cy, 8.6, mat("skin_m", SKIN, rough=1.0))
e.cyl("char_cap", 1.62, 0.85, cx, cy, 9.75, mat("cap_m", BLUE, rough=1.0), segs=16)
e.box("char_capbrim", 2.4, 1.6, 0.28, cx, cy - 1.7, 9.45, mat("brim_m", BLUE, rough=1.0))

# --- stage1: waterwheel in stream ---
wx, wy, wz = 4, -6, 2.6
e.cyl("wheel_rim", 3.1, 0.5, wx, wy, wz, mat("wheel_m", WOOD, rough=0.9), axis="y", segs=20)
import math
for i in range(8):
    a = i * math.pi / 4
    x, z = wx + 2.9 * math.cos(a), wz + 2.9 * math.sin(a)
    e.raw(f"wheel_paddle{i} = box(1.5, 1.5, 0.4, at=({x:.2f}, {wy:.2f}, {z:.2f}), rot=(0, {-math.degrees(a):.1f}, 0)) | {mat(f'paddle{i}_m', ORANGE, rough=0.9)}")
e.cyl("wheel_axle", 0.4, 4.6, wx, wy, wz, mat("axle_m", STEEL, rough=0.4, metal=0.7), axis="y", segs=10)
e.box("stage1_postL", 0.7, 0.7, 5.4, wx, wy - 2.1, 2.4, mat("post_m", WOOD, rough=1.0))
e.box("stage1_postR", 0.7, 0.7, 5.4, wx, wy + 2.1, 2.4, mat("post2_m", WOOD, rough=1.0))

# --- stage2: small dam + penstock pipe ---
e.box("stage2_dam", 1.6, 7, 3.4, -3.5, -6, 1.2, mat("dam_m", CONCRETE, rough=1.0))
e.tube("stage2_penstock", [(-3.5, -3.5, 3.2), (0.5, -4.2, 4.6), (3.6, -5.2, 5.2)], 0.62, mat("pipe_m", BLUE, rough=0.5))
e.box("stage2_tank", 3.4, 3.4, 2.6, -5.5, -3.2, 3.6, mat("tank_m", STEEL, rough=0.5, metal=0.4))

# --- stage3: bicycle dynamo + belt + first lamp ---
e.cyl("stage3_dynamo", 0.85, 2.2, 8.6, -3.4, 3.4, mat("dyn_m", STEEL, rough=0.35, metal=0.8), axis="y", segs=14)
e.box("stage3_stand", 2.2, 2.2, 2.6, 8.6, -3.4, 1.3, mat("stand_m", WOOD, rough=1.0))
e.tube("stage3_belt", [(4.6, -4.6, 5.0), (8.2, -3.9, 4.1)], 0.16, mat("belt_m", DARK, rough=1.0))
e.box("stage3_pole", 0.45, 0.45, 7.5, 12.5, -1, 3.75, mat("pole_m", WOOD, rough=1.0))
sphere(e, "stage3_bulb", 0.85, 12.5, -1, 7.9, mat("bulb_m", YELLOW, rough=0.4))

# --- stage4: AVR box on pole ---
e.box("stage4_avr", 2.4, 1.4, 3.0, 12.5, -0.1, 5.2, mat("avr_m", RED, rough=0.6))
e.box("stage4_avrlabel", 1.8, 0.2, 1.0, 12.5, -0.85, 5.6, mat("avrlabel_m", WHITE, rough=1.0))

# --- stage5: car alternator (bigger) ---
e.cyl("stage5_alternator", 1.5, 2.8, 8.6, 1.8, 3.2, mat("alt_m", (0.3, 0.3, 0.35), rough=0.4, metal=0.7), axis="y", segs=16)
e.box("stage5_stand", 3.2, 3.0, 1.8, 8.6, 1.8, 0.9, mat("stand2_m", CONCRETE, rough=1.0))
e.tube("stage5_cable", [(8.6, 0.6, 3.6), (10.5, -0.4, 4.6), (12.3, -0.6, 5.4)], 0.14, mat("cable_m", DARK, rough=1.0))

# --- stage6: battery + house lights ---
e.box("stage6_battery", 3.6, 2.2, 2.6, 14.5, 3.5, 1.3, mat("batt_m", (0.15, 0.15, 0.18), rough=0.7))
e.box("stage6_batt_top", 3.2, 1.8, 0.5, 14.5, 3.5, 2.85, mat("batttop_m", RED, rough=0.7))
sphere(e, "stage6_bulb1", 0.7, -12.5, 14.2, 7.5, mat("bulb1_m", YELLOW, rough=0.4))
sphere(e, "stage6_bulb2", 0.7, -20, 14.2, 5.2, mat("bulb2_m", YELLOW, rough=0.4))
e.tube("stage6_wire", [(14.5, 2.6, 2.8), (4, 8, 6.5), (-11, 13.8, 7.2)], 0.12, mat("wire_m", DARK, rough=1.0))

write("set-hydro", e.lines)
print("done")
