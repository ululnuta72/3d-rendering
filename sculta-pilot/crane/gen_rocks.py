#!/usr/bin/env python3
"""Rock-bed heat battery set. House cutaway over soil cross-section,
NO character. Sculta coords Z-up; ground top z=6, rock bed exposed
at front (y=-3). Stages: 1 pit+rocks, 2 insulation, 3 solar
collector+duct, 4 fan+vents+thermostat, 5 flow arrows, 6 snow."""
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import CONCRETE, DARK, ORANGE, STEEL, WHITE, WOOD, YELLOW, Emitter, mat, write  # noqa: E402

GRASS = (0.25, 0.78, 0.28)
SOIL = (0.55, 0.36, 0.2)
SOIL2 = (0.42, 0.27, 0.16)
CREAM = (1.0, 0.92, 0.75)
BRICK = (0.85, 0.3, 0.2)
RED = (0.9, 0.2, 0.18)
BLUE = (0.1, 0.45, 0.95)
PINK = (0.98, 0.55, 0.75)


def sphere(e, name, r, x, y, z, material):
    e.raw(f"{name} = sphere({r:.2f}, at=({x:.2f}, {y:.2f}, {z:.2f})) | {material}")


e = Emitter()
# soil cross-section: back block + side blocks, front open for bed
e.box("soil_back", 66, 16, 12, 0, 10, 0, mat("soil_m", SOIL, rough=1.0))
e.box("soil_left", 17, 10, 12, -24.5, -3, 0, mat("soilL_m", SOIL2, rough=1.0))
e.box("soil_right", 23, 10, 12, 21.5, -3, 0, mat("soilR_m", SOIL2, rough=1.0))
e.box("soil_strip", 66, 0.7, 2.2, 0, 1.8, 2.5, mat("strip_m", (0.75, 0.52, 0.3), rough=1.0))
e.box("grass", 66, 26, 0.8, 0, 5, 6.45, mat("grass_m", GRASS, rough=1.0))
# pebbles in soil face
rng = random.Random(7)
for i in range(14):
    sphere(e, f"pebble{i}", rng.uniform(0.35, 0.7), rng.uniform(-30, 30), 1.6,
           rng.uniform(-4.5, 4.5), mat(f"peb{i}_m", (0.65, 0.58, 0.5), rough=1.0))

# house cutaway (back wall + left wall, open front)
e.box("floor", 26, 15, 1.0, -3, 4, 7.3, mat("floor_m", WOOD, rough=0.9))
e.box("wall_back", 26, 1.0, 13, -3, 11, 14.3, mat("wall_m", CREAM, rough=1.0))
e.box("wall_left", 1.0, 15, 13, -15.5, 4, 14.3, mat("wallL_m", CREAM, rough=1.0))
e.box("wall_right", 1.0, 15, 13, 9.5, 4, 14.3, mat("wallR_m", (0.95, 0.85, 0.65), rough=1.0))
# roof: two slabs
e.raw(f"roofL = box(17, 17, 0.9, at=(-9.5, 4, 23.6), rot=(0, 32, 0)) | {mat('roof_m', BRICK, rough=0.9)}")
e.raw(f"roofR = box(17, 17, 0.9, at=(3.5, 4, 23.6), rot=(0, -32, 0)) | {mat('roof2_m', BRICK, rough=0.9)}")
e.box("chimney", 2.4, 2.4, 6, 5, 8, 26.5, mat("chim_m", BRICK, rough=1.0))
# glowing windows on back wall
for i, wx in enumerate([-10, -3, 4]):
    e.box(f"window{i}", 4.2, 0.5, 5.2, wx, 10.4, 15.5, mat(f"win{i}_m", (1.0, 0.8, 0.35), rough=0.3))
    e.box(f"winbar{i}", 0.35, 0.6, 5.2, wx, 10.35, 15.5, mat(f"winbar{i}_m", DARK, rough=0.8))
# sofa, rug, lamp, plant
e.box("sofa", 8, 3.2, 2.2, -7, 7.5, 8.9, mat("sofa_m", (0.2, 0.55, 0.75), rough=1.0))
e.box("sofa_back", 8, 1.0, 3.6, -7, 9.2, 9.6, mat("sofab_m", (0.16, 0.45, 0.65), rough=1.0))
e.box("rug", 10, 6, 0.25, -4, 2.5, 7.95, mat("rug_m", RED, rough=1.0))
e.cyl("lamp_pole", 0.22, 5.5, 6.5, 8.5, 10.6, mat("lamp_m", STEEL, rough=0.5, metal=0.6), segs=12)
sphere(e, "bulb0", 1.0, 6.5, 8.5, 13.8, mat("bulb_m", YELLOW, rough=0.4))
e.cyl("pot", 1.1, 1.8, -13, 0.5, 8.7, mat("pot_m", BRICK, rough=1.0), segs=20)
sphere(e, "tree0", 1.9, -13, 0.5, 11.6, mat("plant_m", GRASS, rough=1.0))
# sun, clouds, yard trees, fence
sphere(e, "sun", 4.2, 27, 24, 33, mat("sun_m", YELLOW, rough=0.6))
for i, (x, z) in enumerate([(-26, 35), (10, 39)]):
    sphere(e, f"cloud{i}", 3.4, x, 22, z, mat(f"cloud{i}_m", WHITE, rough=1.0))
    sphere(e, f"cloud{i}b", 2.3, x + 3.4, 22, z - 0.7, mat(f"cloud{i}b_m", WHITE, rough=1.0))
for i, x in enumerate([-24, 26]):
    e.cyl(f"trunk{i}", 0.55, 5, x, 6, 9.3, mat(f"trunk{i}_m", (0.55, 0.38, 0.22), rough=1.0), segs=16)
    sphere(e, f"tree{i+1}", 3.0, x, 6, 13.8, mat(f"tree{i}_m", GRASS, rough=1.0))
for i in range(7):
    e.box(f"fence{i}", 0.45, 0.45, 3.4, -29 + i * 2.6, -5.5, 8.5, mat(f"fence{i}_m", WHITE, rough=1.0))

# stage1: pit frame + rocks
e.box("stage1_pitfloor", 21, 9, 0.8, -3, -3, -5.4, mat("pit_m", CONCRETE, rough=1.0))
rocks = [(0.55, 0.52, 0.5), (0.68, 0.6, 0.52), (0.48, 0.46, 0.48), (0.75, 0.55, 0.4)]
n = 0
for layer, z in enumerate([-3.6, -1.4, 0.8, 3.0]):
    for i in range(9):
        x = -11.5 + i * 2.15 + (0.7 if layer % 2 else 0)
        sphere(e, f"stage1_rock{n}", rng.uniform(1.05, 1.35), x, -3.4 + rng.uniform(-0.5, 0.5),
               z, mat(f"rock{n}_m", rocks[n % 4], rough=1.0))
        n += 1
# warm glow rocks front row
for i in range(5):
    sphere(e, f"stage1_hotrock{i}", 1.15, -9 + i * 3.2, -6.2, -0.2,
           mat(f"hot{i}_m", (1.0, 0.5, 0.12), rough=0.7))

# stage2: insulation panels around bed
e.box("stage2_insulL", 1.2, 9.5, 11, -14.2, -3, 0, mat("insul_m", PINK, rough=1.0))
e.box("stage2_insulR", 1.2, 9.5, 11, 8.2, -3, 0, mat("insul2_m", PINK, rough=1.0))
e.box("stage2_insulTop", 23.6, 9.5, 1.2, -3, -3, 5.6, mat("insul3_m", (0.98, 0.65, 0.8), rough=1.0))
e.box("stage2_insulBot", 23.6, 9.5, 1.0, -3, -3, -4.7, mat("insul4_m", PINK, rough=1.0))
for i in range(4):
    e.box(f"stage2_stripe{i}", 0.5, 9.7, 1.1, -11 + i * 5.4, -3, 5.65, mat(f"istripe{i}_m", WHITE, rough=1.0))

# stage3: solar collector + duct down to bed
e.raw(f"stage3_panel = box(13, 0.7, 9, at=(19, 2, 11.5), rot=(-38, 0, 0)) | {mat('panel_m', (0.08, 0.25, 0.6), rough=0.25, metal=0.4)}")
e.raw(f"stage3_panelglass = box(12, 0.35, 8, at=(19, 1.55, 11.9), rot=(-38, 0, 0)) | {mat('pglass_m', (0.35, 0.7, 1.0), rough=0.15)}")
for i, px in enumerate([14, 24]):
    e.cyl(f"stage3_leg{i}", 0.35, 6.5, px, 4.5, 9.8, mat(f"leg{i}_m", STEEL, rough=0.5, metal=0.6), segs=12)
e.tube("stage3_duct", [(15, 3, 9), (11, 0, 6.5), (8.5, -3, 3.5), (6, -3.4, 1.5)], 1.05,
       mat("duct_m", (1.0, 0.55, 0.1), rough=0.6))
for i in range(3):
    e.raw(f"stage3_sunray{i} = cone(r0=0.7, r1=0.05, h=3.2, at=({15.5 + i * 3.6}, -0.5, 16.5), rot=(-125, 0, 0)) | {mat(f'ray{i}_m', YELLOW, rough=0.6)}")

# stage4: fan unit, floor vents, thermostat, warning sign
e.box("stage4_fanbox", 4.6, 4.6, 4.6, 12.5, -3, 1.5, mat("fanbox_m", STEEL, rough=0.5, metal=0.5))
e.cyl("stage4_fanring", 1.7, 0.6, 12.5, -5.5, 1.5, mat("fanring_m", DARK, rough=0.7), axis="y", segs=28)
for i in range(3):
    e.raw(f"stage4_blade{i} = box(0.65, 0.3, 2.7, at=(12.5, -5.75, 1.5), rot=(0, {i * 60}, 0)) | {mat(f'blade{i}_m', YELLOW, rough=0.6)}")
for i, vx in enumerate([-10, -3, 4]):
    e.box(f"stage4_vent{i}", 4.4, 3.2, 0.45, vx, -0.5, 8.05, mat(f"vent{i}_m", DARK, rough=0.8))
    for j in range(3):
        e.box(f"stage4_ventslat{i}{j}", 4.0, 0.4, 0.55, vx, -1.4 + j * 0.9, 8.1, mat(f"slat{i}{j}_m", STEEL, rough=0.5, metal=0.6))
e.box("stage4_thermo", 1.9, 0.5, 2.6, 8.6, 10.3, 15.5, mat("thermo_m", WHITE, rough=0.6))
sphere(e, "stage4_thermodot", 0.55, 8.6, 9.95, 15.5, mat("tdot_m", RED, rough=0.5))
e.cyl("stage4_signpost", 0.22, 4.6, -18.5, -5.5, 9.1, mat("signpost_m", STEEL, rough=0.5, metal=0.6), segs=12)
e.box("stage4_sign", 3.6, 0.35, 2.5, -18.5, -5.5, 12.2, mat("sign_m", YELLOW, rough=0.7))
e.box("stage4_signbar", 0.55, 0.45, 1.5, -18.5, -5.75, 12.5, mat("signbar_m", DARK, rough=0.8))
sphere(e, "stage4_signdot", 0.34, -18.5, -5.85, 11.35, mat("signdot_m", DARK, rough=0.8))

# stage5: warm flow arrows up into house + cool return
for i, ax in enumerate([-10, -3, 4]):
    e.raw(f"stage5_flow{i} = cone(r0=1.05, r1=0.05, h=3.4, at=({ax}, -1.2, 11.5)) | {mat(f'flow{i}_m', (1.0, 0.45, 0.05), rough=0.6)}")
    e.cyl(f"stage5_flowshaft{i}", 0.42, 2.6, ax, -1.2, 8.9, mat(f"shaft{i}_m", (1.0, 0.45, 0.05), rough=0.6), segs=14)
for i, ax in enumerate([-6.5, 0.5]):
    e.raw(f"stage5_cool{i} = cone(r0=0.85, r1=0.05, h=2.8, at=({ax}, 1.8, 9.6), rot=(180, 0, 0)) | {mat(f'cool{i}_m', BLUE, rough=0.6)}")

# stage6: snow payoff
e.box("stage6_snowground", 66, 26, 0.7, 0, 5, 7.15, mat("snow_m", WHITE, rough=1.0))
e.raw(f"stage6_snowroofL = box(17, 17, 0.7, at=(-9.5, 4, 24.35), rot=(0, 32, 0)) | {mat('snowr_m', WHITE, rough=1.0)}")
e.raw(f"stage6_snowroofR = box(17, 17, 0.7, at=(3.5, 4, 24.35), rot=(0, -32, 0)) | {mat('snowr2_m', WHITE, rough=1.0)}")
sphere(e, "stage6_snowman", 1.9, -21, -4, 9.2, mat("snowman_m", WHITE, rough=1.0))
sphere(e, "stage6_snowhead", 1.25, -21, -4, 11.9, mat("snowhead_m", WHITE, rough=1.0))
e.raw(f"stage6_carrot = cone(r0=0.32, r1=0.03, h=1.7, at=(-21, -5.6, 11.9), rot=(-90, 0, 0)) | {mat('carrot_m', ORANGE, rough=0.8)}")
for i in range(3):
    sphere(e, f"stage6_smoke{i}", 0.9 + i * 0.35, 5 + i * 0.9, 8, 30.6 + i * 1.7,
           mat(f"smoke{i}_m", (0.92, 0.94, 0.97), rough=1.0))
for i in range(10):
    sphere(e, f"stage6_flake{i}", 0.34, rng.uniform(-28, 28), rng.uniform(-6, 2),
           rng.uniform(14, 30), mat(f"flake{i}_m", WHITE, rough=1.0))

write("set-rocks", e.lines)
print("done")
