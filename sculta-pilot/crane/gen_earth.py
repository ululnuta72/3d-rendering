#!/usr/bin/env python3
"""Earth cross-section diorama for fall-through-Earth demo.
Vertical shaft at x=0 through layered block (back half y>=0).
z: 0 bottom surface (other side) .. 60 top surface. Center z=30."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from gen_sets import CONCRETE, DARK, SKYLINE, WHITE, Emitter, mat, write  # noqa: E402

GRASS = (0.35, 0.65, 0.3)
CRUST = (0.5, 0.38, 0.25)
MANTLE = (0.8, 0.35, 0.12)
MANTLE2 = (0.9, 0.45, 0.1)
OUTER = (0.98, 0.62, 0.08)
INNER = (1.0, 0.85, 0.3)
OCEAN = (0.15, 0.45, 0.85)


def layer(e, name, z0, z1, color, w=56, depth=14, shaft_r=2.6):
    m = mat(f"{name}_m", color, rough=1.0)
    e.raw(
        f"{name} = box({w}, {depth}, {z1-z0}, at=(0.00, {depth/2:.2f}, {(z0+z1)/2:.2f}))"
        f" | cut(cyl({shaft_r}, {z1-z0+2}, segs=20, at=(0.00, 0.00, {(z0+z1)/2:.2f}))) | {m}"
    )


def sphere(e, name, r, x, y, z, material):
    e.raw(f"{name} = sphere({r}, at=({x:.2f}, {y:.2f}, {z:.2f})) | {material}")


e = Emitter()
# layers bottom->top (symmetric): crust, mantle, outer, inner band, outer, mantle, crust
layer(e, "crust_bot", 0, 3, CRUST)
layer(e, "mantle_bot", 3, 16, MANTLE)
layer(e, "outer_bot", 16, 25, OUTER)
layer(e, "inner", 25, 35, INNER)
layer(e, "outer_top", 35, 44, OUTER)
layer(e, "mantle_top", 44, 57, MANTLE2)
layer(e, "crust_top", 57, 60, CRUST)
# top surface: grass + city + trees + hole rim
layer(e, "grass_top", 60, 60.8, GRASS)
for i, h in enumerate([9, 14, 7, 12]):
    x = -22 + i * 7 if i < 2 else 10 + (i - 2) * 8
    e.box(f"city{i}", 5.5, 5, h, x, 6, 60.8 + h / 2, mat(f"city{i}_m", SKYLINE, rough=1.0))
for i, x in enumerate([-9, 7.5, 20]):
    e.cyl(f"trunk{i}", 0.35, 2.6, x, 3, 62.1, mat(f"trunk{i}_m", CRUST, rough=1.0), segs=8)
    sphere(e, f"tree{i}", 1.9, x, 3, 64.6, mat(f"tree{i}_m", GRASS, rough=1.0))
e.raw(
    "rim_top = cyl(3.4, 0.9, segs=20, at=(0.00, 0.00, 61.0))"
    " | cut(cyl(2.6, 1.4, segs=20, at=(0.00, 0.00, 61.0)))"
    f" | {mat('rim_m', CONCRETE, rough=0.9)}"
)
# clouds
for i, (x, z) in enumerate([(-16, 72), (14, 75), (2, 78)]):
    sphere(e, f"cloud{i}", 3.2, x, 8, z, mat(f"cloud{i}_m", WHITE, rough=1.0))
    sphere(e, f"cloud{i}b", 2.2, x + 3, 8, z - 0.6, mat(f"cloud{i}b_m", WHITE, rough=1.0))
# bottom surface: ocean (other side of the planet)
layer(e, "ocean_bot", -1.2, 0, OCEAN)
e.raw(
    "rim_bot = cyl(3.4, 0.9, segs=20, at=(0.00, 0.00, -0.6))"
    " | cut(cyl(2.6, 1.4, segs=20, at=(0.00, 0.00, -0.6)))"
    f" | {mat('rimbot_m', CONCRETE, rough=0.9)}"
)
# glowing core ball behind shaft at center
sphere(e, "core_ball", 7.5, 0, 9, 30, mat("core_m", INNER, rough=0.6))
write("set-earth", e.lines)
print("done")
