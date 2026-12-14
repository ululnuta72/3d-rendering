#!/usr/bin/env python3
"""Generate Sculta-Pipe scripts for the crane reel sets.

Crane modeled in sculta coords (Z-up, metres): mast at origin, jib +X,
counter-jib -X. A transform (ox, oy, mirror) places instances.
"""
from pathlib import Path

OUT = Path(__file__).parent

YELLOW = (0.98, 0.72, 0.08)
RED = (0.85, 0.2, 0.15)
CONCRETE = (0.78, 0.78, 0.8)
CONCRETE2 = (0.7, 0.7, 0.73)
STEEL = (0.45, 0.5, 0.58)
DARK = (0.16, 0.16, 0.18)
WHITE = (0.95, 0.95, 0.96)
GLASS = (0.15, 0.3, 0.45)
GROUND = (0.62, 0.55, 0.45)
ORANGE = (0.95, 0.45, 0.1)
SKYLINE = (0.62, 0.7, 0.82)
WOOD = (0.85, 0.65, 0.4)
GOLD = (0.95, 0.75, 0.25)


def mat(name, color, rough=0.85, metal=0.0):
    return f'mat("{name}", color={color}, roughness={rough}, metallic={metal})'


class Emitter:
    def __init__(self, ox=0.0, oy=0.0, mirror=1):
        self.lines = []
        self.ox, self.oy, self.mx = ox, oy, mirror

    def p(self, x, y, z):
        return (self.ox + self.mx * x, self.oy + y, z)

    def box(self, name, sx, sy, sz, x, y, z, material):
        cx, cy, cz = self.p(x, y, z)
        self.lines.append(
            f"{name} = box({sx}, {sy}, {sz}, at=({cx:.2f}, {cy:.2f}, {cz:.2f})) | {material}"
        )

    def cyl(self, name, r, h, x, y, z, material, axis="z", segs=20):
        cx, cy, cz = self.p(x, y, z)
        self.lines.append(
            f"{name} = cyl({r}, {h}, segs={segs}, axis={axis}, at=({cx:.2f}, {cy:.2f}, {cz:.2f})) | {material}"
        )

    def tube(self, name, pts, r, material):
        tp = [self.p(*pt) for pt in pts]
        pts_s = ", ".join(f"({x:.2f}, {y:.2f}, {z:.2f})" for x, y, z in tp)
        self.lines.append(f"{name} = tube([{pts_s}], r={r}) | {material}")

    def raw(self, line):
        self.lines.append(line)


def crane(e, prefix, color, jib=34, blocks=True, load_x=22, load_z=16, H=40):
    frame = mat(f"{prefix}_frame", color, rough=0.6, metal=0.25)
    conc = mat(f"{prefix}_conc", CONCRETE, rough=0.95)
    conc2 = mat(f"{prefix}_conc2", CONCRETE2, rough=0.95)
    dark = mat(f"{prefix}_dark", DARK, rough=0.7, metal=0.4)
    steel = mat(f"{prefix}_steel", STEEL, rough=0.45, metal=0.65)

    # base pad + ballast
    e.box(f"{prefix}_pad", 8, 8, 1, 0, 0, 0.5, conc2)
    e.box(f"{prefix}_baseballast", 5.5, 5.5, 1.2, 0, 0, 1.6, conc)
    # mast posts
    for i, (px, py) in enumerate([(1.1, 1.1), (1.1, -1.1), (-1.1, 1.1), (-1.1, -1.1)]):
        e.box(f"{prefix}_post{i}", 0.3, 0.3, H, px, py, H / 2 + 2, frame)
    # mast rings
    z = 5
    i = 0
    while z < H + 2:
        cx, cy, cz = e.p(0, 0, z)
        e.raw(
            f"{prefix}_ring{i} = box(2.5, 2.5, 0.3, at=({cx:.2f}, {cy:.2f}, {cz:.2f}))"
            f" | cut(box(1.85, 1.85, 0.6, at=({cx:.2f}, {cy:.2f}, {cz:.2f}))) | {frame}"
        )
        z += 6
        i += 1
    top = H + 2
    # slewing platform + cab
    e.box(f"{prefix}_slew", 3.6, 3.2, 1.1, 0, 0, top + 0.55, frame)
    e.box(f"{prefix}_cab", 1.7, 1.7, 2.3, 1.9, 1.7, top + 2.2, mat(f"{prefix}_cabm", WHITE, rough=0.5))
    e.box(f"{prefix}_cabglass", 1.5, 0.15, 1.1, 1.9, 2.6, top + 2.6, mat(f"{prefix}_glass", GLASS, rough=0.2, metal=0.3))
    # tower head A-frame
    e.tube(f"{prefix}_head", [(-2.6, 0, top + 1), (0, 0, top + 9), (2.6, 0, top + 1)], 0.22, frame)
    # jib chords
    e.box(f"{prefix}_jib_b1", jib, 0.24, 0.24, jib / 2 + 1, 0.95, top + 1.4, frame)
    e.box(f"{prefix}_jib_b2", jib, 0.24, 0.24, jib / 2 + 1, -0.95, top + 1.4, frame)
    e.box(f"{prefix}_jib_top", jib, 0.24, 0.24, jib / 2 + 1, 0, top + 3.6, frame)
    # jib side truss zigzag
    for side, sy in enumerate([0.95, -0.95]):
        pts = []
        x = 1.0
        up = False
        while x <= jib + 1:
            pts.append((x, sy, top + (3.6 if up else 1.4)))
            up = not up
            x += 3.4
        e.tube(f"{prefix}_truss{side}", pts, 0.09, frame)
    # counter-jib
    e.box(f"{prefix}_cjib", 12, 2.3, 2.5, -7, 0, top + 2.4, frame)
    e.box(f"{prefix}_machine", 3.2, 2.5, 2.9, -4.5, 0, top + 2.6, dark)
    if blocks:
        for i in range(5):
            m = conc if i % 2 == 0 else conc2
            e.box(f"{prefix}_block{i}", 0.72, 2.7, 4.6, -12.6 + i * 0.82, 0, top + 0.1, m)
    # tie bars
    e.tube(f"{prefix}_tie1", [(0, 0, top + 9), (jib * 0.55, 0, top + 3.8)], 0.07, dark)
    e.tube(f"{prefix}_tie2", [(0, 0, top + 9), (jib + 0.6, 0, top + 3.4)], 0.07, dark)
    e.tube(f"{prefix}_tie3", [(0, 0, top + 9), (-12.8, 0, top + 3.6)], 0.07, dark)
    # trolley + cable + hook + beam load (beam along Y)
    e.box(f"{prefix}_trolley", 1.1, 1.7, 0.6, load_x, 0, top + 1.0, dark)
    cable_top = top + 0.7
    cable_len = cable_top - (load_z + 1.2)
    e.cyl(f"{prefix}_cable", 0.04, cable_len, load_x, 0, load_z + 1.2 + cable_len / 2, dark, segs=8)
    e.box(f"{prefix}_hook", 0.55, 0.45, 0.9, load_x, 0, load_z + 0.75, dark)
    e.box(f"{prefix}_beam_ft", 0.55, 13, 0.2, load_x, 0, load_z + 0.2, steel)
    e.box(f"{prefix}_beam_web", 0.18, 13, 0.75, load_x, 0, load_z - 0.28, steel)
    e.box(f"{prefix}_beam_fb", 0.55, 13, 0.2, load_x, 0, load_z - 0.75, steel)


def ground(e, name, sx, sy, color=GROUND):
    e.box(name, sx, sy, 1, 0, 0, -0.5, mat(f"{name}_m", color, rough=1.0))


def barriers(e, prefix, xs, y):
    for i, x in enumerate(xs):
        m = mat(f"{prefix}_bar{i}_m", ORANGE if i % 2 == 0 else WHITE, rough=0.8)
        e.box(f"{prefix}_bar{i}", 3.4, 0.5, 1.1, x, y, 0.55, m)


def building(e, prefix, ox, oy, w=30, d=22, floors=8, fh=4.2):
    conc = mat(f"{prefix}_conc", CONCRETE, rough=0.95)
    conc2 = mat(f"{prefix}_conc2", CONCRETE2, rough=0.95)
    H = floors * fh
    for i, cx in enumerate([-w / 2, -w / 6, w / 6, w / 2]):
        for j, cy in enumerate([-d / 2, d / 2]):
            e.box(f"{prefix}_col{i}_{j}", 0.9, 0.9, H, ox + cx, oy + cy, H / 2, conc)
    for f in range(floors + 1):
        e.box(f"{prefix}_slab{f}", w + 1.5, d + 1.5, 0.45, ox, oy, f * fh + 0.2, conc2)
    # rebar sticks on top
    for i, cx in enumerate([-w / 2, -w / 6, w / 6, w / 2]):
        e.cyl(f"{prefix}_rebar{i}", 0.06, 3.2, ox + cx, oy - d / 2, H + 1.6, mat(f"{prefix}_rebarm", STEEL, rough=0.6, metal=0.5), segs=6)


def skyline(e, prefix, y=52):
    heights = [26, 38, 20, 44, 30, 52, 24, 36, 28]
    for i, h in enumerate(heights):
        x = -64 + i * 16
        e.box(f"{prefix}_sky{i}", 12, 10, h, x, y, h / 2, mat(f"{prefix}_sky{i}_m", SKYLINE, rough=1.0))


def write(name, lines):
    path = OUT / f"{name}.sculta"
    path.write_text("\n".join(lines) + "\n")
    print(f"{name}: {len(lines)} parts")


# --- set-crane-hero ---
e = Emitter()
ground(e, "ground", 130, 90)
crane(e, "hero", YELLOW, jib=34, blocks=True, load_x=22, load_z=15)
building(e, "bld", 6, 26, floors=7)
barriers(e, "site", [-24, -16, 16, 24], -18)
write("set-crane-hero", e.lines)

# --- set-crane-rival ---
e = Emitter()
ground(e, "ground", 140, 90)
crane(e, "rival", RED, jib=40, blocks=False, load_x=35, load_z=18)
building(e, "bld", -4, 28, floors=9)
barriers(e, "site", [-20, 20, 28], -18)
write("set-crane-rival", e.lines)

# --- set-site-wide ---
e = Emitter()
ground(e, "ground", 170, 120)
building(e, "bld", 0, 18, floors=8)
skyline(e, "city", y=58)
ea = Emitter(ox=-38, oy=-4, mirror=1)
crane(ea, "adi", YELLOW, jib=34, blocks=True, load_x=24, load_z=20)
er = Emitter(ox=38, oy=-4, mirror=-1)
crane(er, "rival", RED, jib=38, blocks=False, load_x=28, load_z=24)
barriers(e, "site", [-30, -20, -10, 10, 20, 30], -26)
write("set-site-wide", e.lines + ea.lines + er.lines)

# --- set-beam (truck + giant I-beam) ---
e = Emitter()
ground(e, "ground", 90, 60)
steel = mat("beam_steel", STEEL, rough=0.45, metal=0.65)
dark = mat("truck_dark", DARK, rough=0.8)
cabm = mat("truck_cab", (0.15, 0.45, 0.8), rough=0.5, metal=0.2)
e.box("truck_bed", 19, 2.7, 0.45, 1, 0, 1.45, dark)
e.box("truck_cab", 2.6, 2.5, 2.7, -10.2, 0, 2.2, cabm)
e.box("truck_glass", 0.2, 2.1, 1.1, -11.6, 0, 2.9, mat("truck_glassm", GLASS, rough=0.2, metal=0.3))
for i, wx in enumerate([-10.2, -4, 6, 8.4]):
    for j, wy in enumerate([1.35, -1.35]):
        e.cyl(f"wheel{i}_{j}", 0.58, 0.4, wx, wy, 0.58, dark, axis="y", segs=18)
# giant I-beam along X on the bed
e.box("beam_ft", 18, 0.85, 0.28, 1.5, 0, 3.15, steel)
e.box("beam_web", 18, 0.28, 1.15, 1.5, 0, 2.45, steel)
e.box("beam_fb", 18, 0.85, 0.28, 1.5, 0, 1.8, steel)
# cones + gate
for i, (cx, cy) in enumerate([(-14, 4), (-8, 4.5), (12, 4), (15, -3), (-13, -4)]):
    cx2, cy2, _ = e.p(cx, cy, 0)
    e.raw(f"cone{i} = cone(0.42, 0.06, 1.05, at=({cx2:.2f}, {cy2:.2f}, 0.52)) | {mat(f'cone{i}_m', ORANGE, rough=0.8)}")
e.box("gate_post", 0.4, 0.4, 3.4, -15, 6, 1.7, dark)
e.box("gate_arm", 7, 0.25, 0.35, -11.6, 6, 3.1, mat("gate_arm_m", RED, rough=0.7))
building(e, "bld", 10, 30, floors=6)
write("set-beam", e.lines)

# --- set-tip (rival crane alone, mast at origin) ---
e = Emitter()
ground(e, "ground", 130, 90)
crane(e, "tip", RED, jib=40, blocks=False, load_x=36, load_z=14)
barriers(e, "site", [-18, 18, 26], -20)
write("set-tip", e.lines)


# --- proof sets (macro) ---
def proof(name, coin_end=True, stack=0):
    e = Emitter()
    wood = mat("table_wood", (0.55, 0.38, 0.24), rough=0.9)
    e.box("table_top", 1.7, 0.95, 0.05, 0, 0, 0.9, wood)
    for i, (lx, ly) in enumerate([(0.78, 0.4), (0.78, -0.4), (-0.78, 0.4), (-0.78, -0.4)]):
        e.box(f"table_leg{i}", 0.06, 0.06, 0.9, lx, ly, 0.45, wood)
    # cup: shell cylinder, open top; top rim at z = 0.925 + 0.12 = 1.045
    e.raw(
        "cup = cyl(0.058, 0.12, segs=28, at=(0, 0, 0.985)) | shell(0.009)"
        f" | {mat('cup_m', (0.9, 0.25, 0.2), rough=0.4)}"
    )
    # ruler centered over cup, resting on rim
    e.box("ruler", 0.64, 0.05, 0.007, 0, 0, 1.049, mat("ruler_m", WOOD, rough=0.8))
    gold = mat("coin_m", GOLD, rough=0.3, metal=0.85)
    if coin_end:
        e.cyl("coin_end", 0.034, 0.009, 0.27, 0, 1.057, gold, segs=24)
    for i in range(stack):
        e.cyl(f"coin_back{i}", 0.034, 0.009, -0.27, 0, 1.057 + i * 0.0095, gold, segs=24)
    write(name, e.lines)


proof("set-proof-a", coin_end=True, stack=0)
proof("set-proof-b", coin_end=True, stack=1)
proof("set-proof-c", coin_end=True, stack=4)
print("done")
