/* The table challenge in real 3D: a wooden board, the 3D hand flat on it, the middle finger folded under, the ring finger that will not lift.
   TABLE3D.init(canvas) once; TABLE3D.draw(s) with s = {down 0..1 hand on the table, fold 0..1, lift degrees of the ring finger, heat 0..1,
   cracks 0..1, t seconds, cam: {az, el, d, look:[x,y,z]}} */
var TABLE3D = (function () {
  var H, R, scene, cam, group, skin, line, board, crackM, sun, U = { hot: { value: null }, heat: { value: 0 }, tm: { value: 0 } }, ready = null, rad = Math.PI / 180, SP = [];
  var HEEL = [0, .29, -.265], FN = ["thumb", "index", "middle", "ring", "little"], RADI = [.105, .1, .085, .06];
  function tex(src) { return new Promise(function (ok) { var im = new Image(); im.onload = function () { var t = new THREE.Texture(im); t.needsUpdate = true; t.anisotropy = 8; t.encoding = THREE.sRGBEncoding; ok(t); }; im.src = src; }); }
  function init(cv) {
    R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(cv.width, cv.height, false); R.outputEncoding = THREE.sRGBEncoding; R.shadowMap.enabled = true; R.localClippingEnabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(26, cv.width / cv.height, .1, 40); cam.up.set(0, 0, 1);
    H = HAND3D.make(); var n = H.n, uv = new Float32Array(n * 2), top = new Float32Array(n), ht = new Float32Array(n), z = [0, 0, 0], i, k;
    H.pose({ thumb: z, index: z, middle: z, ring: z, little: z }); var P = H.geo.attributes.position.array, N = H.geo.attributes.normal.array, D = HAND3D_DATA, a = H.joint("ring", 0), b = H.joint("ring", 1), L = b.clone().sub(a), ll = L.lengthSq();
    for (i = 0; i < n; i++) { uv[i * 2] = (P[i * 3] + 1) / 2; uv[i * 2 + 1] = 1 - (2 - P[i * 3 + 1]) * 760 / 2560; var nz = N[i * 3 + 2]; top[i] = Math.max(0, Math.min(1, (nz + .28) / .5));
      var w = 0; for (k = 0; k < 4; k++) if (/finger4/.test(D.bones[D.wi[i * 4 + k]])) w += D.ww[i * 4 + k]; ht[i] = w * Math.max(0, Math.min(1, (((P[i * 3] - a.x) * L.x + (P[i * 3 + 1] - a.y) * L.y + (P[i * 3 + 2] - a.z) * L.z) / ll - .05) / .6)); }
    H.geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); H.geo.setAttribute("aTop", new THREE.BufferAttribute(top, 1)); H.geo.setAttribute("aHeat", new THREE.BufferAttribute(ht, 1));
    group = new THREE.Group(); scene.add(group);
    skin = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: .58, metalness: 0 });
    skin.onBeforeCompile = function (s) { s.uniforms.uHot = U.hot; s.uniforms.uHeat = U.heat; s.uniforms.uTm = U.tm;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aTop, aHeat; varying float vTop, vHeat; varying vec3 vRest;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvTop = aTop; vHeat = aHeat;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vTop, vHeat; uniform sampler2D uHot; uniform float uHeat, uTm; vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }")
        .replace("#include <map_fragment>", "#include <map_fragment>\nvec3 palm = lin(vec3(.80, .56, .45)); diffuseColor.rgb = mix(palm, diffuseColor.rgb, vTop); float hk = clamp(vHeat * uHeat * 1.25, 0., 1.); vec3 hc = lin(texture2D(uHot, vUv).rgb); hc = mix(lin(vec3(.86, .22, .08)), hc, vTop); diffuseColor.rgb = mix(diffuseColor.rgb, hc * .75, hk);")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += hc * hk * (.30 + .09 * sin(uTm * 9.) + .05 * sin(uTm * 23.)); float nv = abs(dot(normalize(vNormal), normalize(vViewPosition))); float fr = pow(1. - nv, 3.); diffuseColor.rgb *= mix(vec3(.40, .27, .22), vec3(1.), smoothstep(.05, .78, nv)); totalEmissiveRadiance += vec3(1., .22, .03) * fr * hk * .7;"); };
    var m = new THREE.Mesh(H.geo, skin); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; group.add(m);
    // the dark drawn outline: the same hand a hair bigger, seen from behind
    line = new THREE.MeshBasicMaterial({ color: "#050201", side: THREE.BackSide }); line.onBeforeCompile = function (s) { s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = position + normal * .009;"); };
    var o = new THREE.Mesh(H.geo, line); o.frustumCulled = false; group.add(o);
    // the board
    var bx = new THREE.BoxGeometry(3.3, 3.2, .2), top_ = new THREE.MeshStandardMaterial({ roughness: .95, color: "#ffe6cf" }), side = new THREE.MeshStandardMaterial({ roughness: .8, color: "#c79468" }); board = new THREE.Mesh(bx, [side, side, side, side, top_, side]); board.position.set(.02, .72, -.1); board.receiveShadow = true; scene.add(board); board.top = top_; board.side = side;
    var be = new THREE.LineSegments(new THREE.EdgesGeometry(bx), new THREE.LineBasicMaterial({ color: "#050201" })); be.position.copy(board.position); scene.add(be);
    crackM = new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, -1, 0), 2.31)] }); board.cr = new THREE.Mesh(new THREE.PlaneGeometry(1, 600 / 640), crackM); board.cr.position.z = .004; scene.add(board.cr);
    // light: one warm lamp from the upper left with a soft shadow, a cool fill, the glow of the finger
    scene.add(new THREE.HemisphereLight("#fff4e6", "#5a3a28", .5));
    sun = [[-1.9, 1.5, 3.1], [-1.65, 1.75, 3.25], [-2.15, 1.3, 3.0], [-1.85, 1.2, 3.3]].map(function (p) { var l = new THREE.DirectionalLight("#fff1dc", .39); l.position.set(p[0], p[1] + .4, p[2]); l.target.position.set(0, .4, 0); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); var c = l.shadow.camera; c.left = c.bottom = -2.3; c.right = c.top = 2.3; c.near = .5; c.far = 9; l.shadow.bias = -.0012; l.shadow.normalBias = .012; l.shadow.radius = 5; scene.add(l, l.target); return l; });
    H.glow = new THREE.PointLight("#ff6a1e", 0, 1.6, 1.6); scene.add(H.glow);
    var r = function (q) { var v = Math.sin(q * 127.1) * 43758.5; return v - Math.floor(v); }; for (i = 0; i < 64; i++) SP.push({ a: r(i) * 6.283, v: .25 + r(i + 90) * .75, h: .5 + r(i + 200) * 1.0, p: r(i + 300), l: .5 + r(i + 400) * .7, s: r(i + 500), y: r(i + 600), w: r(i + 700) });   // sparks: fixed paths, so every frame can be drawn on its own
    ready = Promise.all(["skin", "hot", "bump", "wood", "cracks"].map(function (k) { return tex(HAND3D_TEX[k]); })).then(function (T) { skin.map = T[0]; U.hot.value = T[1]; T[1].encoding = THREE.LinearEncoding; T[2].encoding = THREE.LinearEncoding; skin.bumpMap = T[2]; skin.bumpScale = .0055; T[3].wrapS = T[3].wrapT = THREE.RepeatWrapping; T[3].repeat.set(1, 1.05); board.top.map = T[3]; var t2 = T[3].clone(); t2.needsUpdate = true; t2.repeat.set(1, .08); board.side.map = t2; crackM.map = T[4]; [skin, board.top, board.side, crackM].forEach(function (m) { m.needsUpdate = true; }); });
    return ready;
  }
  // hand frame -> table frame for a pitch (degrees) with the heel of the palm on the table
  function toTable(v, pitch, up) { var c = Math.cos(pitch * rad), s = Math.sin(pitch * rad), y = v.y - HEEL[1], z = v.z - HEEL[2]; return { x: v.x, y: y * c - z * s + HEEL[1], z: y * s + z * c + (up || 0) }; }
  function low(f, pitch) { var m = 9; [1, 2, 3].forEach(function (j) { m = Math.min(m, toTable(H.joint(f, j), pitch).z - RADI[j]); }); return m; }
  var memo = {};
  function solve(fold) { // how far the folded finger lifts the knuckles, and how far the other fingers bend to stay on the wood
    var key = fold.toFixed(3); if (memo[key]) return memo[key];
    // the fingertip slides back along the wood while it closes: the knuckle gives way first, then the hand rises a little; only the part already under the palm may sink
    var k = fold, sink = -.19 * Math.pow(Math.max(0, (k - .5) / .5), 1.5) - .004, F = { middle: [2 + 27 * k, 3 + 115 * Math.pow(k, .85), 2 + 62 * k] }, pitch = -10.2 + 6.2 * k, top = pitch + 9 * Math.sin(Math.PI * k), i;
    H.pose({ middle: F.middle }, true); for (i = 0; i < 80 && F.middle[0] > -24 * Math.sin(Math.PI * k) && low("middle", pitch) < sink; i++) { F.middle[0] -= .6; H.pose({ middle: F.middle }, true); }
    for (i = 0; i < 40 && pitch < top && low("middle", pitch) < sink; i++) pitch += .3;
    ["index", "ring", "little"].forEach(function (f) { var a = -4, p = {}; for (i = 0; i < 160; i++) { p[f] = [a, 4 + Math.max(0, a) * .55, 3 + Math.max(0, a) * .25]; H.pose(p, true); if (low(f, pitch) <= .002) break; a += .25; } F[f] = [a, 4 + Math.max(0, a) * .55, 3 + Math.max(0, a) * .25]; });
    return memo[key] = { F: F, pitch: pitch };
  }
  function camPos(K) { var az = K.az * rad, el = K.el * rad, l = K.look || [0, .75, .05]; return new THREE.Vector3(l[0] + K.d * Math.cos(el) * Math.sin(az), l[1] - K.d * Math.cos(el) * Math.cos(az), l[2] + K.d * Math.sin(el)); }
  function draw(s) {
    var q = solve(Math.max(0, Math.min(1, s.fold || 0))), F = q.F, up = (1 - (s.down === undefined ? 1 : s.down)), i, br = s.breathe || 0, ringA = F.ring.slice(); ringA[0] -= s.lift || 0;
    var others = s.pull || 0; H.pose({ thumb: null, index: [F.index[0] - (s.index || 0) + up * 6, F.index[1] + up * 14, F.index[2] + up * 6], middle: [F.middle[0] + up * 10 - others, F.middle[1] + up * 16, F.middle[2] + up * 8], ring: [ringA[0] + up * 13, ringA[1] + up * 18, ringA[2] + up * 8], little: [F.little[0] - (s.little || 0) + up * 10, F.little[1] + up * 18, F.little[2] + up * 6], thumbUp: 20 - up * 6, spread: { index: 3, ring: -1, little: 1 }, arm: [-(q.pitch + 11) - 15 - up * 2 + br, 0] });
    group.rotation.set((q.pitch - up * 7) * rad, 0, 0); var c = Math.cos(group.rotation.x), n = Math.sin(group.rotation.x); group.position.set(0, HEEL[1] - (HEEL[1] * c - HEEL[2] * n), -(HEEL[1] * n + HEEL[2] * c) + up * .95 + .004);
    U.heat.value = s.heat || 0; U.tm.value = s.t; group.updateMatrixWorld();
    var J = [0, 1, 2, 3].map(function (j) { return H.joint("ring", j).applyMatrix4(group.matrixWorld); }), mid = J[1].clone().lerp(J[2], .5), dir = J[3].clone().sub(J[0]);
    H.glow.position.set(mid.x, mid.y, mid.z + .28); H.glow.intensity = 1.5 * (s.heat || 0) * (1 + .12 * Math.sin(s.t * 11));
    var cr = board.cr, k = 1.3; cr.scale.set(k, k, 1); cr.rotation.z = Math.atan2(dir.y, dir.x) - Math.PI / 2 + .1; var cp = camPos(s.cam), kk = cp.z / (cp.z - mid.z); cr.position.x = cp.x + (mid.x - cp.x) * kk + .01; cr.position.y = cp.y + (mid.y - cp.y) * kk + .1; crackM.opacity = (s.cracks || 0) * (1 + .1 * Math.sin(s.t * 8));
    var K = s.cam, l = K.look || [0, .75, .05]; cam.position.copy(camPos(K)); cam.lookAt(l[0], l[1], l[2]); if (K.roll) cam.rotateZ(K.roll * rad);
    R.render(scene, cam); function pr(v) { v = v.clone().project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
    H.sparks = []; SP.forEach(function (o) { var u = (s.t / o.l + o.p) % 1; if ((s.cracks || 0) <= o.s * .9 || u > .95) return; var b = J[1].clone().lerp(J[3], o.y), at = function (w) { var rr = .08 + o.v * w * .5; return pr(new THREE.Vector3(b.x + Math.cos(o.a) * rr, b.y + Math.sin(o.a) * rr * .8, .03 + o.h * w * (1.35 - w * .7) * .7)); }; H.sparks.push([at(Math.max(0, u - .055 * (1 - u) - .008)), at(u), u, o.w]); });
    H.proj = function (f, j) { var p = H.joint(f, j).applyMatrix4(group.matrixWorld).project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2]; };
  }
  return { init: init, size: function (w, h) { R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }, draw: draw, at: function (f, j) { return H.proj(f, j); }, solve: solve, sparks: function () { return H.sparks; } };
})();
