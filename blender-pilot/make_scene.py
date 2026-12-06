#!/usr/bin/env python3
"""Build the Blender pilot scene and save it as scene.blend.

Scene (720x1280 vertical, 24fps, frames 1-48 = 2 seconds):
  - ground plane (light grey)
  - red cube spinning 360 deg around Z (centre)
  - blue sphere bouncing (right side)
  - sun light + area light (Cycles) ; Workbench uses its own studio lights
  - camera on a Track-To constraint looking at the cube

Run headless:
    blender -b --factory-startup --python-expr "import sys" \
        --python make_scene.py --python-exit-code 1

The script is engine-agnostic: it saves Cycles as the default engine
(32 samples, denoising on, CPU). The workflow overrides the engine with
`-E BLENDER_WORKBENCH` for the Workbench job.
"""

import math
import os
import sys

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
scene.name = "BlenderPilot"

# ---------------------------------------------------------------- render settings
render = scene.render
render.resolution_x = 720
render.resolution_y = 1280
render.resolution_percentage = 100
render.fps = 24
scene.frame_start = 1
scene.frame_end = 48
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
world = bpy.data.worlds.new("PilotWorld")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.60, 0.65, 1.0)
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


# ---------------------------------------------------------------- ground
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
ground = bpy.context.active_object
ground.name = "Ground"
ground.data.materials.append(make_material("GroundMat", (0.72, 0.72, 0.76), 0.95))

# ---------------------------------------------------------------- spinning cube
bpy.ops.mesh.primitive_cube_add(size=2.0, location=(0, 0, 1.0))
cube = bpy.context.active_object
cube.name = "SpinningCube"
cube.data.materials.append(make_material("CubeMat", (0.85, 0.12, 0.12), 0.35))
cube.rotation_euler = (0, 0, 0)
cube.keyframe_insert(data_path="rotation_euler", frame=1, index=2)
cube.rotation_euler = (0, 0, 2 * math.pi)
cube.keyframe_insert(data_path="rotation_euler", frame=48, index=2)

# ---------------------------------------------------------------- bouncing sphere
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(3.2, 0.5, 1.0))
sphere = bpy.context.active_object
sphere.name = "BouncingSphere"
sphere.data.materials.append(make_material("SphereMat", (0.10, 0.30, 0.90), 0.30))
for frame, z in ((1, 1.0), (12, 3.4), (24, 1.0), (36, 3.4), (48, 1.0)):
    sphere.location = (3.2, 0.5, z)
    sphere.keyframe_insert(data_path="location", frame=frame, index=2)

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
area.location = (5.0, -4.0, 6.0)
area.rotation_euler = (math.radians(60), 0, math.radians(35))

# ---------------------------------------------------------------- camera
target = bpy.data.objects.new("CamTarget", None)
target.empty_display_type = "PLAIN_AXES"
scene.collection.objects.link(target)
target.location = (0.5, 0, 1.2)

cam_data = bpy.data.cameras.new("PilotCam")
cam_data.lens = 50
cam = bpy.data.objects.new("PilotCam", cam_data)
scene.collection.objects.link(cam)
cam.location = (8.5, -9.0, 5.8)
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
