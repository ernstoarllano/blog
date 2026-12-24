// Stylized terrain, not geographic elevation data. Marching squares traces many
// distinct ridges and basins rather than repeating rings around a single center.
type Point = { x: number; y: number; phaseX: number; phaseY: number };

function hash(x: number, y: number) {
 let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
 value = Math.imul(value ^ (value >>> 13), 1274126177);
 return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, y: number) {
 const ix = Math.floor(x), iy = Math.floor(y);
 const fx = x - ix, fy = y - iy;
 const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
 const top = hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u;
 const bottom = hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u;
 return top * (1 - v) + bottom * v;
}

export function createTerrain() {
 const columns = 180, rows = 92;
 const left = -40, top = -40, width = 1080, height = 560;
 const values: number[][] = [];
 let minimum = Infinity, maximum = -Infinity;
 for (let row = 0; row <= rows; row++) {
  values[row] = [];
  for (let col = 0; col <= columns; col++) {
   const x = col / columns, y = row / rows;
   let elevation = 0, amplitude = .52, frequency = 3;
   for (let octave = 0; octave < 5; octave++) {
    elevation += noise(x * frequency * 1.9 + 13, y * frequency + 29) * amplitude;
    amplitude *= .48;
    frequency *= 2;
   }
   // An uneven diagonal mountain spine, with subsidiary peaks and valleys.
   const spine = y - (.62 - x * .35 + Math.sin(x * 9) * .13);
   elevation += Math.exp(-spine * spine * 38) * .36;
   values[row][col] = elevation;
   minimum = Math.min(minimum, elevation);
   maximum = Math.max(maximum, elevation);
  }
 }
 const cases: number[][][] = [[], [[3,0]], [[0,1]], [[3,1]], [[1,2]], [], [[0,2]], [[3,2]], [[2,3]], [[0,2]], [], [[1,2]], [[1,3]], [[0,1]], [[3,0]], []];
 return Array.from({ length: 42 }, (_, index) => {
  const level = minimum + (maximum - minimum) * (.055 + index / 46);
  const points: Point[] = [];
  for (let row = 0; row < rows; row++) {
   for (let col = 0; col < columns; col++) {
    const heights = [values[row][col], values[row][col+1], values[row+1][col+1], values[row+1][col]];
    const code = heights.reduce((result, value, corner) => result | (value >= level ? 1 << corner : 0), 0);
    if (code === 0 || code === 15) continue;
    const corners = [[col,row], [col+1,row], [col+1,row+1], [col,row+1]];
    const centerHigh = heights.reduce((sum, value) => sum + value, 0) / 4 >= level;
    const edges = code === 5 ? (centerHigh ? [[0,1],[2,3]] : [[3,0],[1,2]])
     : code === 10 ? (centerHigh ? [[3,0],[1,2]] : [[0,1],[2,3]]) : cases[code];
    for (const segment of edges) {
     for (const edge of segment) {
      const next = (edge + 1) % 4;
      const fraction = (level - heights[edge]) / (heights[next] - heights[edge]);
      const x = left + (corners[edge][0] + (corners[next][0] - corners[edge][0]) * fraction) / columns * width;
      const y = top + (corners[edge][1] + (corners[next][1] - corners[edge][1]) * fraction) / rows * height;
      points.push({ x, y, phaseX: y * .009 + x * .003, phaseY: x * .008 - y * .002 });
     }
    }
   }
  }
  return points;
 });
}

export function terrainPath(points: Point[], time = 0) {
 return points.map((point, i) => {
  const x = point.x + (Math.sin(point.phaseX + time * .45) - Math.sin(point.phaseX)) * 14;
  const y = point.y + (Math.sin(point.phaseY + time * .36) - Math.sin(point.phaseY)) * 12;
  return `${i % 2 === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
 }).join('');
}
