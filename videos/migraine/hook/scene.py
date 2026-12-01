"""«الصداع النصفي» — the hook, built in Blender (bpy 5.x), 1080×1920, 30 fps, 7 s.
Run:  python scene.py -- [--frames 1,40,90] [--res 50] [--samples 32] [--out DIR]
Head: "Lee Perry-Smith" scan by Infinite Realities (CC BY 3.0), from the three.js examples.
Voice timing (voice.wav): 0.00–1.31 «لو جالك صداع نصفي دلوقتي» · 1.56–2.91 «هات كيس تلج، لفّه في فوطة» ·
3.16–3.72 «وحطّه هنا» · 3.96–5.25 «على جنب رقبتك من قدّام» · 5.40–6.24 «وهقولك ليه»."""
import bpy, bmesh, math, sys, random, os
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
def arg(name, default):
    return argv[argv.index(name) + 1] if name in argv else default
FRAMES = arg("--frames", "")
RES = int(arg("--res", "100"))
SAMPLES = int(arg("--samples", "32"))
OUT = arg("--out", os.path.join(os.path.dirname(os.path.abspath(__file__)), "frames"))
MODELS = "/tmp/claude-0/models"
FPS = 30
def F(t): return 1 + round(t * FPS)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = FPS; sc.frame_start = 1; sc.frame_end = F(7.0)

# ---------- helpers ----------
def key(obj, path, t, value=None, index=-1):
    if value is not None:
        setattr(obj, path, value) if not isinstance(value, tuple) else setattr(obj, path, value)
    obj.keyframe_insert(path, frame=F(t), index=index)
def nkey(sock, t, v):
    sock.default_value = v; sock.keyframe_insert("default_value", frame=F(t))
def link(o):
    sc.collection.objects.link(o); return o
def new_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial"); return m, nt, out
def principled(nt, **kw):
    p = nt.nodes.new("ShaderNodeBsdfPrincipled")
    for k, v in kw.items(): p.inputs[k].default_value = v
    return p
def smoothstep(e0, e1, x):
    x = max(0.0, min(1.0, (x - e0) / (e1 - e0))); return x * x * (3 - 2 * x)

# ---------- head ----------
bpy.ops.import_scene.gltf(filepath=f"{MODELS}/LeePerrySmith.glb")
head = [o for o in sc.objects if o.type == "MESH"][0]
bpy.context.view_layer.objects.active = head; head.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.shade_smooth()
bvh_obj = head
def ray(origin, target):
    o = Vector(origin); d = (Vector(target) - o).normalized()
    hit, loc, nor, _ = bvh_obj.ray_cast(o, d)
    assert hit, (origin, target)
    return loc, nor.normalized()

# skin material: scan texture + subsurface, mixed with an x-ray glass look by a neck mask and a head amount
skin, nt, out = new_mat("skin")
tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(f"{MODELS}/Map-COL.jpg")
ntex = nt.nodes.new("ShaderNodeTexImage"); ntex.image = bpy.data.images.load(f"{MODELS}/Infinite-Level_02_Tangent_SmoothUV.jpg")
ntex.image.colorspace_settings.name = "Non-Color"
uvm = nt.nodes.new("ShaderNodeMapping"); uvm.inputs["Scale"].default_value = (1, -1, 1); uvm.inputs["Location"].default_value = (0, 1, 0)
uvc = nt.nodes.new("ShaderNodeTexCoord"); nt.links.new(uvc.outputs["UV"], uvm.inputs["Vector"])
nt.links.new(uvm.outputs[0], tex.inputs["Vector"]); nt.links.new(uvm.outputs[0], ntex.inputs["Vector"])
nmap = nt.nodes.new("ShaderNodeNormalMap"); nmap.inputs["Strength"].default_value = 0.8
nt.links.new(ntex.outputs["Color"], nmap.inputs["Color"])
tint = nt.nodes.new("ShaderNodeHueSaturation"); tint.inputs["Saturation"].default_value = 1.05; tint.inputs["Value"].default_value = 1.0
nt.links.new(tex.outputs["Color"], tint.inputs["Color"])
ps = principled(nt, **{"Roughness": 0.48, "Subsurface Weight": 0.25, "Subsurface Scale": 0.08})
ps.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.2)
nt.links.new(tint.outputs["Color"], ps.inputs["Base Color"]); nt.links.new(nmap.outputs["Normal"], ps.inputs["Normal"])
# x-ray: transparent core with a cyan fresnel edge
lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.35
xr_e = nt.nodes.new("ShaderNodeEmission"); xr_e.inputs["Color"].default_value = (0.35, 0.75, 1.0, 1); xr_e.inputs["Strength"].default_value = 1.6
xr_t = nt.nodes.new("ShaderNodeBsdfTransparent")
xr = nt.nodes.new("ShaderNodeMixShader")
pw = nt.nodes.new("ShaderNodeMath"); pw.operation = "POWER"; pw.inputs[1].default_value = 1.6
nt.links.new(lw.outputs["Facing"], pw.inputs[0]); nt.links.new(pw.outputs[0], xr.inputs[0])
nt.links.new(xr_t.outputs[0], xr.inputs[1]); nt.links.new(xr_e.outputs[0], xr.inputs[2])
# mask: neck (world z below the jaw) * neckAmt, max with headAmt
geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
nt.links.new(geo.outputs["Position"], sep.inputs[0])
mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = -0.75; mr.inputs["From Max"].default_value = 0.15
mr.inputs["To Min"].default_value = 1.0; mr.inputs["To Max"].default_value = 0.0; mr.interpolation_type = "SMOOTHSTEP"
nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
neckAmt = nt.nodes.new("ShaderNodeValue"); neckAmt.label = "neckAmt"
headAmt = nt.nodes.new("ShaderNodeValue"); headAmt.label = "headAmt"
mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
nt.links.new(mr.outputs[0], mul.inputs[0]); nt.links.new(neckAmt.outputs[0], mul.inputs[1])
mx = nt.nodes.new("ShaderNodeMath"); mx.operation = "MAXIMUM"
nt.links.new(mul.outputs[0], mx.inputs[0]); nt.links.new(headAmt.outputs[0], mx.inputs[1])
fin = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(mx.outputs[0], fin.inputs[0]); nt.links.new(ps.outputs[0], fin.inputs[1]); nt.links.new(xr.outputs[0], fin.inputs[2])
nt.links.new(fin.outputs[0], out.inputs["Surface"])
head.data.materials.clear(); head.data.materials.append(skin)
for t, v in [(0, 0.0), (3.15, 0.0), (3.75, 1.0)]: nkey(neckAmt.outputs[0], t, v)
nkey(headAmt.outputs[0], 0, 0.0)

# ---------- landmarks from the scan itself ----------
SIDE = 1.0  # model's left side (+X) faces the camera
neck_pts = []
for i in range(9):
    z = -2.55 + i * (2.0 / 8)           # -2.55 .. -0.55
    p, n = ray((3.2 * SIDE, -3.2, z), (0.0, -0.15, z))
    neck_pts.append((p, n))
temple_p, temple_n = ray((5 * SIDE, -2.4, 1.75), (0.0, -0.3, 1.75))
contact_p, contact_n = neck_pts[4]     # the spot «هنا»
# pain glows in the skin itself around the temple: emission = colour(red→ice) * falloff(distance) * amount
snt = skin.node_tree
dist = snt.nodes.new("ShaderNodeVectorMath"); dist.operation = "DISTANCE"; dist.inputs[1].default_value = temple_p
snt.links.new(geo.outputs["Position"], dist.inputs[0])
fall = snt.nodes.new("ShaderNodeMapRange"); fall.inputs["From Min"].default_value = 0.0; fall.inputs["From Max"].default_value = 1.5
fall.inputs["To Min"].default_value = 1.0; fall.inputs["To Max"].default_value = 0.0; fall.interpolation_type = "SMOOTHSTEP"
snt.links.new(dist.outputs["Value"], fall.inputs["Value"])
glowAmt = snt.nodes.new("ShaderNodeValue"); glowAmt.label = "glowAmt"
gm = snt.nodes.new("ShaderNodeMath"); gm.operation = "MULTIPLY"
snt.links.new(fall.outputs[0], gm.inputs[0]); snt.links.new(glowAmt.outputs[0], gm.inputs[1])
snt.links.new(gm.outputs[0], ps.inputs["Emission Strength"])
coolMix = snt.nodes.new("ShaderNodeValue"); coolMix.label = "coolMix"
gc = snt.nodes.new("ShaderNodeMix"); gc.data_type = "RGBA"
gc.inputs["A"].default_value = (1.0, 0.03, 0.0, 1); gc.inputs["B"].default_value = (0.05, 0.45, 1.0, 1)
snt.links.new(coolMix.outputs[0], gc.inputs["Factor"]); snt.links.new(gc.outputs["Result"], ps.inputs["Emission Color"])
# tint the skin itself (deep red, later ice blue) so the colour reads on bright skin
tc_ = snt.nodes.new("ShaderNodeMix"); tc_.data_type = "RGBA"
tc_.inputs["A"].default_value = (0.42, 0.0, 0.0, 1); tc_.inputs["B"].default_value = (0.02, 0.18, 0.55, 1)
snt.links.new(coolMix.outputs[0], tc_.inputs["Factor"])
tf = snt.nodes.new("ShaderNodeMath"); tf.operation = "MULTIPLY"; tf.inputs[1].default_value = 0.4; tf.use_clamp = True
snt.links.new(gm.outputs[0], tf.inputs[0])
tm = snt.nodes.new("ShaderNodeMix"); tm.data_type = "RGBA"
snt.links.new(tf.outputs[0], tm.inputs["Factor"]); snt.links.new(tint.outputs["Color"], tm.inputs["A"]); snt.links.new(tc_.outputs["Result"], tm.inputs["B"])
snt.links.new(tm.outputs["Result"], ps.inputs["Base Color"])

# ---------- carotid artery (inside the skin) ----------
def curve_obj(name, pts, radius, mat):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"
    cu.bevel_depth = radius; cu.bevel_resolution = 6; cu.use_fill_caps = True
    sp = cu.splines.new("NURBS"); sp.points.add(len(pts) - 1)
    for k, p in enumerate(pts): sp.points[k].co = (*p, 1)
    sp.use_endpoint_u = True; sp.order_u = 4; sp.resolution_u = 24
    o = link(bpy.data.objects.new(name, cu)); cu.materials.append(mat); return o
def artery_mat(name, zmin, zmax):
    m, nt, out = new_mat(name)
    tc = nt.nodes.new("ShaderNodeNewGeometry"); sep0 = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Position"], sep0.inputs[0])
    sep = nt.nodes.new("ShaderNodeMapRange"); sep.inputs["From Min"].default_value = zmin; sep.inputs["From Max"].default_value = zmax
    nt.links.new(sep0.outputs["Z"], sep.inputs["Value"]); sep.outputs[0].name
    wave = nt.nodes.new("ShaderNodeValue"); wave.label = "wave"
    sub = nt.nodes.new("ShaderNodeMath"); sub.operation = "SUBTRACT"
    nt.links.new(wave.outputs[0], sub.inputs[0]); nt.links.new(sep.outputs[0], sub.inputs[1])
    mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = -0.04; mr.inputs["From Max"].default_value = 0.08
    mr.interpolation_type = "SMOOTHSTEP"; nt.links.new(sub.outputs[0], mr.inputs["Value"])
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
    mix.inputs["A"].default_value = (1.0, 0.03, 0.01, 1); mix.inputs["B"].default_value = (0.05, 0.5, 1.0, 1)
    nt.links.new(mr.outputs[0], mix.inputs["Factor"])
    p = principled(nt, **{"Roughness": 0.25, "Coat Weight": 0.6})
    p.inputs["Base Color"].default_value = (0.45, 0.02, 0.02, 1)
    nt.links.new(mix.outputs["Result"], p.inputs["Emission Color"])
    ab = nt.nodes.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"; nt.links.new(sub.outputs[0], ab.inputs[0])
    band = nt.nodes.new("ShaderNodeMapRange"); band.inputs["From Min"].default_value = 0.0; band.inputs["From Max"].default_value = 0.09
    band.inputs["To Min"].default_value = 5.0; band.inputs["To Max"].default_value = 0.0; band.interpolation_type = "SMOOTHSTEP"
    nt.links.new(ab.outputs[0], band.inputs["Value"])
    base = nt.nodes.new("ShaderNodeValue"); base.label = "base"
    add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"
    nt.links.new(base.outputs[0], add.inputs[0]); nt.links.new(band.outputs[0], add.inputs[1])
    nt.links.new(add.outputs[0], p.inputs["Emission Strength"])
    nt.links.new(p.outputs[0], out.inputs["Surface"])
    return m, wave, base.outputs[0]
inset = 0.30
common = [p - n * inset for p, n in neck_pts[:7]]
bif = common[-1]
internal = common + [bif + Vector((-0.18 * SIDE, 0.35, 0.45)), bif + Vector((-0.35 * SIDE, 0.55, 1.1)), bif + Vector((-0.55 * SIDE, 0.6, 1.7))]
tp_in = temple_p - temple_n * 0.12
external = [bif, bif + Vector((0.12 * SIDE, -0.15, 0.4)), Vector((bif.x + 0.25 * SIDE, bif.y + 0.05, bif.z + 1.05)),
            Vector((temple_p.x - 0.25 * SIDE, temple_p.y + 0.35, temple_p.z - 0.55)), tp_in, tp_in + Vector((-0.2 * SIDE, 0.1, 0.45))]
mA, waveA, emA = artery_mat("arteryA", internal[0].z, internal[-1].z); mB, waveB, emB = artery_mat("arteryB", bif.z, external[-1].z)
artA = curve_obj("carotid", internal, 0.105, mA)
artB = curve_obj("external", external, 0.06, mB)
for t, v in [(0, -0.1), (5.35, -0.1), (6.15, 1.1)]: nkey(waveA.outputs[0], t, v)
for t, v in [(5.45, 0.7), (6.2, 0.9), (7, 0.9)]: nkey(emA, t, v); nkey(emB, t, v)
for t, v in [(0, -0.1), (5.75, -0.1), (6.45, 1.1)]: nkey(waveB.outputs[0], t, v)
# heartbeat pulse in the artery glow
for k in range(0, 22):
    t = k * 0.34
    if t > 5.3: break
    nkey(emA, t, 0.8); nkey(emA, t + 0.08, 2.2); nkey(emB, t, 0.7); nkey(emB, t + 0.08, 1.8)

# cervical spine and windpipe for depth inside the glass neck
bone, nt, out = new_mat("bone"); b = principled(nt, **{"Roughness": 0.55}); b.inputs["Base Color"].default_value = (0.85, 0.8, 0.7, 1)
b.inputs["Emission Color"].default_value = (0.9, 0.95, 1.0, 1); b.inputs["Emission Strength"].default_value = 0.15
nt.links.new(b.outputs[0], out.inputs["Surface"])
for i in range(7):
    z = -2.6 + i * 0.38
    bpy.ops.mesh.primitive_cylinder_add(radius=0.36, depth=0.24, location=(0, 0.5, z), vertices=32)
    v = bpy.context.object; v.data.materials.append(bone)
    bv = v.modifiers.new("b", "BEVEL"); bv.width = 0.08; bv.segments = 3
    bpy.ops.object.shade_smooth()
pipe, nt, out = new_mat("trachea"); tp = principled(nt, **{"Roughness": 0.4, "Alpha": 0.55})
tp.inputs["Base Color"].default_value = (0.9, 0.6, 0.6, 1); nt.links.new(tp.outputs[0], out.inputs["Surface"])
for i in range(9):
    z = -2.5 + i * 0.2
    fp, _ = ray((0, -5, z), (0, 0, z))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.24, minor_radius=0.045, location=(0, fp.y + 0.42, z))
    bpy.context.object.data.materials.append(pipe); bpy.ops.object.shade_smooth()

# ---------- pain at the temple ----------
def decal(name, p, n, size, color, ring=False, strength=2.6):
    bpy.ops.mesh.primitive_plane_add(size=size, location=p + n * 0.03)
    o = bpy.context.object; o.name = name
    o.rotation_euler = n.to_track_quat("Z", "Y").to_euler()
    m, nt, out = new_mat(name)
    tc = nt.nodes.new("ShaderNodeTexCoord"); ln = nt.nodes.new("ShaderNodeVectorMath"); ln.operation = "LENGTH"
    nt.links.new(tc.outputs["Object"], ln.inputs[0])
    mr = nt.nodes.new("ShaderNodeFloatCurve")
    c = mr.mapping.curves[0]
    pts = [(0, 0), (0.33, 0), (0.4, 1), (0.47, 0), (1, 0)] if ring else [(0, 1), (0.2, 0.7), (0.5, 0), (1, 0)]
    while len(c.points) < len(pts): c.points.new(0.5, 0.5)
    for k, (x, y) in enumerate(pts): c.points[k].location = (x, y)
    mr.mapping.update()
    sc2 = nt.nodes.new("ShaderNodeMath"); sc2.operation = "DIVIDE"; sc2.inputs[1].default_value = size
    nt.links.new(ln.outputs["Value"], sc2.inputs[0]); nt.links.new(sc2.outputs[0], mr.inputs["Value"])
    amt = nt.nodes.new("ShaderNodeValue"); amt.label = "amt"
    m2 = nt.nodes.new("ShaderNodeMath"); m2.operation = "MULTIPLY"
    nt.links.new(mr.outputs[0], m2.inputs[0]); nt.links.new(amt.outputs[0], m2.inputs[1])
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = color; em.inputs["Strength"].default_value = strength
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(m2.outputs[0], mix.inputs[0]); nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    o.data.materials.append(m); o.visible_shadow = False
    return o, amt.outputs[0]
RED = (1.0, 0.0, 0.0, 1); ICE = (0.1, 0.55, 1.0, 1)
pain, painAmt = decal("pain", temple_p, temple_n, 2.4, RED, strength=2.2)
beats = [0.05, 0.62, 1.2, 1.75, 2.3, 2.85, 3.4, 3.95, 4.5, 5.05, 5.6]
nkey(painAmt, 0, 0.0)
GL = glowAmt.outputs[0]
for k, t in enumerate(beats):
    if t > 5.9: break
    hi = 2.2 if t < 3.2 else 1.4
    nkey(GL, t, hi * 0.55); nkey(GL, t + 0.1, hi); nkey(GL, t + 0.45, hi * 0.55)
nkey(coolMix.outputs[0], 0, 0.0); nkey(coolMix.outputs[0], 6.15, 0.0); nkey(coolMix.outputs[0], 6.35, 1.0)
nkey(GL, 6.1, 0.5); nkey(GL, 6.4, 1.3); nkey(GL, 7.0, 1.1)
for k, t in enumerate(beats[:6]):
    r, ra = decal(f"ring{k}", temple_p, temple_n, 1.0, RED, ring=True, strength=2.0)
    key(r, "scale", t - 0.01, (0.2, 0.2, 0.2)); nkey(ra, t - 0.01, 0.0)
    nkey(ra, t + 0.06, 0.9); key(r, "scale", t + 0.5, (1.9, 1.9, 1.9)); nkey(ra, t + 0.5, 0.0)
cool, coolAmt = decal("cool_temple", temple_p, temple_n, 2.2, ICE, strength=1.4)
nkey(coolAmt, 0, 0)
pl = link(bpy.data.objects.new("painLight", bpy.data.lights.new("painLight", "POINT")))
pl.location = temple_p + temple_n * 0.5; pl.data.color = (1, 0.15, 0.08); pl.data.shadow_soft_size = 0.3
for k, t in enumerate(beats):
    e = 0 if t > 5.9 else (500 if t < 3.2 else 250)
    pl.data.energy = e * 0.3; pl.data.keyframe_insert("energy", frame=F(t))
    pl.data.energy = e; pl.data.keyframe_insert("energy", frame=F(t + 0.1))
pl.data.energy = 0; pl.data.keyframe_insert("energy", frame=F(6.2))
# the head throbs a hair on each beat
for t in beats[:6]:
    key(head, "scale", t, (1, 1, 1)); key(head, "scale", t + 0.08, (1.012, 1.012, 1.012)); key(head, "scale", t + 0.3, (1, 1, 1))

# ---------- the ice pack and the towel ----------
pack = link(bpy.data.objects.new("pack", None))
R = 0.4; W = 1.2
ice, nt, out = new_mat("ice")
ip = principled(nt, **{"Roughness": 0.06, "Transmission Weight": 1.0, "IOR": 1.31, "Coat Weight": 0.3})
ip.inputs["Base Color"].default_value = (0.82, 0.93, 1.0, 1)
nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 9; bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = 0.25
nt.links.new(nz.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs[0], ip.inputs["Normal"]); nt.links.new(ip.outputs[0], out.inputs["Surface"])
bag, nt, out = new_mat("bag")
bp = principled(nt, **{"Roughness": 0.35, "Transmission Weight": 0.9, "IOR": 1.15})
bp.inputs["Base Color"].default_value = (0.9, 0.97, 1.0, 1); nt.links.new(bp.outputs[0], out.inputs["Surface"])
random.seed(4)
cubes = []
for k in range(9):
    s = random.uniform(0.13, 0.17)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(random.uniform(-0.15, 0.15), random.uniform(-0.15, 0.15), -0.48 + k * 0.12))
    c = bpy.context.object; c.scale = (s * 1.6, s * 1.6, s * 1.6)
    c.rotation_euler = (random.random() * 3, random.random() * 3, random.random() * 3)
    bv = c.modifiers.new("b", "BEVEL"); bv.width = 0.06; bv.segments = 3
    c.data.materials.append(ice); c.parent = pack; cubes.append(c)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 0, 0), segments=48, ring_count=24)
bagobj = bpy.context.object; bagobj.scale = (R * 0.86, R * 0.86, W * 0.5); bagobj.data.materials.append(bag)
bpy.ops.object.shade_smooth(); bagobj.parent = pack
# the towel: a strip that curls around the bag (Simple Deform, bend)
towel, nt, out = new_mat("towel")
tcn = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tcn.outputs["Generated"], sep.inputs[0])
stripe = nt.nodes.new("ShaderNodeMapRange"); stripe.inputs["From Min"].default_value = 0; stripe.inputs["From Max"].default_value = 1
wv = nt.nodes.new("ShaderNodeMath"); wv.operation = "PINGPONG"; wv.inputs[1].default_value = 0.5
nt.links.new(sep.outputs["Z"], wv.inputs[0])
ramp = nt.nodes.new("ShaderNodeValToRGB")
ramp.color_ramp.interpolation = "CONSTANT"; BL = (0.13, 0.36, 0.72, 1); WH = (0.88, 0.9, 0.93, 1)
ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = WH
ramp.color_ramp.elements[1].position = 0.05; ramp.color_ramp.elements[1].color = BL
e = ramp.color_ramp.elements.new(0.085); e.color = WH
e = ramp.color_ramp.elements.new(0.105); e.color = BL
nt.links.new(wv.outputs[0], ramp.inputs["Fac"])
tw = principled(nt, **{"Roughness": 0.95, "Sheen Weight": 0.8})
nt.links.new(ramp.outputs["Color"], tw.inputs["Base Color"])
tn = nt.nodes.new("ShaderNodeTexNoise"); tn.inputs["Scale"].default_value = 160; tn.inputs["Detail"].default_value = 4
tb = nt.nodes.new("ShaderNodeBump"); tb.inputs["Strength"].default_value = 0.8
nt.links.new(tn.outputs["Fac"], tb.inputs["Height"]); nt.links.new(tb.outputs[0], tw.inputs["Normal"])
nt.links.new(tw.outputs[0], out.inputs["Surface"])
THETA = 2 * math.pi * 1.04; L = THETA * R
me = bpy.data.meshes.new("towel"); bmm = bmesh.new()
nx, nzs = 90, 14
vs = [[bmm.verts.new((L * i / nx, 0, -W / 2 * 1.05 + W * 1.05 * j / nzs)) for j in range(nzs + 1)] for i in range(nx + 1)]
for i in range(nx):
    for j in range(nzs): bmm.faces.new((vs[i][j], vs[i + 1][j], vs[i + 1][j + 1], vs[i][j + 1]))
bmm.to_mesh(me); bmm.free()
towelobj = link(bpy.data.objects.new("towel", me)); towelobj.data.materials.append(towel)
for p in me.polygons: p.use_smooth = True
sd = towelobj.modifiers.new("curl", "SIMPLE_DEFORM"); sd.deform_method = "BEND"; sd.deform_axis = "Z"
sol = towelobj.modifiers.new("thick", "SOLIDIFY"); sol.thickness = 0.06; sol.offset = 1
ntx = bpy.data.textures.new("folds", "CLOUDS"); ntx.noise_scale = 0.35
dsp = towelobj.modifiers.new("folds", "DISPLACE"); dsp.texture = ntx; dsp.strength = 0.07; dsp.direction = "NORMAL"; dsp.texture_coords = "GLOBAL"
sub = towelobj.modifiers.new("sub", "SUBSURF"); sub.levels = 1; sub.render_levels = 1
# towel origin sits at distance R from the pack axis: curl centre = (0, 1/factor) = (0, R) at full curl
towelobj.parent = pack; towelobj.location = (0, -R, 0)
sd.angle = 0.0; sd.keyframe_insert("angle", frame=F(2.15))
sd.angle = THETA; sd.keyframe_insert("angle", frame=F(2.85))
key(towelobj, "scale", 1.85, (0.0, 0.0, 0.0)); key(towelobj, "scale", 2.15, (1, 1, 1))
# frost puff on the cubes
for c in cubes: c.hide_render = False

# pack path: pops in beside the face (1.56), towel wraps (2.2–2.85), flies to the neck (3.2–4.1), presses (4.1–4.4)
axis_neck = (neck_pts[6][0] - neck_pts[2][0]).normalized()
n_c = contact_n
x_ax = axis_neck.cross(n_c).normalized(); y_ax = n_c  # pack local Y along the skin normal, Z along the neck
rest_rot = Matrix((x_ax, -y_ax, axis_neck)).transposed().to_euler()
press_loc = contact_p + n_c * (R + 0.08)
show_loc = Vector((2.9 * SIDE, -4.7, -0.85))
key(pack, "scale", 1.5, (0, 0, 0)); key(pack, "location", 1.5, tuple(show_loc + Vector((0.6, -0.8, -0.8))))
key(pack, "rotation_euler", 1.5, (math.radians(10), math.radians(-30), math.radians(-40)))
key(pack, "scale", 1.85, (1, 1, 1)); key(pack, "location", 1.85, tuple(show_loc))
key(pack, "rotation_euler", 2.9, (math.radians(-5), math.radians(15), math.radians(-60)))
key(pack, "location", 3.1, tuple(show_loc + Vector((0.05, 0, 0.05))))
key(pack, "location", 4.05, tuple(press_loc + n_c * 0.35)); key(pack, "rotation_euler", 4.05, tuple(rest_rot))
key(pack, "location", 4.3, tuple(press_loc)); key(pack, "scale", 4.3, (1, 1, 1))
key(pack, "scale", 4.4, (1.06, 0.9, 1.0)); key(pack, "scale", 4.6, (1, 1, 1))
key(pack, "location", 7.0, tuple(press_loc))

# cold at the contact: a blue glow on the skin and a puff of frost
coldspot, coldAmt = decal("cold_neck", contact_p, contact_n, 2.4, ICE, strength=1.6)
for t, v in [(0, 0), (4.25, 0), (4.5, 1.0), (7, 0.8)]: nkey(coldAmt, t, v)
frost, nt, out = new_mat("frost"); fe = nt.nodes.new("ShaderNodeEmission"); fe.inputs["Color"].default_value = (0.75, 0.92, 1, 1); fe.inputs["Strength"].default_value = 4
nt.links.new(fe.outputs[0], out.inputs["Surface"])
random.seed(9)
for k in range(46):
    d = (Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized() + n_c * 1.2).normalized()
    bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(0.02, 0.05), subdivisions=1, location=contact_p)
    s = bpy.context.object; s.data.materials.append(frost); s.visible_shadow = False
    key(s, "scale", 4.28, (0, 0, 0)); key(s, "location", 4.28, tuple(contact_p + n_c * 0.3))
    key(s, "scale", 4.34, (1, 1, 1))
    key(s, "location", 4.34 + random.uniform(0.6, 1.1), tuple(contact_p + n_c * 0.3 + d * random.uniform(1.0, 2.2)))
    key(s, "scale", 4.34 + random.uniform(0.6, 1.1), (0, 0, 0))

# target ring «هنا»
tgt, tgtAmt = decal("target", contact_p, contact_n, 1.3, (1, 1, 1, 1), ring=True)
key(tgt, "scale", 3.15, (2.0, 2.0, 2.0)); nkey(tgtAmt, 3.15, 0.0)
key(tgt, "scale", 3.5, (1, 1, 1)); nkey(tgtAmt, 3.45, 0.9); nkey(tgtAmt, 4.0, 0.9); nkey(tgtAmt, 4.25, 0.0)

# ---------- lights, world ----------
def area(name, loc, look, size, energy, color):
    l = link(bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA")))
    l.data.size = size; l.data.energy = energy; l.data.color = color; l.location = loc
    l.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
area("key", (7, -9, 6), (0, 0, 0.5), 6, 2600, (1.0, 0.93, 0.85))
area("fill", (-8, -8, 1), (0, 0, 0), 8, 500, (0.75, 0.85, 1.0))
area("rimL", (-6, 7, 4), (0, 0, 0.5), 4, 2400, (0.35, 0.65, 1.0))
area("rimR", (7, 6, 2), (0, 0, 0), 4, 2200, (0.4, 0.75, 1.0))
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; wn = w.node_tree
tc = wn.nodes.new("ShaderNodeTexCoord"); sp = wn.nodes.new("ShaderNodeSeparateXYZ"); wn.links.new(tc.outputs["Generated"], sp.inputs[0])
wr = wn.nodes.new("ShaderNodeValToRGB"); wn.links.new(sp.outputs["Z"], wr.inputs["Fac"])
wr.color_ramp.elements[0].position = 0.35; wr.color_ramp.elements[0].color = (0.004, 0.006, 0.014, 1)
wr.color_ramp.elements[1].position = 0.75; wr.color_ramp.elements[1].color = (0.02, 0.05, 0.11, 1)
wn.links.new(wr.outputs["Color"], wn.nodes["Background"].inputs["Color"])
# a soft glow behind the head
bpy.ops.mesh.primitive_plane_add(size=26, location=(0, 9, 0), rotation=(math.radians(90), 0, 0))
bd = bpy.context.object; m, nt, out = new_mat("backdrop")
tcb = nt.nodes.new("ShaderNodeTexCoord"); gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = "SPHERICAL"
mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (0.11, 0.11, 0.11)
nt.links.new(tcb.outputs["Object"], mp.inputs["Vector"]); nt.links.new(mp.outputs[0], gr.inputs["Vector"])
br = nt.nodes.new("ShaderNodeValToRGB"); nt.links.new(gr.outputs["Fac"], br.inputs["Fac"])
br.color_ramp.elements[0].color = (0, 0, 0, 1); br.color_ramp.elements[1].position = 0.9; br.color_ramp.elements[1].color = (0.03, 0.09, 0.2, 1)
be = nt.nodes.new("ShaderNodeEmission"); nt.links.new(br.outputs["Color"], be.inputs["Color"]); be.inputs["Strength"].default_value = 1.0
nt.links.new(be.outputs[0], out.inputs["Surface"]); bd.data.materials.append(m); bd.visible_shadow = False

# ---------- camera ----------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); sc.camera = cam
cam.data.lens = 50; cam.data.sensor_fit = "VERTICAL"; cam.data.sensor_height = 36
tgt_e = link(bpy.data.objects.new("look", None))
tr = cam.constraints.new("TRACK_TO"); tr.target = tgt_e; tr.track_axis = "TRACK_NEGATIVE_Z"; tr.up_axis = "UP_Y"
cam.data.dof.use_dof = True; cam.data.dof.focus_object = tgt_e; cam.data.dof.aperture_fstop = 4.0
neck_look = contact_p + Vector((-0.2 * SIDE, 0.1, 0.1))
shots = [  # time, camera, look-at
    (0.0, (3.8, -8.6, 2.1), (0.8, -0.4, 1.3)),
    (1.3, (4.0, -7.3, 1.9), (1.0, -0.5, 1.3)),
    (1.9, (4.4, -10.2, 0.6), (1.0, -0.9, 0.1)),
    (3.05, (4.6, -10.0, 0.4), (1.1, -0.9, 0.0)),
    (3.75, tuple(neck_look + Vector((6.2 * SIDE, -4.4, 0.4))), tuple(neck_look)),
    (5.25, tuple(neck_look + Vector((5.4 * SIDE, -3.9, 0.3))), tuple(neck_look)),
    (6.2, (7.4 * SIDE, -7.6, 0.9), (1.1, -0.6, 0.35)),
    (7.0, (7.0 * SIDE, -7.2, 1.0), (1.1, -0.6, 0.4)),
]
for t, c, l in shots:
    key(cam, "location", t, c); key(tgt_e, "location", t, l)

# ---------- render ----------
r = sc.render
r.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8; sc.cycles.transparent_max_bounces = 24; sc.cycles.transmission_bounces = 8
sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 3
r.resolution_x = 1080; r.resolution_y = 1920; r.resolution_percentage = RES
r.use_motion_blur = True; r.motion_blur_shutter = 0.35
VIEW = arg("--view", "AgX|AgX - Punchy").split("|")
sc.view_settings.view_transform = VIEW[0]; sc.view_settings.look = VIEW[1] if len(VIEW) > 1 else "None"
r.image_settings.file_format = "PNG"
os.makedirs(OUT, exist_ok=True)
if "--save" in argv:
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(OUT), "hook.blend"))
frames = [int(x) for x in FRAMES.split(",")] if FRAMES else range(sc.frame_start, sc.frame_end + 1)
import time
for f in frames:
    sc.frame_set(f); r.filepath = os.path.join(OUT, f"f{f:04d}.png"); t0 = time.time()
    bpy.ops.render.render(write_still=True); print(f"FRAME {f} {time.time() - t0:.1f}s", flush=True)
