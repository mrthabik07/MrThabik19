import { applyUnit, quadToMatrix3d } from "../../src/lib/homography";
import { screenAt, SCREEN_CLIPS } from "../../src/lib/screens";
import { FILM_PX, TOTAL_FRAMES, locate, segments } from "../../src/lib/timeline";
import { coverLayout } from "../../src/lib/cover";
import { introAt } from "../../src/lib/intro";
import flashes from "../../src/data/flashes.json";

let fail = 0;
const ok = (c: boolean, m: string) => { if (!c) { fail++; console.error("FAIL", m); } else console.log("ok  ", m); };

// homography maps the unit square corners onto the quad
const q = [100, 50, 400, 80, 420, 300, 90, 280] as const;
const corners: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]];
corners.forEach(([u, v], i) => {
  const [x, y] = applyUnit(q, u, v);
  ok(Math.abs(x - q[i * 2]) < 1e-6 && Math.abs(y - q[i * 2 + 1]) < 1e-6, `corner ${i} maps onto quad`);
});
// affine (parallelogram) case has no divide-by-zero
const [ax, ay] = applyUnit([0, 0, 10, 0, 10, 5, 0, 5], 1, 1);
ok(ax === 10 && ay === 5, "affine quad");
// matrix3d, evaluated like the browser does, hits the same corners
const m = quadToMatrix3d(1000, 476, q).slice(9, -1).split(",").map(Number);
const apply = (X: number, Y: number) => { const w = m[3] * X + m[7] * Y + m[15]; return [(m[0] * X + m[4] * Y + m[12]) / w, (m[1] * X + m[5] * Y + m[13]) / w]; };
const br = apply(1000, 476);
ok(Math.abs(br[0] - 420) < 1e-3 && Math.abs(br[1] - 300) < 1e-3, "matrix3d bottom-right lands on quad corner");

// timeline
ok(segments.length === 8 && segments[0].name === "shotC", "film order starts with shotC");
ok(TOTAL_FRAMES === 2491, `total frames ${TOTAL_FRAMES}`);
ok(locate(0).frame === 1 && locate(FILM_PX + 5000).frame === segments[7].frames, "locate clamps at both ends");
ok(locate(segments[1].pxStart + 0.001).seg.name === "shotA", "boundary lands on next clip");
console.log("film scroll px", Math.round(FILM_PX));

// screens interpolate per frame and stay in range
for (const c of SCREEN_CLIPS) {
  let n = 0;
  for (let f = 1; f <= 600; f++) if (screenAt(c, f)) n++;
  ok(n > 40, `${c}: quad available on ${n} frames`);
}
ok(screenAt("clip3", 100)!.quad.every(Number.isFinite), "clip3 interpolation finite");

// flashes
ok(flashes.shotA.length === 5 && flashes.shotB.length === 10, "flash counts 5 + 10");

// intro never hides on desktop mid-clip and exits at the end
const L = coverLayout(1920, 1080);
ok(introAt(100, L).opacity === 1 && introAt(190, L).opacity < 0.01, "intro visible then exits");
ok(introAt(120, L).left + 520 < 0.31 * 1920, "intro right edge stays left of the person (x<0.31)");
const P = coverLayout(390, 844, 0.17);
ok(introAt(150, P).left >= P.visLeft, "portrait intro stays inside visible window");
if (fail) process.exit(1);
