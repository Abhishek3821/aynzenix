import * as THREE from 'three';

const v = (x, y) => new THREE.Vector3(x, y, 0);
const line = (...points) => { const path = new THREE.CurvePath(); for (let i = 1; i < points.length; i++) path.add(new THREE.LineCurve3(v(...points[i - 1]), v(...points[i]))); return path; };
const curve = (...points) => new THREE.CatmullRomCurve3(points.map(point => v(...point)), false, 'centripetal');
const arc = Array.from({ length: 25 }, (_, i) => { const a = (.24 + (i / 24) * 1.52) * Math.PI; return [.1 + Math.cos(a) * .47, Math.sin(a) * .5]; });

/** Each currency sign as strokes on the face of a coin of radius 1. */
export const signs = {
  euro: [curve(...arc), line([-.54, .11], [.16, .11]), line([-.54, -.11], [.1, -.11])],
  dollar: [curve([.31, .24], [.16, .4], [-.12, .41], [-.32, .24], [-.22, .07], [0, 0], [.24, -.08], [.34, -.25], [.14, -.41], [-.14, -.41], [-.33, -.23]), line([0, .6], [0, -.6])],
  pound: [curve([.32, .27], [.2, .46], [-.03, .47], [-.16, .28], [-.12, .02], [-.12, -.22], [-.29, -.47]), line([-.29, -.47], [.34, -.47]), line([-.32, -.02], [.17, -.02])],
  yen: [line([-.36, .5], [0, .02]), line([.36, .5], [0, .02]), line([0, .02], [0, -.52]), line([-.28, -.04], [.28, -.04]), line([-.28, -.25], [.28, -.25])],
};

/** A disc with a raised rim and a milled edge, facing +z and -z. */
export function bodyGeometry() {
  const half = [[0, .085], [.8, .085], [.835, .125], [.95, .125], [.985, .1]];
  const profile = [...half.map(([r, y]) => [r, -y]), ...half.map(([r, y]) => [r, y]).reverse()].map(([r, y]) => new THREE.Vector2(r, y));
  const geometry = new THREE.LatheGeometry(profile, 720);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i), radius = Math.hypot(x, z);
    if (radius < .97) continue;
    const ridge = 1 + .006 * Math.cos(Math.atan2(z, x) * 90);
    position.setX(i, x * ridge); position.setZ(i, z * ridge);
  }
  geometry.rotateX(Math.PI / 2);
  geometry.computeVertexNormals();
  // The first and last columns are the same place: share their normals so no seam shows.
  const normal = geometry.attributes.normal, last = position.count - profile.length, a = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < profile.length; i++) {
    a.fromBufferAttribute(normal, i).add(b.fromBufferAttribute(normal, last + i)).normalize();
    normal.setXYZ(i, a.x, a.y, a.z); normal.setXYZ(last + i, a.x, a.y, a.z);
  }
  return geometry.toNonIndexed();
}

export function makeCoin(body, sign, color, signColor) {
  const coin = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({ color, metalness: .92, roughness: .3, clearcoat: .6, clearcoatRoughness: .25 });
  const raised = new THREE.MeshPhysicalMaterial({ color: signColor, metalness: .75, roughness: .22, clearcoat: 1, clearcoatRoughness: .15 });
  coin.add(new THREE.Mesh(body, metal));
  const ball = new THREE.SphereGeometry(.072, 20, 14);
  for (const face of [0, Math.PI]) {
    const side = new THREE.Group();
    side.rotation.y = face;
    for (const path of signs[sign]) {
      side.add(new THREE.Mesh(new THREE.TubeGeometry(path, 90, .072, 16), raised));
      for (const end of [path.getPoint(0), path.getPoint(1)]) { const cap = new THREE.Mesh(ball, raised); cap.position.copy(end); side.add(cap); }
    }
    // The strokes are half sunk into the face and flattened a little.
    side.scale.z = .8;
    side.position.z = face ? -.085 : .085;
    coin.add(side);
  }
  return coin;
}
