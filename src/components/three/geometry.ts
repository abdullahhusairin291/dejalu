import * as THREE from "three";

const extrude = (shape: THREE.Shape, depth: number, bevel: number) => {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 32,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
};

// Memiringkan normal sisi datar sedikit demi sedikit, supaya pantulannya bergradasi
// seperti logam cembung dan tidak menjadi satu warna rata.
const crown = (geometry: THREE.BufferGeometry, tiltX: number, tiltY: number) => {
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const n = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(normal.getZ(i)) < 0.95) continue;
    n.set(position.getX(i) * tiltX, position.getY(i) * tiltY, Math.sign(normal.getZ(i))).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  return geometry;
};

// Satu bilah gunting. Titik (0, 0) adalah sekrup, ujung bilah di atas.
export function scissorBlade() {
  const s = new THREE.Shape();
  s.moveTo(-0.2, 3.5);
  s.quadraticCurveTo(0.12, 2.2, 0.24, 0.35);
  s.quadraticCurveTo(0.3, -0.05, 0.16, -0.4);
  s.bezierCurveTo(0.02, -0.8, -0.06, -1.1, -0.02, -1.62);
  s.lineTo(-0.34, -1.7);
  s.bezierCurveTo(-0.36, -1.1, -0.28, -0.7, -0.24, -0.35);
  s.quadraticCurveTo(-0.27, 0, -0.23, 0.35);
  s.lineTo(-0.2, 3.5);
  return crown(extrude(s, 0.07, 0.035), 1.1, 0.09);
}

// Sisir tukang cukur: separuh gigi renggang, separuh rapat.
export function comb() {
  const half = 2.9;
  const guard = 0.2;
  const tip = -0.95;
  const s = new THREE.Shape();
  s.moveTo(-half, tip + 0.1);
  s.lineTo(-half, 0.3);
  s.quadraticCurveTo(-half, 0.52, -half + 0.25, 0.55);
  s.quadraticCurveTo(0, 0.78, half - 0.25, 0.55);
  s.quadraticCurveTo(half, 0.52, half, 0.3);
  s.lineTo(half, tip + 0.1);
  s.quadraticCurveTo(half - 0.02, tip, half - guard / 2, tip);
  s.quadraticCurveTo(half - guard, tip, half - guard, tip + 0.1);

  let x = half - guard;
  const teeth = (pitch: number, until: number) => {
    const gap = pitch * 0.46;
    while (x - pitch > until) {
      s.lineTo(x, 0);
      s.lineTo(x - gap, 0);
      s.lineTo(x - gap - 0.012, tip + 0.06);
      s.lineTo(x - (gap + pitch) / 2, tip);
      s.lineTo(x - pitch + 0.012, tip + 0.06);
      x -= pitch;
    }
  };
  teeth(0.125, 0);
  teeth(0.205, -half + guard + 0.05);
  s.lineTo(x, 0);
  s.lineTo(-half + guard, 0);
  s.lineTo(-half + guard, tip + 0.1);
  s.quadraticCurveTo(-half + guard, tip, -half + guard / 2, tip);
  s.quadraticCurveTo(-half, tip, -half, tip + 0.1);
  return crown(extrude(s, 0.12, 0.018), 0.13, 0.55);
}

// Pisau mesin cukur: pelat dengan deretan gigi di tepi atas.
export function clipperBlade(width: number, height: number, count: number) {
  const s = new THREE.Shape();
  const half = width / 2;
  const pitch = width / count;
  const tooth = 0.24;
  s.moveTo(-half * 0.86, 0);
  s.lineTo(half * 0.86, 0);
  s.lineTo(half, height * 0.45);
  s.lineTo(half, height);
  for (let i = 0; i < count; i++) {
    const right = half - i * pitch;
    s.lineTo(right - pitch * 0.12, height + tooth);
    s.lineTo(right - pitch * 0.4, height + tooth);
    s.lineTo(right - pitch * 0.55, height);
    s.lineTo(right - pitch, height);
  }
  s.lineTo(-half, height * 0.45);
  s.lineTo(-half * 0.86, 0);
  return crown(extrude(s, 0.05, 0.012), 0.3, 0.5);
}

type Section = [y: number, halfWidth: number, halfDepth: number, z: number];

// Badan membulat dari penampang superelips yang disambung halus.
export function loft(sections: Section[], exponent = 2.8, rows = 72, columns = 72) {
  const outline = new THREE.CatmullRomCurve3(
    sections.map(([y, w]) => new THREE.Vector3(w, y, 0)),
    false,
    "centripetal",
  );
  const profile = new THREE.CatmullRomCurve3(
    sections.map(([y, , d, z]) => new THREE.Vector3(d, y, z)),
    false,
    "centripetal",
  );
  const position: number[] = [];
  const index: number[] = [];
  const power = (v: number) => Math.sign(v) * Math.abs(v) ** (2 / exponent);

  for (let r = 0; r <= rows; r++) {
    const a = outline.getPoint(r / rows);
    const b = profile.getPoint(r / rows);
    for (let c = 0; c < columns; c++) {
      const t = (c / columns) * Math.PI * 2;
      position.push(power(Math.cos(t)) * a.x, a.y, power(Math.sin(t)) * b.x + b.z);
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const next = (c + 1) % columns;
      const a = r * columns + c;
      const b = r * columns + next;
      index.push(a, a + columns, b, b, a + columns, b + columns);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
