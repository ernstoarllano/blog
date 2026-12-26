import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as current from '../src/lib/terrain';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const baselineFlag = args.indexOf('--baseline');
const baseline = baselineFlag < 0 ? 'fee8c7a' : args[baselineFlag + 1];
if (!baseline) throw new Error('Usage: bun run benchmark:topography [--baseline <git-ref>]');
const temp = mkdtempSync(join(tmpdir(), 'topography-benchmark-'));

// Compare undirected edges: tracing can reverse or reorder paths without changing terrain.
function edges(path: string) {
 const result: string[] = [];
 let previous = '';
 for (const match of path.matchAll(/([ML])(-?[\d.]+),(-?[\d.]+)/g)) {
  const point = `${match[2]},${match[3]}`;
  if (match[1] === 'L') result.push([previous, point].sort().join('|'));
  previous = point;
 }
 return result.sort();
}
function percentile(values: number[], fraction: number) {
 const sorted = [...values].sort((a, b) => a - b);
 return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))];
}

try {
 const source = execFileSync('git', ['show', `${baseline}:src/lib/terrain.ts`], { cwd: root, encoding: 'utf8' });
 const baselinePath = join(temp, 'baseline.ts');
 writeFileSync(baselinePath, source);
 const original = await import(pathToFileURL(baselinePath).href);
 const oldStart = performance.now();
 const oldTerrain = original.createTerrain();
 const oldSetup = performance.now() - oldStart;
 const newStart = performance.now();
 const newTerrain = current.createTerrain();
 const newSetup = performance.now() - newStart;
 assert.equal(oldTerrain.length, newTerrain.length, 'Contour count differs');
 for (const time of [0, 1, 10, 100]) {
  newTerrain.forEach((contour, index) => assert.deepEqual(
   edges(current.terrainPath(contour, time)),
   edges(original.terrainPath(oldTerrain[index], time)),
   `Geometry differs in contour ${index} at time ${time}`
  ));
 }
 assert.equal(current.createTerrain(), newTerrain, 'Current geometry should be cached');

 const oldSamples: number[] = [], newSamples: number[] = [];
 let consumed = 0;
 const oldFrame = (time: number) => {
  for (const contour of oldTerrain) consumed += original.terrainPath(contour, time).length;
 };
 const newFrame = (time: number) => {
  for (const contour of newTerrain) consumed += current.terrainPath(contour, time).length;
 };
 // Warm both implementations and alternate measurement order to reduce bias.
 for (let frame = 0; frame < 24; frame++) { oldFrame(frame / 24); newFrame(frame / 24); }
 function sample(render: (time: number) => void, output: number[], round: number) {
  for (let frame = 0; frame < 24; frame++) {
   const start = performance.now();
   render(round + frame / 24);
   output.push(performance.now() - start);
  }
 }
 for (let round = 0; round < 7; round++) {
  if (round % 2) { sample(newFrame, newSamples, round); sample(oldFrame, oldSamples, round); }
  else { sample(oldFrame, oldSamples, round); sample(newFrame, newSamples, round); }
 }
 const oldCharacters = oldTerrain.reduce((sum: number, contour: unknown) => sum + original.terrainPath(contour, 0).length, 0);
 const newCharacters = newTerrain.reduce((sum, contour) => sum + current.terrainPath(contour, 0).length, 0);
 const oldMedian = percentile(oldSamples, .5), newMedian = percentile(newSamples, .5);
 console.log(`Topography benchmark — baseline ${baseline} vs working tree`);
 console.log(`Runtime: ${process.version} / Bun ${Bun.version}; 168 measured frames per implementation`);
 console.table({
  'Cold geometry setup (ms)': { baseline: oldSetup.toFixed(2), current: newSetup.toFixed(2) },
  'Median path generation (ms/frame)': { baseline: oldMedian.toFixed(2), current: newMedian.toFixed(2) },
  'P95 path generation (ms/frame)': { baseline: percentile(oldSamples, .95).toFixed(2), current: percentile(newSamples, .95).toFixed(2) },
  'SVG path characters/frame at t=0': { baseline: oldCharacters, current: newCharacters }
 });
 console.log(`Median generation reduction: ${((1 - newMedian / oldMedian) * 100).toFixed(1)}%`);
 console.log(`Path text reduction: ${((1 - newCharacters / oldCharacters) * 100).toFixed(1)}%`);
 console.log(`Current numeric buffers: ${(newTerrain.reduce((sum, contour) => sum + contour.coordinates.byteLength + contour.starts.byteLength, 0) / 1048576).toFixed(2)} MiB (not total browser memory).`);
 console.log('Geometry matches at t=0, 1, 10, and 100; cached geometry is reused.');
 console.log('CPU-only benchmark: excludes SVG parsing, layout, painting, and browser heap usage.');
 assert.ok(consumed > 0);
} finally {
 rmSync(temp, { recursive: true, force: true });
}
