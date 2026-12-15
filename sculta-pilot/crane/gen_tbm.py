#!/usr/bin/env python3
"""Sculta sets for TBM-under-river explainer. Tunnel axis X, center
z=13, radius ~4. Soil diorama slice: back half only (y>=0), front
cut open so the tunnel interior is visible. Node prefixes:
cutter_* rotates, tbm_* advances, ringnew_* new lining ring,
grout_* annulus grout ring."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import (  # noqa: E402
    CONCRETE, CONCRETE2, DARK, ORANGE, SKYLINE, STEEL, WHITE, YELLOW,
    Emitter, mat, write,
)

SOIL1 = (0.55, 0.42, 0.28)
SOIL2 = (0.45, 0.34, 0.22)
ROCK = (0.42, 0.42, 0.46)
WATER = (0.16, 0.45, 0.85)
RED = (0.85, 0.2, 0.15)


def soil_block(e, prefix, w=68, depth=16):
    layers = [(SOIL1, 19, 26), (SOIL2, 9, 19), (ROCK, 0, 9)]
    for i, (col, z0, z1) in enumerate(layers):
        m = mat(f"{prefix}_soil{i}_m", col, rough=1.0)
        e.raw(
            f"{prefix}_soil{i} = box({w}, {depth}, {z1-z0}, at=(0.00, {depth/2:.2f}, {(z0+z1)/2:.2f}))"
            f" | cut(cyl(4.35, {w+4}, segs=28, axis=x, at=(0.00, 0.00, 13.00))) | {m}"
        )
    # river slab on top
    e.box(f"{prefix}_river", w, depth, 4, 0, depth / 2, 28, mat(f"{prefix}_river_m", WATER, rough=0.25))
    # banks
    e.box(f"{prefix}_bankL", 14, depth, 1.2, -w / 2 + 7, depth / 2, 26.6, mat(f"{prefix}_bank_m", (0.4, 0.55, 0.35), rough=1.0))
    e.box(f"{prefix}_bankR", 14, depth, 1.2, w / 2 - 7, depth / 2, 26.6, mat(f"{prefix}_bank_m2", (0.4, 0.55, 0.35), rough=1.0))


def ring(e, name, x, color=CONCRETE, r_out=4.1, r_in=3.5, wdt=1.8):
    m = mat(f"{name}_m", color, rough=0.9)
    e.raw(
        f"{name} = cyl({r_out}, {wdt}, segs=28, axis=x, at=({x:.2f}, 0.00, 13.00))"
        f" | cut(cyl({r_in}, {wdt+0.4}, segs=28, axis=x, at=({x:.2f}, 0.00, 13.00)))"
        f" | cut(box({wdt+0.4}, 9, 9, at=({x:.2f}, -4.55, 13.00))) | {m}"
    )


def tbm(e, detail=True):
    yellow = mat("tbm_yellow_m", YELLOW, rough=0.55, metal=0.25)
    orange = mat("tbm_orange_m", ORANGE, rough=0.55, metal=0.2)
    dark = mat("tbm_dark_m", DARK, rough=0.7, metal=0.4)
    steel = mat("tbm_steel_m", STEEL, rough=0.4, metal=0.7)
    # cutterhead disc + spokes (rotates)
    e.cyl("cutter_disc", 4.2, 0.8, 6, 0, 13, orange, axis="x", segs=28)
    for i in range(6):
        import math
        a = i * math.pi / 3
        y, z = 2.1 * math.cos(a), 13 + 2.1 * math.sin(a)
        e.raw(
            f"cutter_spoke{i} = box(0.5, 3.6, 0.7, at=(6.55, {y:.2f}, {z:.2f}), rot=({math.degrees(a):.1f}, 0, 0))"
            f" | {dark}"
        )
    e.cyl("cutter_hub", 0.9, 1.2, 6.4, 0, 13, dark, axis="x", segs=16)
    # shield: half-pipe shell (front cut open), x -2..5.6
    e.raw(
        "tbm_shield = cyl(4.3, 7.6, segs=28, axis=x, at=(1.80, 0.00, 13.00))"
        " | cut(cyl(3.95, 8.0, segs=28, axis=x, at=(1.80, 0.00, 13.00)))"
        " | cut(box(8.0, 9, 9, at=(1.80, -4.55, 13.00)))"
        f" | {yellow}"
    )
    # pressure bulkhead
    e.cyl("tbm_bulkhead", 3.95, 0.5, 4.4, 0, 13, steel, axis="x", segs=28)
    # chamber muck (brown disc behind cutterhead)
    e.cyl("tbm_muck", 3.9, 0.9, 5.15, 0, 13, mat("muck_m", SOIL2, rough=1.0), axis="x", segs=24)
    # thrust jacks around inside
    import math
    for i in range(8):
        a = i * math.pi / 4 + 0.4
        y, z = 3.3 * math.cos(a), 13 + 3.3 * math.sin(a)
        if y < -0.5:
            continue
        e.cyl(f"tbm_jack{i}", 0.28, 3.4, -0.6, y, z, steel, axis="x", segs=10)
    # erector arm
    e.box("tbm_erector", 0.6, 0.6, 5.6, -3.2, 0.8, 13, orange)
    e.box("tbm_erector_arm", 1.6, 0.5, 0.5, -3.2, 0.8, 15.9, orange)
    # backup gantries + conveyor
    for i, gx in enumerate([-13, -18, -23]):
        e.box(f"gantry{i}", 4.2, 3.4, 3.6, gx, 0.6, 12.2, mat(f"gantry{i}_m", (0.3, 0.5, 0.75), rough=0.7))
    e.box("conveyor", 26, 0.9, 0.35, -9, 0.4, 15.6, dark)
    # installed rings behind
    for i, rx in enumerate([-6.3, -8.2, -10.1, -12.0]):
        ring(e, f"ring{i}", rx, CONCRETE if i % 2 == 0 else CONCRETE2)
    # new ring (animated) + grout annulus behind it
    ring(e, "ringnew_main", -4.4, (0.62, 0.85, 0.45))
    e.raw(
        "grout_ring = cyl(4.35, 1.7, segs=28, axis=x, at=(-5.35, 0.00, 13.00))"
        " | cut(cyl(4.08, 2.1, segs=28, axis=x, at=(-5.35, 0.00, 13.00)))"
        " | cut(box(2.1, 9, 9, at=(-5.35, -4.55, 13.00)))"
        f" | {mat('grout_m', (0.95, 0.8, 0.3), rough=0.9)}"
    )


# --- set-tbm-close ---
e = Emitter()
soil_block(e, "close", w=68)
tbm(e)
write("set-tbm-close", e.lines)

# --- set-tbm-wide: city + bridge + finished tunnel + train ---
e = Emitter()
soil_block(e, "wide", w=96, depth=18)
# skyline behind river
for i, h in enumerate([22, 34, 18, 40, 26, 46, 20, 32]):
    e.box(f"sky{i}", 11, 9, h, -52 + i * 15, 26, 26 + h / 2, mat(f"sky{i}_m", SKYLINE, rough=1.0))
# bridge over river
e.box("bridge_deck", 70, 5, 1.2, 0, 8, 33.5, mat("bridge_m", CONCRETE2, rough=0.9))
for i, bx in enumerate([-24, 0, 24]):
    e.box(f"bridge_pier{i}", 2.4, 3.4, 6.5, bx, 8, 29.8, mat(f"pier{i}_m", CONCRETE, rough=0.9))
e.tube("bridge_cable", [(-34, 8, 34.1), (0, 8, 42), (34, 8, 34.1)], 0.18, mat("cable_m", DARK, rough=0.7))
e.box("bridge_tower", 1.6, 1.6, 16, 0, 8, 38, mat("tower_m", CONCRETE, rough=0.9))
# finished tunnel rings + train
for i in range(14):
    ring(e, f"wring{i}", -26 + i * 3.9, CONCRETE if i % 2 == 0 else CONCRETE2, wdt=3.7)
e.box("train_body", 17, 2.9, 3.1, 8, 0, 11.6, mat("train_m", RED, rough=0.4, metal=0.3))
e.box("train_roof", 17, 2.5, 0.5, 8, 0, 13.35, mat("trainroof_m", WHITE, rough=0.5))
e.box("train_glass", 16.4, 0.15, 0.9, 8, -1.5, 12.3, mat("trainglass_m", (0.15, 0.3, 0.45), rough=0.2))
write("set-tbm-wide", e.lines)
print("done")
