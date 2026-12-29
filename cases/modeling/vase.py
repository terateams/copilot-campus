"""Blender 5.2. Run in an empty session with --background --factory-startup --python vase.py."""
import bpy
import json
import math
from pathlib import Path
from mathutils import Vector
from mathutils.geometry import interpolate_bezier

OUT = Path.cwd()
WALL = 3.0  # mm
ROUND = 1.15  # mm
STEPS = 192
# Each row is a cubic Bezier in (radius, height), in millimetres.
PROFILE = [
    [(0, 0), (13, 0), (25, 0), (35, 0)],
    [(35, 0), (38.314, 0), (41, 2.686), (41, 6)],
    [(41, 6), (41, 9), (42, 10), (44, 12)],
    [(44, 12), (58, 26), (73, 45), (73, 78)],
    [(73, 78), (73, 122), (23, 132), (23, 177)],
    [(23, 177), (23, 198), (25, 209), (29, 218)],
    [(29, 218), (30, 220), (30, 221), (30, 223)],
]
assert 0 < ROUND * 2 < WALL
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 0.001
scene.unit_settings.length_unit = "MILLIMETERS"
scene.render.engine = "CYCLES"
scene.cycles.samples = 32
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
scene.render.resolution_percentage = 100
scene.world = bpy.data.worlds.new("Studio")
scene.world.color = (0.15, 0.18, 0.21)


def material(name, color, roughness, coat=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    if not mat.use_nodes:
        mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Coat Weight"].default_value = coat
    bsdf.inputs["Coat Roughness"].default_value = 0.13
    return mat


points = []
for row, count in zip(PROFILE, [1, 8, 10, 24, 32, 20, 2]):
    samples = interpolate_bezier(*(Vector((r, 0, z)) for r, z in row), count + 1)
    points.extend(samples[1:] if points else samples)

mesh = bpy.data.meshes.new("Meridian")
mesh.from_pydata(points, [(i, i + 1) for i in range(len(points) - 1)], [])
vase = bpy.data.objects.new("Celadon | profile", mesh)
scene.collection.objects.link(vase)
mesh.materials.append(material("Celadon", (0.135, 0.426, 0.346), 0.21, 0.45))
spin = vase.modifiers.new("01 | Screw", "SCREW")
spin.axis, spin.angle = "Z", math.tau
spin.steps = spin.render_steps = STEPS
spin.use_merge_vertices = True
spin.merge_threshold = 0.001
spin.use_smooth_shade = True
spin.use_normal_flip = True
shell = vase.modifiers.new("02 | Solidify", "SOLIDIFY")
shell.thickness, shell.offset = WALL, -1
shell.use_even_offset = True
edge = vase.modifiers.new("03 | Bevel", "BEVEL")
edge.segments = 12
edge.width = ROUND
edge.limit_method = "ANGLE"
edge.angle_limit = math.radians(62)
edge.use_clamp_overlap = True


# Read one closed meridian of the evaluated Blender mesh for the WebGL preview.
def section(thickness, bevel):
    shell.thickness = thickness
    edge.show_viewport = bevel > 0
    edge.width = bevel
    depsgraph = bpy.context.evaluated_depsgraph_get()
    obj = vase.evaluated_get(depsgraph)
    result = obj.to_mesh()
    ring = {
        v.index: (v.co.x, v.co.z)
        for v in result.vertices
        if abs(v.co.y) < 0.0001 and v.co.x >= -0.0001
    }
    links = {i: [] for i in ring}
    for e in result.edges:
        i, j = e.vertices
        if i in ring and j in ring:
            links[i].append(j)
            links[j].append(i)
    first = min(ring, key=lambda k: sum(abs(x) for x in ring[k]))
    chain = [first]
    while True:
        other = [i for i in links[chain[-1]] if i not in chain]
        if not other:
            break
        chain.append(other[0])
    obj.to_mesh_clear()
    assert len(chain) == len(ring), (len(chain), len(ring))
    return [[round(x, 5) for x in ring[i]] for i in chain]


data = dict(
    controls=PROFILE,
    wall=WALL,
    radius=ROUND,
    steps=STEPS,
    profile=[[p.x, p.z] for p in points],
    thin=section(0.02, 0),
    thick=section(WALL, 0),
    sharp=section(WALL, 0.01),
    round=section(WALL, ROUND),
)
for key in ["thin", "thick", "sharp", "round"]:
    arr = data[key]
    i = max(range(len(arr)), key=lambda i: arr[i][1])
    assert 222 < arr[i][1] < 224, "Check the lip"
assert abs(data["thick"][-1][1] - WALL) < 0.01, "Check normal orientation"
assert len(data["sharp"]) == len(data["round"])
(OUT / "sections.json").write_text(json.dumps(data, separators=(",", ":")))

bpy.ops.mesh.primitive_plane_add(size=8000, location=(0, 0, -0.01))
floor = bpy.context.object
floor.name = "Studio floor"
floor.data.materials.append(material("Slate", (0.029, 0.042, 0.062), 0.54))


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


for name, xyz, width, height, energy, rgb in [
    ("Key", (-260, -170, 265), 116, 370, 1500000, (1, 0.94, 0.83)),
    ("Edge", (218, 140, 240), 90, 290, 1700000, (0.82, 0.94, 1)),
    ("Fill", (150, -220, 330), 260, 290, 650000, (0.8, 0.92, 1)),
]:
    bpy.ops.object.light_add(type="AREA", location=xyz)
    obj = bpy.context.object
    obj.name, obj.data.shape = name, "RECTANGLE"
    obj.data.size, obj.data.size_y = width, height
    obj.data.energy, obj.data.color = energy, rgb
    aim(obj, (0, 0, 110))
bpy.ops.object.camera_add(location=(335, -680, 297))
camera = scene.camera = bpy.context.object
camera.data.lens, camera.data.clip_end = 56, 15000
aim(camera, (0, 0, 108))
bpy.ops.object.select_all(action="DESELECT")
vase.select_set(True)
bpy.context.view_layer.objects.active = vase
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "FILE_BROWSER" and area.spaces.active.params:
            # Clear the previous file-browser path before distributing the .blend.
            area.spaces.active.params.directory = b"." * 128
            area.spaces.active.params.directory = b"//"
        if area.type == "VIEW_3D":
            view = area.spaces.active
            view.clip_end = 15000
            view.region_3d.view_perspective = "CAMERA"
            view.overlay.show_overlays = True
            view.overlay.show_floor = False
            view.overlay.show_extras = False
            view.overlay.show_axis_x = False
            view.overlay.show_axis_y = False
        if area.type == "PROPERTIES":
            area.spaces.active.context = "MODIFIER"
scene.render.filepath = "//hero.png"
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "celadon.blend"), compress=True)
