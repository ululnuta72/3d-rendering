#!/usr/bin/env python3
"""Generate Sculta sets for the tower-crane climbing explainer.

No characters: pure construction process, Dwuar-style structure,
stylized diorama look. Crane yellow, climbing cage orange (the hero),
new mast section green (the piece being added).

Close set node naming (animated in ScultaReel.tsx):
  top_*     everything that rises when jacked (slewing unit, jib,
            counter-jib, cage, rail) — except trolley group
  top_trolley / top_cable / top_load_*  trolley group (balance move)
  newsec_*  the new mast section hanging on the roll-in rail
  pin_*     joint pins that slide in
  ram_piston hydraulic piston (scaled in Y)

Sculta coords: Z-up, mast at origin, jib +X, cage opening / rail -Y
(front, toward camera). Mast top z=24, section height 6.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import (  # noqa: E402
    CONCRETE, CONCRETE2, DARK, GLASS, ORANGE, SKYLINE, STEEL, WHITE,
    YELLOW, Emitter, barriers, building, crane, ground, mat, skyline, write,
)

GREEN = (0.45, 0.8, 0.3)


def cage(e, prefix, z0, z1, rail_z):
    """Orange climbing cage around mast + roll-in rail toward -Y."""
    orange = mat(f"{prefix}_cage_m", ORANGE, rough=0.55, metal=0.2)
    h = z1 - z0
    for i, (px, py) in enumerate([(1.75, 1.75), (1.75, -1.75), (-1.75, 1.75), (-1.75, -1.75)]):
        e.box(f"{prefix}_cage_post{i}", 0.3, 0.3, h, px, py, z0 + h / 2, orange)
    for j, bz in enumerate([z0 + 0.4, (z0 + z1) / 2, z1 - 0.3]):
        e.box(f"{prefix}_cage_sideL{j}", 0.28, 3.8, 0.28, 1.75, 0, bz, orange)
        e.box(f"{prefix}_cage_sideR{j}", 0.28, 3.8, 0.28, -1.75, 0, bz, orange)
        e.box(f"{prefix}_cage_back{j}", 3.8, 0.28, 0.28, 0, 1.75, bz, orange)
    # front: top beam only (opening for the new section)
    e.box(f"{prefix}_cage_front", 3.8, 0.28, 0.28, 0, -1.75, z1 - 0.3, orange)
    # roll-in rails toward -Y
    e.box(f"{prefix}_railL", 0.24, 5.8, 0.24, 1.1, -4.5, rail_z, orange)
    e.box(f"{prefix}_railR", 0.24, 5.8, 0.24, -1.1, -4.5, rail_z, orange)
    e.tube(f"{prefix}_rail_supL", [(1.75, -1.75, z0 + 3), (1.1, -7.1, rail_z)], 0.09, orange)
    e.tube(f"{prefix}_rail_supR", [(-1.75, -1.75, z0 + 3), (-1.1, -7.1, rail_z)], 0.09, orange)


def mast_section(e, prefix, cy, z_base, color=GREEN):
    """One lattice mast section (6 tall) centered at (0, cy), base z_base."""
    m = mat(f"{prefix}_m", color, rough=0.6, metal=0.25)
    for i, (px, py) in enumerate([(1.1, 1.1), (1.1, -1.1), (-1.1, 1.1), (-1.1, -1.1)]):
        e.box(f"{prefix}_post{i}", 0.3, 0.3, 6, px, cy + py, z_base + 3, m)
    for j, rz in enumerate([z_base + 0.15, z_base + 3, z_base + 5.85]):
        cx, cyy, cz = e.p(0, cy, rz)
        e.raw(
            f"{prefix}_ring{j} = box(2.5, 2.5, 0.3, at=({cx:.2f}, {cyy:.2f}, {cz:.2f}))"
            f" | cut(box(1.85, 1.85, 0.6, at=({cx:.2f}, {cyy:.2f}, {cz:.2f}))) | {m}"
        )


# --- set-climb-wide (H=28 crane + cage + staged section) ---
e = Emitter()
ground(e, "ground", 150, 100)
crane(e, "hero", YELLOW, jib=32, blocks=True, load_x=20, load_z=16, H=28)
cage(e, "top", 22.5, 30.1, rail_z=30.05)
mast_section(e, "newsec", cy=-4.6, z_base=24)
building(e, "bld", 10, 28, floors=7)
skyline(e, "city", y=56)
barriers(e, "site", [-26, -17, 17, 26], -20)
write("set-climb-wide", e.lines)

# --- set-climb-tall (after several climbs) ---
e = Emitter()
ground(e, "ground", 150, 100)
crane(e, "hero", YELLOW, jib=32, blocks=True, load_x=20, load_z=22, H=36)
cage(e, "top", 30.5, 38.1, rail_z=38.05)
mast_section(e, "newsec", cy=-4.6, z_base=32)
building(e, "bld", 10, 28, floors=10)
skyline(e, "city", y=56)
barriers(e, "site", [-26, -17, 17, 26], -20)
write("set-climb-tall", e.lines)

# --- set-climb-close (animated detail set) ---
e = Emitter()
ground(e, "ground", 130, 90)
skyline(e, "city", y=52)
frame = mat("mast_m", YELLOW, rough=0.6, metal=0.25)
dark = mat("dark_m", DARK, rough=0.7, metal=0.4)
steel = mat("steel_m", STEEL, rough=0.4, metal=0.7)
conc = mat("conc_m", CONCRETE, rough=0.95)
conc2 = mat("conc2_m", CONCRETE2, rough=0.95)
# base + mast to z=24
e.box("pad", 8, 8, 1, 0, 0, 0.5, conc2)
e.box("baseballast", 5.5, 5.5, 1.2, 0, 0, 1.6, conc)
for i, (px, py) in enumerate([(1.1, 1.1), (1.1, -1.1), (-1.1, 1.1), (-1.1, -1.1)]):
    e.box(f"mast_post{i}", 0.3, 0.3, 22, px, py, 13, frame)
for j, rz in enumerate([6, 12, 18, 23.85]):
    e.raw(
        f"mast_ring{j} = box(2.5, 2.5, 0.3, at=(0.00, 0.00, {rz:.2f}))"
        f" | cut(box(1.85, 1.85, 0.6, at=(0.00, 0.00, {rz:.2f}))) | {frame}"
    )
# climbing cage (rises with top) z 17.5..24.6, rail at 24.05
cage(e, "top", 17.5, 24.6, rail_z=24.05)
# hydraulic ram: barrel fixed to mast, piston animated
e.box("ram_base", 1.3, 0.9, 0.6, 0, 1.35, 18.2, dark)
e.cyl("ram_barrel", 0.34, 3.5, 0, 1.35, 19.75, mat("ram_m", ORANGE, rough=0.5, metal=0.3), segs=16)
e.cyl("ram_piston", 0.21, 2.5, 0, 1.35, 22.75, steel, segs=14)
# top group: slewing unit seated on mast top z=24
top = 24
e.box("top_slew", 3.6, 3.2, 1.1, 0, 0, top + 0.55, frame)
e.box("top_cab", 1.7, 1.7, 2.3, 1.9, 1.7, top + 2.2, mat("cab_m", WHITE, rough=0.5))
e.box("top_cabglass", 1.5, 0.15, 1.1, 1.9, 2.6, top + 2.6, mat("glass_m", GLASS, rough=0.2, metal=0.3))
e.tube("top_head", [(-2.6, 0, top + 1), (0, 0, top + 9), (2.6, 0, top + 1)], 0.22, frame)
jib = 26
e.box("top_jib_b1", jib, 0.24, 0.24, jib / 2 + 1, 0.95, top + 1.4, frame)
e.box("top_jib_b2", jib, 0.24, 0.24, jib / 2 + 1, -0.95, top + 1.4, frame)
e.box("top_jib_top", jib, 0.24, 0.24, jib / 2 + 1, 0, top + 3.6, frame)
for side, sy in enumerate([0.95, -0.95]):
    pts, x, up = [], 1.0, False
    while x <= jib + 1:
        pts.append((x, sy, top + (3.6 if up else 1.4)))
        up = not up
        x += 3.4
    e.tube(f"top_truss{side}", pts, 0.09, frame)
e.box("top_cjib", 12, 2.3, 2.5, -7, 0, top + 2.4, frame)
e.box("top_machine", 3.2, 2.5, 2.9, -4.5, 0, top + 2.6, dark)
for i in range(5):
    e.box(f"top_block{i}", 0.72, 2.7, 4.6, -12.6 + i * 0.82, 0, top + 0.1, conc if i % 2 == 0 else conc2)
e.tube("top_tie1", [(0, 0, top + 9), (jib * 0.55, 0, top + 3.8)], 0.07, dark)
e.tube("top_tie2", [(0, 0, top + 9), (jib + 0.6, 0, top + 3.4)], 0.07, dark)
e.tube("top_tie3", [(0, 0, top + 9), (-12.8, 0, top + 3.6)], 0.07, dark)
# trolley group (balance move): trolley + cable + hook + beam load
e.box("top_trolley", 1.1, 1.7, 0.6, 17, 0, top + 1.0, dark)
e.cyl("top_cable", 0.04, 8.6, 17, 0, top - 3.6, dark, segs=8)
e.box("top_load_hook", 0.55, 0.45, 0.9, 17, 0, top - 8.3, dark)
e.box("top_load_beam", 0.55, 9, 0.9, 17, 0, top - 9.2, steel)
# new section hanging on the rail (top at rail level z=24)
mast_section(e, "newsec", cy=-4.6, z_base=18)
e.box("newsec_strapL", 0.12, 0.12, 1.2, 1.1, -4.6, 24.4, dark)
e.box("newsec_strapR", 0.12, 0.12, 1.2, -1.1, -4.6, 24.4, dark)
# joint pins (slide in along X), bottom joint z=24.3, top joint z=29.7
for i, (px, py, pz) in enumerate([
    (1.6, 1.1, 24.3), (1.6, -1.1, 24.3), (-1.6, 1.1, 24.3), (-1.6, -1.1, 24.3),
    (1.6, 1.1, 29.7), (1.6, -1.1, 29.7), (-1.6, 1.1, 29.7), (-1.6, -1.1, 29.7),
]):
    e.cyl(f"pin_{i}", 0.15, 1.0, px, py, pz, dark, axis="x", segs=12)
building(e, "bld", 16, 30, floors=6)
barriers(e, "site", [-22, -14, 14, 22], -18)
write("set-climb-close", e.lines)
print("done")
