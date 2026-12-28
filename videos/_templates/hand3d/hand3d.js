/* A real 3D right hand (bones, flesh, light, shadow) for close-ups. HAND3D.make(THREE) -> {group, mesh, geo, pose(p), joint(name)}
   Hand frame, wrist at the origin: +y toward the finger tips, +x toward the little finger (as seen on the BACK of a right hand
   with the fingers up: thumb left, little finger right), +z out of the back of the hand. 1 unit = the length wrist to middle knuckle.
   pose(p): p = {thumb|index|middle|ring|little: [knuckle, middle joint, end joint] flexion in degrees (0 = straight, + = curls toward
   the palm, - = lifts back), spread: {index: deg, ...} (+ = toward the little finger), wrist: [flex, side], arm: flex of the forearm} */
(function () {
  var D = window.HAND3D_DATA, FN = ["thumb", "index", "middle", "ring", "little"];
  function V(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
  window.HAND3D = { make: function () {
    var n = D.pos.length / 3, J = D.joints, B = D.bones, W = V(J["wrist.R"].head), mk = V(J["finger3-1.R"].head), ik = V(J["finger2-1.R"].head), lk = V(J["finger5-1.R"].head);
    var Y = mk.clone().sub(W), L = Y.length(); Y.normalize(); var X = lk.clone().sub(ik); X.addScaledVector(Y, -X.dot(Y)).normalize(); var Z = X.clone().cross(Y).normalize();
    var R = new THREE.Matrix4().makeBasis(X, Y, Z).transpose(), M = new THREE.Matrix4().makeScale(1 / L, 1 / L, 1 / L).multiply(R).multiply(new THREE.Matrix4().makeTranslation(-W.x, -W.y, -W.z));
    var rest = new Float32Array(n * 3), v = new THREE.Vector3(), i;
    for (i = 0; i < n; i++) { v.set(D.pos[i * 3], D.pos[i * 3 + 1], D.pos[i * 3 + 2]).applyMatrix4(M); rest[i * 3] = v.x; rest[i * 3 + 1] = v.y; rest[i * 3 + 2] = v.z; }
    var bone = {}; B.forEach(function (b) { bone[b] = { h: V(J[b].head).applyMatrix4(M), t: V(J[b].tail).applyMatrix4(M), p: J[b].parent }; });
    // every finger: the hinge axis and how far it is already bent in the rest mesh
    var F = {}; FN.forEach(function (f, k) { var c = [1, 2, 3].map(function (j) { return bone["finger" + (k + 1) + "-" + j + ".R"]; }), d = c.map(function (b) { return b.t.clone().sub(b.h).normalize(); });
      var ax = d[0].clone().cross(d[2]).normalize(), pr = k ? bone["metacarpal" + k + ".R"] : null, d0 = pr ? pr.t.clone().sub(pr.h).normalize() : d[0].clone();
      F[f] = { b: c, ax: ax, d: d, d0: d0, rest: [Math.atan2(d0.clone().cross(d[0]).dot(ax), d0.dot(d[0])), Math.atan2(d[0].clone().cross(d[1]).dot(ax), d[0].dot(d[1])), Math.atan2(d[1].clone().cross(d[2]).dot(ax), d[1].dot(d[2]))] }; });
    var geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(rest), 3)); geo.setIndex(D.idx); geo.computeVertexNormals();
    var mats = B.map(function () { return new THREE.Matrix4(); }), BI = {}; B.forEach(function (b, k) { BI[b] = k; });
    function about(p, q) { return new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)); }
    var rad = Math.PI / 180, last = {};
    function k0(f) { return f === "thumb"; }
    function pose(p, bonesOnly) { p = p || {}; var I = new THREE.Matrix4(), hand = new THREE.Matrix4(), k;
      if (p.wrist) hand = about(bone["wrist.R"].h, new THREE.Quaternion().setFromEuler(new THREE.Euler(-(p.wrist[0] || 0) * rad, 0, -(p.wrist[1] || 0) * rad)));
      var arm = p.arm ? about(bone["wrist.R"].h, new THREE.Quaternion().setFromEuler(new THREE.Euler(p.arm[0] * rad, 0, (p.arm[1] || 0) * rad))) : I;
      B.forEach(function (b) { mats[BI[b]].copy(/lowerarm/.test(b) ? arm : hand); });
      FN.forEach(function (f) { var A = F[f], a = p[f] || A.rest.map(function (r) { return r / rad; }), m = hand.clone(), sp = (p.spread && p.spread[f] || 0) * rad;
        A.b.forEach(function (b, j) { var q = new THREE.Quaternion().setFromAxisAngle(A.ax, a[j] * rad - A.rest[j]); if (!j && sp) q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, -1), sp)); if (!j && k0(f) && p.thumbUp) q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(.7071, .7071, 0), p.thumbUp * rad)); if (!j && p.twist && p.twist[f]) q.multiply(new THREE.Quaternion().setFromAxisAngle(A.d[0], p.twist[f] * rad));
          m = m.clone().multiply(about(b.h, q)); mats[BI["finger" + (FN.indexOf(f) + 1) + "-" + (j + 1) + ".R"]].copy(m); }); });
      if (bonesOnly) return;
      var P = geo.attributes.position.array, wi = D.wi, ww = D.ww, Q = mats.map(function (m) { var q = new THREE.Quaternion(), t = new THREE.Vector3(), sc = new THREE.Vector3(); m.decompose(t, q, sc); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w);
        return [q.x, q.y, q.z, q.w, .5 * (t.x * q.w + t.y * q.z - t.z * q.y), .5 * (-t.x * q.z + t.y * q.w + t.z * q.x), .5 * (t.x * q.y - t.y * q.x + t.z * q.w), -.5 * (t.x * q.x + t.y * q.y + t.z * q.z)]; });
      for (i = 0; i < n; i++) { var x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2], a0 = 0, a1 = 0, a2 = 0, a3 = 0, b0 = 0, b1 = 0, b2 = 0, b3 = 0, r0 = Q[wi[i * 4]], w, q, c, g;
        for (g = 0; g < 4; g++) { w = ww[i * 4 + g]; if (!w) continue; c = Q[wi[i * 4 + g]]; if (c[0] * r0[0] + c[1] * r0[1] + c[2] * r0[2] + c[3] * r0[3] < 0) w = -w; a0 += w * c[0]; a1 += w * c[1]; a2 += w * c[2]; a3 += w * c[3]; b0 += w * c[4]; b1 += w * c[5]; b2 += w * c[6]; b3 += w * c[7]; }
        q = 1 / Math.sqrt(a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3); a0 *= q; a1 *= q; a2 *= q; a3 *= q; b0 *= q; b1 *= q; b2 *= q; b3 *= q;
        var cx = a1 * z - a2 * y + a3 * x, cy = a2 * x - a0 * z + a3 * y, cz = a0 * y - a1 * x + a3 * z;
        P[i * 3] = x + 2 * (a1 * cz - a2 * cy + a3 * b0 - a0 * b3 + a1 * b2 - a2 * b1); P[i * 3 + 1] = y + 2 * (a2 * cx - a0 * cz + a3 * b1 - a1 * b3 + a2 * b0 - a0 * b2); P[i * 3 + 2] = z + 2 * (a0 * cy - a1 * cx + a3 * b2 - a2 * b3 + a0 * b1 - a1 * b0); }
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); }
    function joint(f, j) { var k = FN.indexOf(f) + 1, b = "finger" + k + "-" + Math.min(3, j + 1) + ".R", q = j > 2 ? bone[b].t : bone[b].h; return q.clone().applyMatrix4(mats[BI[b]]); }
    return { geo: geo, rest: rest, n: n, F: F, bone: bone, pose: pose, joint: joint, mats: mats, BI: BI, unit: L };
  } };
})();
