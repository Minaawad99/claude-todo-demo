"""Exploded EAS (acousto-magnetic) gate pedestal, two looks.
python gate.py A out_dir   -> sketch look: matte paper-toned shading + ink outlines, transparent background
python gate.py B out_dir   -> real look: glossy plastic, copper, PCB, red LED, dark showroom
Writes render_<look>.png and anchors_<look>.json (pixel positions for the labels)."""
import bpy, bmesh, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
LOOK, OUT = sys.argv[-2], sys.argv[-1]
A = LOOK == "A"
C = LOOK == "C"   # real materials on our paper: transparent film, shadow-catcher floor
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- materials ----------
def mat(name, color, rough=.5, metal=0., emit=None, estr=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = 1. if A else rough
    b.inputs["Metallic"].default_value = 0. if A else metal
    if A: b.inputs["Specular IOR Level"].default_value = .15
    if name == 'floor': b.inputs['Specular IOR Level'].default_value = .25
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = estr
    return m
srgb = lambda h: tuple(((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))
M = {
 "shell":  mat("shell", srgb("f4f1ea") if A else (srgb("2b2d31") if C else srgb("f2f2ef")), .3),
 "shellB": mat("shellB", srgb("e4ddcd") if A else (srgb("232529") if C else srgb("dcdcd8")), .35),
 "copper": mat("copper", srgb("a9612f") if A else (.95, .5, .28), .28, 1.),
 "base":   mat("base", srgb("8d8a84") if A else (.06, .06, .065), .35, .6),
 "pcb":    mat("pcb", srgb("3d7a4e") if A else (.02, .22, .07), .45),
 "chip":   mat("chip", srgb("3a3630") if A else (.015, .015, .015), .4),
 "cap":    mat("cap", srgb("5b7fa6") if A else (.05, .12, .35), .3),
 "gold":   mat("gold", srgb("d9b45a") if A else (1, .75, .3), .2, 1.),
 "led":    mat("led", srgb("d9483b"), .3, emit=(1, .08, .05), estr=0 if A else 1.6),
 "spk":    mat("spk", srgb("4a4640") if A else (.03, .03, .03), .6),
 "spkC":   mat("spkC", srgb("9c958a") if A else (.25, .25, .25), .5, .8),
 "floor":  mat("floor", (.008, .008, .01), .5),
}

# ---------- helpers ----------
def rrect(w, h, r, cx=0, cy=0, n=10):
    pts = []
    for (sx, sy, a0) in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ox, oy = cx + sx * (w / 2 - r), cy + sy * (h / 2 - r)
        for k in range(n + 1):
            a = math.radians(a0 + 90 * k / n); pts.append((ox + r * math.cos(a), oy + r * math.sin(a)))
    return pts
def curve_obj(name, loops, extrude, bevel, material, y, fill="BOTH", cyclic=True):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "2D" if fill else "3D"
    if fill: cu.fill_mode = fill
    cu.extrude, cu.bevel_depth, cu.bevel_resolution = extrude, bevel, 3
    for lp in loops:
        sp = cu.splines.new("POLY"); sp.points.add(len(lp) - 1)
        for p, (x, yy, *z) in zip(sp.points, lp): p.co = (x, yy, z[0] if z else 0, 1)
        sp.use_cyclic_u = cyclic
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o)
    o.rotation_euler = (math.radians(90), 0, 0); o.location = (0, y, 0)
    o.data.materials.append(material); return o
def box(name, size, loc, material, bev=.004):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev:
        m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def cyl(name, r, d, loc, material, rot=(0, 0, 0), v=32):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=v)
    o = bpy.context.object; o.name = name; o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o

# ---------- the pedestal (real proportions: ~1.55 m tall, 0.40 m wide, 5 cm thick) ----------
W, H, BH = .40, 1.55, .10
outer = rrect(W, H - BH, .12, 0, BH + (H - BH) / 2)
win_hi = rrect(.25, .56, .085, 0, BH + .95)
win_lo = rrect(.25, .50, .085, 0, BH + .36)
EXP = .62                                            # explode distance along the thickness axis (y)
front = curve_obj("front_shell", [outer, win_hi, win_lo], .011, .006, M["shell"], -EXP)
back  = curve_obj("back_shell",  [outer, win_hi, win_lo], .011, .006, M["shellB"], EXP)
# copper coil: 7 turns following the middle of the frame bar, stacked in depth
mid = rrect(W - .07, H - BH - .07, .09, 0, BH + (H - BH) / 2, 14)
coil = []
for t in range(9):
    z = (t - 4) * .0065
    coil.append(curve_obj(f"coil{t}", [[(x, y, z) for x, y in mid]], 0, .0032, M["copper"], 0, fill=None))
# base housing (stays put), the electronics board pulled out forward/down, LED + speaker pulled up
base = box("base", (.46, .16, BH), (0, 0, BH / 2), M["base"], .01)
pcbz, pcby = .14, -.50
pcb = box("pcb", (.30, .18, .004), (-.42, pcby, pcbz), M["pcb"], .001)
pcb.rotation_euler = (math.radians(30), 0, math.radians(-45))
parts = []
import random; random.seed(3)
for (x, y, sx, sy) in ((-.08, 0, .05, .035), (.03, .015, .03, .03), (.1, -.02, .025, .02), (-.12, -.03, .018, .018)):
    parts.append(box("chip", (sx, sy, .006), (x, y, .005), M["chip"], .0008))
for k in range(6):
    parts.append(cyl("cap", .007, .016, (.12 - k * .045, .04, .011), M["cap"], v=16))
parts.append(box("conn", (.05, .012, .012), (-.13, .045, .008), M["gold"], .001))
bpy.context.view_layer.update()
for p in parts:  # parts were placed in board space; move them onto the tilted board
    p.matrix_world = pcb.matrix_world @ p.matrix_world
top = BH + (H - BH)
led = box("led", (.30, .016, .026), (0, -.06, top + .16), M["led"], .004)
spk = cyl("speaker", .065, .03, (.18, -.06, top + .32), M["spk"], rot=(math.radians(90), 0, 0))
cone = cyl("cone", .045, .006, (.18, -.077, top + .32), M["spkC"], rot=(math.radians(90), 0, 0))

# ---------- camera ----------
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam)
cam.data.lens = 54
target = Vector((0.06, 0.0, .78))
cam.location = Vector((-3.05, -3.15, 1.95))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
sc.camera = cam
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920

# ---------- light / world / render ----------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 28 if A else (32 if C else 96); sc.cycles.use_denoising = True
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]
def light(name, kind, loc, energy, size=1., color=(1, 1, 1)):
    l = bpy.data.objects.new(name, bpy.data.lights.new(name, kind)); sc.collection.objects.link(l)
    l.location = loc; l.data.energy = energy; l.data.color = color
    if kind == "AREA": l.data.size = size
    l.rotation_euler = (target - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
if A:
    bg.inputs["Color"].default_value = (1, .97, .9, 1); bg.inputs["Strength"].default_value = .32
    light("key", "AREA", (-3.2, 0.8, 3.0), 1100, 2)
    light("fill", "AREA", (-1.0, -3.2, 1.0), 160, 3)
    sc.render.film_transparent = True
    sc.render.use_freestyle = True; sc.render.line_thickness_mode = "ABSOLUTE"; sc.render.line_thickness = 2.4 * sc.render.resolution_x / 1080
    ls = sc.view_layers[0].freestyle_settings.linesets[0]
    ls.select_by_visibility = True; ls.select_silhouette = ls.select_border = ls.select_crease = True
    nol = bpy.data.collections.new('nolines'); sc.collection.children.link(nol)
    for o in coil: sc.collection.objects.unlink(o); nol.objects.link(o)
    ls.select_by_collection = True; ls.collection = nol; ls.collection_negation = 'EXCLUSIVE'
    ls.linestyle = ls.linestyle or bpy.data.linestyles.new('ink'); ls.linestyle.color = (.16, .12, .08)
    sc.view_settings.view_transform = "Standard"
elif C:
    bg.inputs["Color"].default_value = (.05, .05, .06, 1); bg.inputs["Strength"].default_value = 1   # dark world = contrasty reflections, film is transparent anyway
    light("key", "AREA", (-2.4, -2.0, 3.2), 260, 2.2, (1, .97, .92))
    light("rim", "AREA", (1.8, 2.0, 2.4), 260, 1.5)
    light("fill", "AREA", (-1.2, -3.4, 1.4), 50, 2)
    l = light("pcbspot", "SPOT", (-1.4, -1.9, 1.4), 100); l.data.spot_size = math.radians(25); l.rotation_euler = (Vector((-.42, -.5, .05)) - l.location).to_track_quat("-Z", "Y").to_euler()
    light("redglow", "POINT", (0, -.15, top + .1), 8, color=(1, .1, .05))
    bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, -.0005)); fl = bpy.context.object; fl.is_shadow_catcher = True
    sc.render.film_transparent = True
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
else:
    bg.inputs["Color"].default_value = (.01, .012, .016, 1); bg.inputs["Strength"].default_value = 1
    light("key", "SPOT", (-2.2, -2.2, 3.4), 900, color=(1, .96, .92)).data.spot_size = math.radians(40)
    light("rim", "AREA", (1.8, 2.0, 2.4), 900, 1.5, (.75, .85, 1))
    light("fill", "AREA", (-1.2, -3.4, 1.4), 90, 2)
    l = light("pcbspot", "SPOT", (-1.4, -1.9, 1.4), 120); l.data.spot_size = math.radians(25); l.rotation_euler = (Vector((-.42, -.5, .05)) - l.location).to_track_quat("-Z", "Y").to_euler()
    red = light("redglow", "POINT", (0, -.15, top + .1), 25, color=(1, .1, .05))
    bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, -.0005)); fl = bpy.context.object
    fl.data.materials.append(M["floor"])
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
    sc.render.film_transparent = False
sc.render.filepath = os.path.join(OUT, f"render_{LOOK}.png")
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
bpy.context.view_layer.update()

def px(v):
    c = world_to_camera_view(sc, cam, v); return [round(c.x * 1080), round((1 - c.y) * 1920)]
anchors = {
 "front_shell": px(Vector((-.12, -EXP - .012, BH + 1.32))),
 "coil":        px(Vector((W / 2 - .035, 0, BH + .70))),
 "back_shell":  px(Vector((W / 2, EXP, BH + .80))),
 "pcb":         px(pcb.matrix_world @ Vector((-.12, -.05, .006))),
 "led":         px(Vector((-.12, -.06, top + .16))),
 "speaker":     px(Vector((.18, -.09, top + .32))),
 "base":        px(Vector((-.2, -.08, BH * .6))),
 "coil_dir": px(Vector((-W / 2 + .035, 0, BH + 1.1))),
}
json.dump(anchors, open(os.path.join(OUT, f"anchors_{LOOK}.json"), "w"), indent=1)
bpy.ops.render.render(write_still=True)
print("done", anchors)
