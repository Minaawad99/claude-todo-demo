"""Shot 1 — the gate comes apart, piece by piece (script lines 5–9).

A black acousto-magnetic pedestal built to the real shape (refs/): a thin rectangular frame 1.55 m × 0.40 m,
a double crossbar, an electronics box at the foot and a light bar on top. Inside: two shell halves around a
figure-8 copper coil (upper and lower loop), the board in the foot box, the alarm light and buzzer in the top bar.

Beats (30 fps):  1–30 whole gate · 31–66 front shell off · 67–102 back shell off, coil glows
                 103–138 foot box opens, board comes out · 139–174 light + buzzer rise · 175–190 hold
Render:  python gate_anim.py <out_dir> [--preview] [--frames a-b] [--still N]
Writes frames/####.png (transparent, shadow on a catcher) and anchors.json (label points per frame)."""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
OUT = argv[0]; PREVIEW = "--preview" in argv
FR = next((argv[i + 1] for i, a in enumerate(argv) if a == "--frames"), None)
STILL = next((int(argv[i + 1]) for i, a in enumerate(argv) if a == "--still"), None)
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 190

# ---------------- materials ----------------
def lin(h): return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))
def mat(name, color, rough=.4, metal=0., coat=0., emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = 0
    return m
M = dict(
    shell=mat("shell", lin("26282c"), .32, coat=.25),          # black ABS, light satin coat
    shellIn=mat("shellIn", lin("1c1d20"), .55),                 # inner face, groove for the coil
    copper=mat("copper", (.80, .36, .17), .26, 1., emit=(1, .45, .2)),
    box=mat("box", lin("2a2c30"), .45),
    lid=mat("lid", lin("2a2c30"), .55),
    pcb=mat("pcb", (.03, .24, .09), .45),
    chip=mat("chip", (.015, .015, .015), .35),
    cap=mat("cap", (.05, .12, .35), .3),
    alu=mat("alu", (.75, .75, .76), .25, 1.),
    gold=mat("gold", (1, .76, .34), .2, 1.),
    lens=mat("lens", (.6, .0, .0), .2, emit=(1, .0, .0)),
    buzz=mat("buzz", lin("151515"), .5),
    grill=mat("grill", (.5, .5, .5), .35, .9),
    wire=mat("wire", (.6, .05, .04), .5),
)

# ---------------- helpers ----------------
def poly_rrect(w, h, r, cx=0., cy=0., n=6):
    pts = []
    for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ox, oy = cx + sx * (w / 2 - r), cy + sy * (h / 2 - r)
        for k in range(n + 1):
            a = math.radians(a0 + 90 * k / n); pts.append((ox + r * math.cos(a), oy + r * math.sin(a)))
    return pts
def link(o): sc.collection.objects.link(o); return o
def plate(name, loops, half_t, bevel, material):
    """A flat panel with holes, standing upright (local XY → world XZ, thickness along Y)."""
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution = half_t, bevel, 3
    for lp in loops:
        sp = cu.splines.new("POLY"); sp.points.add(len(lp) - 1)
        for p, (x, y) in zip(sp.points, lp): p.co = (x, y, 0, 1)
        sp.use_cyclic_u = True
    o = link(bpy.data.objects.new(name, cu)); o.rotation_euler = (math.radians(90), 0, 0)
    o.data.materials.append(material); return o
def tube(name, pts, r, material, cyclic=True):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"; cu.bevel_depth, cu.bevel_resolution = r, 2
    sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
    for p, c in zip(sp.points, pts): p.co = (*c, 1)
    sp.use_cyclic_u = cyclic
    o = link(bpy.data.objects.new(name, cu)); o.data.materials.append(material); return o
def box(name, size, loc, material, bev=.003):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def cyl(name, r, d, loc, material, rot=(0, 0, 0), v=40):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=v)
    o = bpy.context.object; o.name = name; o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def empty(name, loc=(0, 0, 0)):
    e = link(bpy.data.objects.new(name, None)); e.location = loc; return e
def parent(child, par):
    bpy.context.view_layer.update(); mw = child.matrix_world.copy(); child.parent = par
    child.matrix_parent_inverse = par.matrix_world.inverted(); child.matrix_world = mw

# ---------------- the pedestal (real shape) ----------------
W, H, T = .40, 1.55, .022          # frame outer size and each shell half's thickness (panel 2 × 22 mm)
BAR = .045                          # frame bar width
XB1, XB2 = .74, .84                 # the double crossbar (height of the two rails)
outer = poly_rrect(W, H, .035, 0, H / 2)
inner_w = W - 2 * BAR
w_top = poly_rrect(inner_w, H - BAR - (XB2 + BAR / 2), .02, 0, (XB2 + BAR / 2 + H - BAR) / 2)
w_mid = poly_rrect(inner_w, XB2 - XB1 - BAR, .008, 0, (XB1 + XB2) / 2)
w_low = poly_rrect(inner_w, XB1 - BAR / 2 - .20, .02, 0, (XB1 - BAR / 2 + .20) / 2)   # foot box covers the bottom 0.20

front = plate("front_shell", [outer, w_top, w_mid, w_low], T / 2, .004, M["shell"])
back = plate("back_shell", [outer, w_top, w_mid, w_low], T / 2, .004, M["shell"])
front.data.materials.append(M["shellIn"]); back.data.materials.append(M["shellIn"])
FY, BY = -T / 2 - .0015, T / 2 + .0015         # assembled positions: the coil sits in the seam between them
front.location.y, back.location.y = FY, BY

# figure-8 coil: an upper loop and a lower loop wound in the frame's groove, 8 turns each
coil = empty("coil", (0, 0, 0)); turns = []
cx_w = W - BAR                                    # groove follows the middle of the bars
def loop_pts(y0, y1):
    return [(x, 0, y) for x, y in poly_rrect(cx_w, y1 - y0, .03, 0, (y0 + y1) / 2, 8)]
upper, lower = loop_pts(XB2, H - BAR / 2), loop_pts(.175, XB1)   # loops ride inside the bars, never across a window
for L, pts in (("u", upper), ("l", lower)):
    for t in range(8):
        dy = (t - 3.5) * .0034
        o = tube(f"coil_{L}{t}", [(x * (1 - t * .006), dy, z) for x, _, z in pts], .0013, M["copper"]); parent(o, coil)
lead = tube("coil_lead", [(-.03, 0, .22), (-.03, 0, .16), (0, -.02, .12)], .002, M["wire"], cyclic=False); parent(lead, coil)

# foot box (electronics housing) with a lid, the board inside
FOOT = empty("foot", (0, 0, 0))
fb = box("foot_box", (.30, .17, .19), (0, 0, .095), M["box"], .008); parent(fb, FOOT)
for k in range(7):
    v = box(f"vent{k}", (.008, .002, .06), (-.075 + k * .025, -.0855, .10), M["shellIn"], .001); parent(v, FOOT)
lid = box("foot_lid", (.302, .172, .012), (0, 0, .196), M["lid"], .004)
pcb = box("pcb", (.24, .13, .0035), (0, 0, .12), M["pcb"], .001)
parts = []
for x, y, sx, sy in ((-.06, .01, .045, .035), (.04, .02, .028, .028), (.09, -.03, .022, .018), (-.09, -.035, .02, .016)):
    parts.append(box("chip", (sx, sy, .005), (x, y, .1243), M["chip"], .0008))
for k in range(5):
    parts.append(cyl("cap", .0065, .015, (.10 - k * .04, .05, .1293), M["cap"], v=20))
parts.append(box("transformer", (.04, .035, .03), (-.02, -.035, .137), M["alu"], .002))
parts.append(box("conn", (.045, .012, .012), (-.085, .055, .128), M["gold"], .001))
for p in parts: parent(p, pcb)

# top bar: alarm light (red lens) and buzzer
top = H - BAR / 2
led = box("led", (.16, .016, .022), (0, -.0, top), M["lens"], .006)
buzz = cyl("buzzer", .028, .02, (.12, 0, top), M["buzz"], rot=(math.radians(90), 0, 0))
grill = cyl("buzzer_grill", .02, .003, (.12, -.011, top), M["grill"], rot=(math.radians(90), 0, 0)); parent(grill, buzz)

# bake every curve into a mesh once (keeps parents/animation, saves the per-frame curve rebuild)
for o in [o for o in sc.objects if o.type == "CURVE"]:
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")

# ---------------- animation ----------------
def ease(o, prop, keys):
    for f, v in keys:
        setattr(o, prop, v); o.keyframe_insert(prop, frame=f)
    for fc in (o.animation_data.action.fcurves if hasattr(o.animation_data.action, "fcurves") else []):
        for kp in fc.keyframe_points: kp.interpolation = "BEZIER"; kp.easing = "AUTO"
X = .62
ease(front, "location", [(31, Vector((0, FY, 0))), (66, Vector((0, -X, .02)))])
ease(back, "location", [(67, Vector((0, BY, 0))), (102, Vector((0, X, .02)))])
ease(lid, "location", [(103, Vector((0, 0, 0))), (122, Vector((0, .05, .30)))])
ease(pcb, "location", [(110, Vector((0, 0, 0))), (138, Vector((-.36, -.46, .02)))])
ease(pcb, "rotation_euler", [(110, Vector((0, 0, 0))), (138, Vector((math.radians(28), 0, math.radians(-40))))])
ease(led, "location", [(139, Vector((0, 0, top))), (168, Vector((-.04, -.05, top + .20)))])
ease(buzz, "location", [(145, Vector((.12, 0, top))), (174, Vector((.16, -.05, top + .33)))])
# copper glows once the coil is bare (beat 3) — the «ear and mouth»
cb = M["copper"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
for f, v in ((86, 0), (96, .9), (114, 0)): cb.default_value = v; cb.keyframe_insert("default_value", frame=f)
lb = M["lens"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
for f, v in ((160, 0), (168, .45), (176, .12), (184, .45)): lb.default_value = v; lb.keyframe_insert("default_value", frame=f)

# ---------------- camera: slow orbit + gentle pull-back as the parts spread ----------------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); cam.data.lens = 54; sc.camera = cam
tgt = empty("tgt", (0, 0, .80)); tc = cam.constraints.new("TRACK_TO"); tc.target = tgt
tc.track_axis, tc.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
def cam_at(f, az, dist, z):
    a = math.radians(az); cam.location = (-dist * math.sin(a), -dist * math.cos(a), z); cam.keyframe_insert("location", frame=f)
cam_at(1, 30, 3.3, 1.65); cam_at(60, 38, 3.6, 1.75); cam_at(120, 46, 4.05, 1.95); cam_at(190, 50, 4.25, 2.0)
ease(tgt, "location", [(1, Vector((0, 0, .80))), (190, Vector((.02, 0, .86)))])

# ---------------- light, world, render ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 10 if PREVIEW else 32; sc.cycles.use_denoising = True
sc.render.use_persistent_data = True; sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 4
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
sc.render.resolution_x, sc.render.resolution_y = (540, 960) if PREVIEW else (1080, 1920)
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.06, .06, .07, 1)
def light(name, kind, loc, energy, size=1., color=(1, 1, 1), aim=(0, 0, .8)):
    l = link(bpy.data.objects.new(name, bpy.data.lights.new(name, kind))); l.location = loc
    l.data.energy, l.data.color = energy, color
    if kind == "AREA": l.data.size = size
    l.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
light("key", "AREA", (-2.4, -2.0, 3.2), 300, 2.2, (1, .97, .92))
light("rim", "AREA", (1.8, 2.0, 2.4), 320, 1.5, (.85, .9, 1))
light("fill", "AREA", (-1.2, -3.4, 1.4), 70, 2)
light("low", "AREA", (-.8, -1.6, .35), 40, .8, aim=(-.3, -.4, .1))
bpy.ops.mesh.primitive_plane_add(size=14); bpy.context.object.is_shadow_catcher = True
sc.render.film_transparent = True
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"

# ---------------- label anchors per frame ----------------
RX, RY = sc.render.resolution_x, sc.render.resolution_y
def px(v):
    c = world_to_camera_view(sc, cam, v); return [round(c.x * 1080), round((1 - c.y) * 1920)]
anchors = {}
for f in range(1, 191):
    sc.frame_set(f)
    anchors[f] = dict(
        front_shell=px(front.matrix_world @ Vector((W / 2 - .01, .55, 0))),
        back_shell=px(back.matrix_world @ Vector((-W / 2 + .01, 1.15, 0))),
        coil=px(Vector((W / 2 - BAR / 2, 0, 1.15))),
        pcb=px(pcb.matrix_world @ Vector((-.06, .01, .006))),
        foot=px(fb.matrix_world @ Vector((-.15, -.085, -.03))),
        led=px(led.matrix_world @ Vector((-.08, 0, 0))),
        buzzer=px(buzz.matrix_world @ Vector((0, 0, -.014))),
    )
json.dump(anchors, open(os.path.join(OUT, "anchors.json"), "w"))

frames = [STILL] if STILL else (range(*[int(x) + i for i, x in enumerate(FR.split("-"))]) if FR else range(1, 191))
for f in frames:
    fp = os.path.join(OUT, "frames", f"{f:04d}.png")
    if os.path.exists(fp) and STILL is None: continue          # resume: keep frames already rendered
    sc.frame_set(f); sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
print("rendered", len(list(frames)))
