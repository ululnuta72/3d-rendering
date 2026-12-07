#!/usr/bin/env python3
"""Build the Blender real-scene test and save it as scene.blend.

Scene (720x1280 vertical, 24fps, frames 1-72 = 3 seconds): Adi, a
stylised big-head engineer (built from primitives in the DuniaSilidi
flat-cartoon style), stands in front of a curved concrete dam wall and
raises his right arm to point up at the dam crest while his head tilts
up to look at it. Camera does a slow push-in. One canyon ridge, a
river strip at the dam foot, sun + area light.

  - Adi: egg head (scaled sphere), dot eyes, moustache bar, blue hard
    hat (dome + brim), orange torso, white arms, dark legs/feet.
    Face features + hat are parented to the head so the head tilt
    moves them; the right hand is parented to the right arm.
  - Animation: right shoulder empty rot X 0 -> -2.36 rad (raise to
    point up-forward); head rot X 0 -> 0.35 (tilt up); camera push-in.
  - Dam: big cylinder scaled to an elliptical curved wall directly
    behind Adi (fills the narrow vertical frame), river plane at its
    foot, ground plane, one canyon ridge box.

Run headless:
    blender -b --factory-startup --python-exit-code 1 \\
        --python make_scene.py

Engine-agnostic: saves Cycles as default (32 samples, denoising on,
CPU). The workflow overrides the engine with `-E BLENDER_WORKBENCH`
for the Workbench job. Workbench reads material diffuse_color (set in
make_material), same fix as the pilot.
"""

import math
import os

import bpy

# ---------------------------------------------------------------- paths
try:
    SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
except NameError:  # __file__ undefined when run from Blender's text editor
    SCRIPT_DIR = os.getcwd()

OUT_BLEND = os.path.join(SCRIPT_DIR, "scene.blend")

# ---------------------------------------------------------------- reset
bpy.ops.wm.read_factory_settings(use_empty=True)

scene = bpy.context.scene
scene.name = "BlenderSceneTest"

# ---------------------------------------------------------------- render settings
render = scene.render
render.resolution_x = 720
render.resolution_y = 1280
render.resolution_percentage = 100
render.fps = 24
scene.frame_start = 1
scene.frame_end = 72
render.image_settings.file_format = "PNG"
render.image_settings.color_mode = "RGB"
render.film_transparent = False
render.filepath = os.path.join(SCRIPT_DIR, "renders", "frame_####")

# Cycles defaults (the workflow may override the engine with -E).
scene.render.engine = "CYCLES"
cycles = scene.cycles
cycles.device = "CPU"
cycles.samples = 32
cycles.use_denoising = True

# Workbench: use material colours (not flat grey) when that engine renders.
scene.display.shading.color_type = "MATERIAL"

# ---------------------------------------------------------------- world
world = bpy.data.worlds.new("DamWorld")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.75, 0.90, 1.0)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scene.world = world


# ---------------------------------------------------------------- helpers
def make_material(name, color, roughness=0.4):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    # Workbench "Material" colour mode reads the viewport display colour,
    # not the Principled BSDF base colour — set both or Workbench is grey.
    mat.diffuse_color = (*color, 1.0)
    return mat


SKIN = (0.98, 0.85, 0.70)
BLUE_HAT = (0.10, 0.45, 0.95)
ORANGE_VEST = (0.95, 0.45, 0.10)
WHITE = (0.95, 0.95, 0.95)
DARK = (0.15, 0.15, 0.18)
BROWN = (0.25, 0.15, 0.10)
GREY_WALL = (0.55, 0.55, 0.58)
BLUE_WATER = (0.15, 0.40, 0.75)
GROUND = (0.55, 0.50, 0.45)
ROCK = (0.45, 0.38, 0.32)


def add_sphere(name, radius, location, scale=(1, 1, 1), mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=radius, location=location)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    if mat is not None:
        o.data.materials.append(mat)
    return o


def add_cube(name, size, location, scale=(1, 1, 1), mat=None):
    bpy.ops.mesh.primitive_cube_add(size=size, location=location)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    if mat is not None:
        o.data.materials.append(mat)
    return o


def add_cylinder(name, radius, depth, location, scale=(1, 1, 1), mat=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=depth,
                                        location=location)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    if mat is not None:
        o.data.materials.append(mat)
    return o


def parent_keep(child, parent):
    bpy.context.view_layer.update()
    child.parent = parent
    child.matrix_parent_inverse = parent.matrix_world.inverted()


# ---------------------------------------------------------------- ground + environment
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
ground = bpy.context.active_object
ground.name = "Ground"
ground.data.materials.append(make_material("GroundMat", GROUND, 0.95))

# Curved dam wall: big cylinder squashed to an elliptical wall directly
# behind Adi (along the camera axis), so it fills the narrow vertical frame.
dam = add_cylinder("DamWall", 9.0, 7.0, (0, 7.0, 3.5), scale=(1, 0.22, 1),
                   mat=make_material("DamMat", GREY_WALL, 0.9))

# River strip at the dam foot.
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 4.5, 0.06))
water = bpy.context.active_object
water.name = "River"
water.scale = (1.0, 0.5, 1.0)
water.data.materials.append(make_material("WaterMat", BLUE_WATER, 0.25))

# One canyon ridge on the left background for depth.
ridge = add_cube("CanyonRidge", 1.0, (-9.0, 6.0, 2.5), scale=(3.0, 3.0, 6.0),
                 mat=make_material("RockMat", ROCK, 0.95))

# ---------------------------------------------------------------- Adi (faces -Y, toward the camera)
skin_mat = make_material("SkinMat", SKIN, 0.5)
hat_mat = make_material("HatMat", BLUE_HAT, 0.35)
vest_mat = make_material("VestMat", ORANGE_VEST, 0.5)
shirt_mat = make_material("ShirtMat", WHITE, 0.6)
dark_mat = make_material("DarkMat", DARK, 0.6)
brown_mat = make_material("BrownMat", BROWN, 0.6)

# Head: big egg (no neck — DuniaSilidi look, sinks into the torso).
head = add_sphere("AdiHead", 0.62, (0, 0, 1.85), scale=(1.0, 0.9, 1.15),
                  mat=skin_mat)

# Dot eyes on the -Y face.
eye_l = add_sphere("EyeL", 0.06, (-0.20, -0.53, 2.02), mat=dark_mat)
eye_r = add_sphere("EyeR", 0.06, (0.20, -0.53, 2.02), mat=dark_mat)
# Moustache bar under the eyes.
moustache = add_cube("Moustache", 1.0, (0, -0.55, 1.78),
                     scale=(0.36, 0.09, 0.07), mat=brown_mat)
# Hard hat: dome + brim.
hat_dome = add_sphere("HardHat", 0.62, (0, 0, 2.38), scale=(1.05, 0.95, 0.5),
                      mat=hat_mat)
hat_brim = add_cylinder("HatBrim", 0.68, 0.06, (0, 0, 2.30), mat=hat_mat)

for child in (eye_l, eye_r, moustache, hat_dome, hat_brim):
    parent_keep(child, head)

# Torso: orange vest cylinder.
torso = add_cylinder("AdiTorso", 0.42, 0.95, (0, 0, 0.95), mat=vest_mat)
# Legs + feet.
leg_l = add_cylinder("LegL", 0.13, 0.5, (0.20, 0, 0.25), mat=dark_mat)
leg_r = add_cylinder("LegR", 0.13, 0.5, (-0.20, 0, 0.25), mat=dark_mat)
foot_l = add_sphere("FootL", 0.16, (0.20, -0.05, 0.03), scale=(1.4, 0.8, 0.5),
                    mat=dark_mat)
foot_r = add_sphere("FootR", 0.16, (-0.20, -0.05, 0.03), scale=(1.4, 0.8, 0.5),
                    mat=dark_mat)

# Left arm: static, hanging (Adi's left = +X, he faces -Y).
arm_l = add_cylinder("ArmL", 0.085, 0.8, (0.5, 0, 0.95), mat=shirt_mat)
hand_l = add_sphere("HandL", 0.10, (0.5, 0, 0.52), mat=skin_mat)
parent_keep(hand_l, arm_l)

# Right arm: pivot empty at the shoulder so rotation raises the arm.
shoulder_r = bpy.data.objects.new("ShoulderR", None)
shoulder_r.empty_display_type = "PLAIN_AXES"
scene.collection.objects.link(shoulder_r)
shoulder_r.location = (-0.5, 0, 1.35)
arm_r = add_cylinder("ArmR", 0.085, 0.8, (-0.5, 0, 0.95), mat=shirt_mat)
parent_keep(arm_r, shoulder_r)
hand_r = add_sphere("HandR", 0.10, (-0.5, 0, 0.52), mat=skin_mat)
parent_keep(hand_r, arm_r)

# ---------------------------------------------------------------- animation (72 frames = 3s)
# Right arm raises to point up-forward at the dam crest.
shoulder_r.rotation_euler = (0, 0, 0)
shoulder_r.keyframe_insert(data_path="rotation_euler", frame=1, index=0)
shoulder_r.rotation_euler = (-1.6, 0, 0)
shoulder_r.keyframe_insert(data_path="rotation_euler", frame=36, index=0)
shoulder_r.rotation_euler = (-2.36, 0, 0)
shoulder_r.keyframe_insert(data_path="rotation_euler", frame=48, index=0)
shoulder_r.keyframe_insert(data_path="rotation_euler", frame=72, index=0)

# Head tilts up to look at the dam crest.
head.rotation_euler = (0, 0, 0)
head.keyframe_insert(data_path="rotation_euler", frame=1, index=0)
head.rotation_euler = (0.35, 0, 0)
head.keyframe_insert(data_path="rotation_euler", frame=48, index=0)
head.keyframe_insert(data_path="rotation_euler", frame=72, index=0)

# ---------------------------------------------------------------- lights (Cycles)
sun_data = bpy.data.lights.new("Sun", type="SUN")
sun_data.energy = 2.5
sun = bpy.data.objects.new("Sun", sun_data)
scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(50), 0, math.radians(30))

area_data = bpy.data.lights.new("AreaFill", type="AREA")
area_data.energy = 600.0
area_data.shape = "DISK"
area_data.size = 3.0
area = bpy.data.objects.new("AreaFill", area_data)
scene.collection.objects.link(area)
area.location = (4.0, -5.0, 5.0)
area.rotation_euler = (math.radians(60), 0, math.radians(35))

# ---------------------------------------------------------------- camera (slow push-in, Track-To Adi's head)
target = bpy.data.objects.new("CamTarget", None)
target.empty_display_type = "PLAIN_AXES"
scene.collection.objects.link(target)
target.location = (0, 0, 1.6)

cam_data = bpy.data.cameras.new("SceneCam")
cam_data.lens = 50
cam = bpy.data.objects.new("SceneCam", cam_data)
scene.collection.objects.link(cam)
cam.location = (0.6, -6.0, 2.5)
cam.keyframe_insert(data_path="location", frame=1)
cam.location = (0.5, -5.2, 2.4)
cam.keyframe_insert(data_path="location", frame=72)
track = cam.constraints.new(type="TRACK_TO")
track.target = target
track.track_axis = "TRACK_NEGATIVE_Z"
track.up_axis = "UP_Y"
scene.camera = cam

# ---------------------------------------------------------------- save
bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
print(f"SCENE_SAVED {OUT_BLEND}")
print(f"OBJECTS {[o.name for o in scene.objects]}")
print(f"RES {render.resolution_x}x{render.resolution_y} FPS {render.fps} "
      f"FRAMES {scene.frame_start}-{scene.frame_end} ENGINE {render.engine}")
