import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Mesh, MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector3 } from 'three';
import type { ShirtModel } from './shirtModels';

// Mỗi vòng là một lát cắt ngang. Nối các vòng bằng tam giác để tạo mặt vải.
const segments = 64;

function ring(getPoint: (angle: number) => Vector3) {
  return Array.from({ length: segments }, (_, index) => getPoint(index * Math.PI * 2 / segments));
}

export function connectRings(rings: Vector3[][], reverse = false) {
  const indices: number[] = [];
  for (let row = 0; row < rings.length - 1; row++) {
    for (let column = 0; column < segments; column++) {
      const current = row * segments + column;
      const next = row * segments + (column + 1) % segments;
      const upper = current + segments;
      const upperNext = next + segments;
      if (reverse) {
        indices.push(current, next, upper, next, upperNext, upper);
      } else {
        indices.push(current, upper, next, next, upper, upperNext);
      }
    }
  }

  const geometry = new BufferGeometry();
  const points: number[] = [];
  for (const row of rings) {
    for (const point of row) {
      points.push(point.x, point.y, point.z);
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createTorso(model: ShirtModel) {
  // Từ gấu đến cổ áo: độ cao, nửa chiều rộng, độ dày và độ cong cổ.
  const sections = [
    [-1.08, 0.58, 0.16, 0], [-1.04, 0.59, 0.17, 0], [-0.72, 0.57, 0.18, 0],
    [-0.30, 0.56, 0.19, 0], [0.08, 0.59, 0.21, 0], [0.42, 0.64, 0.23, 0],
    [0.65, 0.64, 0.21, 0.08], [0.80, 0.58, 0.18, 0.25], [0.89, 0.42, 0.16, 0.65],
    [0.94, 0.24, 0.145, 1],
  ];

  return sections.map(([height, width, depth, neck]) => ring((angle) => {
    const across = Math.cos(angle);
    const front = Math.sin(angle);
    const widthProfile = 0.64 + 0.36 * neck;
    const depthProfile = 0.72 + 0.28 * neck;
    const frontDrop = model === 'custom-tshirt' ? 0.20 : 0.10;
    const neckDrop = (front > 0 ? frontDrop : 0.06) * front ** 2 * neck;
    const drape = 0.009 * Math.sin(angle * 5 + height * 2.5) * (1 - neck);
    return new Vector3(
      width * Math.sign(across) * Math.abs(across) ** widthProfile,
      height - neckDrop,
      (depth + drape) * Math.sign(front) * Math.abs(front) ** depthProfile,
    );
  }));
}

export function createSleeve(side: number, model: ShirtModel) {
  const shortSleeve = [
    [0.43, 0.58, 0.235, 0.17], [0.63, 0.52, 0.265, 0.20],
    [0.84, 0.41, 0.245, 0.18], [1.01, 0.31, 0.205, 0.16], [1.04, 0.29, 0.20, 0.155],
  ];
  const longSleeve = [
    [0.43, 0.58, 0.235, 0.17], [0.64, 0.51, 0.254, 0.20], [0.79, 0.27, 0.22, 0.17],
    [0.94, -0.08, 0.19, 0.15], [1.07, -0.42, 0.16, 0.13], [1.17, -0.73, 0.14, 0.11],
  ];
  const sections = model === 'custom-jacket' ? longSleeve : shortSleeve;
  return sections.map(([outward, height, width, depth]) => ring((angle) => new Vector3(
    side * (outward + 0.49 * width * Math.cos(angle)),
    height + 0.87 * width * Math.cos(angle),
    depth * Math.sin(angle),
  )));
}

export function createSeam(points: Vector3[], width: number, material: MeshStandardMaterial, closed = true) {
  return new Mesh(new TubeGeometry(new CatmullRomCurve3(points, closed), segments, width, 6, closed), material);
}

export function createFrontDetails(model: ShirtModel, trim: MeshStandardMaterial) {
  if (model === 'custom-jacket') {
    const zipper = [
      new Vector3(0, -1.06, 0.18), new Vector3(0, -0.7, 0.20), new Vector3(0, 0, 0.224),
      new Vector3(0, 0.40, 0.246), new Vector3(0, 0.74, 0.203), new Vector3(0, 0.85, 0.173),
    ];
    const pull = [new Vector3(0.02, 0.72, 0.221), new Vector3(0.03, 0.62, 0.242)];
    return [createSeam(zipper, 0.014, trim, false), createSeam(pull, 0.026, trim, false)];
  }

  if (model === 'custom-polo') {
    const flaps = [-1, 1].map(side => {
      const collar = new BufferGeometry();
      collar.setAttribute('position', new Float32BufferAttribute([
        side * 0.05, 0.84, 0.177,
        side * 0.22, 0.925, 0.07,
        side * 0.30, 0.74, 0.211,
        side * 0.17, 0.61, 0.24,
      ], 3));
      collar.setIndex([0, 1, 2, 0, 2, 3]);
      collar.computeVertexNormals();
      return new Mesh(collar, trim);
    });
    const placket = createSeam([
      new Vector3(0, 0.82, 0.178), new Vector3(0, 0.70, 0.195), new Vector3(0, 0.57, 0.227),
    ], 0.025, trim, false);
    const upperButton = new Mesh(new SphereGeometry(0.018, 12, 8), trim);
    const lowerButton = new Mesh(new SphereGeometry(0.018, 12, 8), trim);
    upperButton.position.set(0, 0.73, 0.215);
    lowerButton.position.set(0, 0.64, 0.237);
    return [...flaps, placket, upperButton, lowerButton];
  }

  return [];
}

