// 開場畫面：夜裡的耶路撒冷。書名是一塊一塊小名牌拼成的，每一塊刻著家譜裡的一個字，從亞當開始；點一下，名牌一代一代翻成金色，殿的樣式用金線在山上畫出來；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { Actor, glow, later } from './kit.js';
import { cast } from './actors.js';
import { pattern } from './choir.js';
import { LINEAGE } from './lineages.js';
import { openGround } from './kingdom.js';
import { SKY } from './skies.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, rows = [TITLE] } = {}) {
  const W = 11, H = 11, out = [], lines = rows.map(row => [...row].map(char => GLYPH[char]));
  lines.forEach((glyphs, line) => glyphs.forEach((glyph, index) => { const ox = (index - (glyphs.length - 1) / 2) * (W + gap), oy = ((lines.length - 1) / 2 - line) * (H + gap), has = (i, j) => glyph[j]?.[i] === '#';
    glyph.forEach((row, j) => [...row].forEach((char, i) => { if (char === '#') out.push({ i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1) }); })); }));
  const span = (size, count) => size * count + gap * (count - 1); out.w = span(W, Math.max(...lines.map(line => line.length))); out.h = span(H, lines.length); return out;
}
// ═════════ 書名是名牌：一格一塊，刻著家譜裡的字，依序翻成金色 ═════════
const VERTEX = `attribute vec2 corner;attribute vec2 seat;attribute vec4 trait;uniform float shown,lit;varying vec2 vCorner;varying vec4 vTrait;varying float vIn,vTurn,vFace;
  void main(){vIn=smoothstep(0.,.3,shown*1.3-trait.y*.3);float k=clamp((lit*1.18-trait.x)*7.,0.,1.);vTurn=k;float c=cos(k*3.14159);vFace=k;vCorner=corner;vTrait=trait;vec2 box=corner*vec2(.47*max(abs(c),.04),.47+.05*sin(k*3.14159));gl_Position=projectionMatrix*modelViewMatrix*vec4(seat+box,0.,1.);}`;
const FRAGMENT = `varying vec2 vCorner;varying vec4 vTrait;varying float vIn,vTurn,vFace;uniform float uTime;uniform sampler2D atlas;
  void main(){vec2 grain=(floor((vCorner*.5+.5)*14.)+.5)/14.;vec2 p=grain*2.-1.;float rim=max(abs(p.x),abs(p.y)),own=vTrait.y,gold=step(.5,vFace);
    vec2 cell=vec2(mod(vTrait.z,16.),floor(vTrait.z/16.));vec2 inner=clamp((vCorner*.5+.5-.12)/.76,0.,1.);float ink=texture2D(atlas,(cell+vec2(inner.x,1.-inner.y))/16.).a*step(rim,.8);
    float light=(p.y-p.x)*.5,edge=step(.8,rim);vec3 clay=mix(vec3(.30,.26,.34),vec3(.46,.40,.46),own)+edge*light*.22;clay=mix(clay,vec3(.70,.66,.72),ink*.75);
    float wave=.5+.5*sin(uTime*1.3+vTrait.x*18.);vec3 plate=mix(vec3(.80,.52,.12),vec3(1.,.82,.36),clamp(.45+own*.3+light*.5+edge*light*.7+wave*.12,0.,1.));plate=mix(plate,vec3(.26,.12,.03),ink);
    vec3 c=mix(clay,plate*1.12,gold);c+=vec3(1.,.9,.6)*(1.-abs(cos(vTurn*3.14159)))*step(.02,vTurn)*step(vTurn,.98)*.8;gl_FragColor=vec4(c,vIn);}`;
function titleTiles(rows) { // trait = 翻面的先後、自己的亂數、第幾個字
  const grid = cells({ gap: 1.6, rows }), names = Object.values(LINEAGE).slice(0, 4).flatMap(verses => Object.values(verses)).join(' ').split(' ').filter((name, index, all) => all.indexOf(name) === index).join('').replace(/[‧．]/g, ''), glyphs = [], corner = [], seat = [], trait = [], index = [], noise = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  grid.forEach((cell, order) => { const char = names[order % names.length]; let slot = glyphs.indexOf(char); if (slot < 0) { slot = glyphs.length; glyphs.push(char); } const own = noise(cell.i + cell.x * 3, cell.j + cell.y * 5), first = corner.length / 2; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { corner.push(x, y); seat.push(cell.x, cell.y); trait.push(order / grid.length, own, slot % 256, 0); } index.push(first, first + 1, first + 2, first, first + 2, first + 3); });
  const sheet = Object.assign(document.createElement('canvas'), { width: 16 * 36, height: 16 * 36 }), pen = sheet.getContext('2d'); pen.font = '36px Cubic,"PingFang TC",sans-serif'; pen.textBaseline = 'top'; pen.fillStyle = '#fff'; glyphs.slice(0, 256).forEach((char, slot) => pen.fillText(char, slot % 16 * 36, Math.floor(slot / 16) * 36)); const atlas = new T.CanvasTexture(sheet); atlas.flipY = false; atlas.generateMipmaps = true; atlas.minFilter = T.LinearMipmapLinearFilter;
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(corner.length / 2 * 3), 3)); geometry.setAttribute('corner', new T.Float32BufferAttribute(corner, 2)); geometry.setAttribute('seat', new T.Float32BufferAttribute(seat, 2)); geometry.setAttribute('trait', new T.Float32BufferAttribute(trait, 4)); geometry.setIndex(index); return { geometry, atlas, w: grid.w + 1, h: grid.h + 1 };
}
const NIGHT = { ...SKY.night, top: '#0c1434', mid: '#28305c', bot: '#605078', fog: '#3c406c', hemi: '#98a0cc', key: '#a8b0e0', hemiI: 0.76, keyI: 0.7, stars: 0.78, bloom: 0.36, vig: 0.54, dof: 0.16, spark: 0.1 };
const PROMISE = { ...SKY.night, top: '#14204c', mid: '#5c4468', bot: '#e0a060', fog: '#8c6458', hemi: '#ffe0b8', key: '#ffd090', hemiI: 0.98, keyI: 1.05, stars: 0.6, bloom: 0.46, vig: 0.44 };
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.08 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  const tiles = titleTiles(tall ? ['歷代', '志上'] : [TITLE]); openGround(NIGHT, { mood: 'still', place: 'salem', town: null, hill: 1.6, trees: [], grass: 260, sun: null });
  for (const [x, z, kind] of tall ? [[4.6, -5.4, 1], [13.6, -5.8, 2]] : [[-1, -5.6, 1], [2.6, -6.2, 2], [15.4, -5.6, 2], [19, -6, 1]]) new Actor(`tree:olive:${kind}`, x, z, { scale: 0.9 });
  const plan = pattern(MIDDLE, { base: tall ? 1.6 : 1.3, scale: tall ? 0.72 : 0.78, z: -9 }), king = cast('年老的大衛', MIDDLE + (tall ? 0.2 : 0.4), { z: -1, face: 'up', scale: 1.2 }), warm = { k: 0 }; glow(MIDDLE, 4, 1, () => warm.k, { c: '#ffc878', dist: 24, k: 26 });
  spawn(MIDDLE - (tall ? 1.5 : 2), 0.6, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.8 : 3, ly: -lift });
  // 書名：擺在山的上空，大小跟著畫面算；扁的畫面照高度縮小
  const depth = -20, y0 = tall ? 9 : 7, uniforms = { uTime, atlas: { value: tiles.atlas }, shown: { value: 0 }, lit: { value: 0 } }, title = new T.Mesh(tiles.geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: VERTEX, fragmentShader: FRAGMENT }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; title.frustumCulled = false; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = tall ? Math.min(view.w * 0.8, view.h * 0.3 * tiles.w / tiles.h) : Math.min(view.w * 0.6, view.h * 0.27 * tiles.w / tiles.h), tallness = tiles.h * want / tiles.w, goalY = top + tallness / 2 + (tall ? 12 : 8) + lift * view.h, scale = want / (spot(y0, depth).u * tiles.w); title.scale.setScalar(scale);
  for (let i = 0; i < 30; i++) { const now = spot(title.position.y, depth); title.position.y += (now.py - goalY) / now.u; }
  onUpdate(dt => { if (R() < dt * (1 + uniforms.lit.value * 16)) P().emit({ x: MIDDLE + (R() - 0.5) * 18, y: 1.2 + R() * 5, z: -4 + R() * 4, vx: 0.2, vy: 0.7, life: 3, size: 0.05, color: uniforms.lit.value > 0.3 ? '#ffd880' : '#a0acd8', bright: 1.3, sw: 0.6 }); });
  dawn(1.6); bg((async () => { await wait(0.5); play('wind'); await tween(1.8, t => { uniforms.shown.value = t; }, t => t); })());
  let risen = false;
  const reveal = () => { if (risen) return; risen = true; king.face('pray'); play('chime'); later(0.5, () => play('harp')); later(1.6, () => play('chime')); bg(tweenEnv(PROMISE, 3.4)); bg(tween(3, t => { warm.k = t * 0.7; })); bg(tween(3.6, t => { uniforms.lit.value = t; }, t => t)); later(0.4, () => bg(plan.draw(1, 4.4))); };
  return { reveal, enter: () => {
    if (uniforms.shown.value < 1) bg(tween(0.6, t => { uniforms.shown.value = Math.max(uniforms.shown.value, t); }));
    reveal(); const from = title.position.y, to = from + lift * view.h / spot(from, depth).u; if (lift) bg(tween(1.8, t => { title.position.y = lerp(from, to, t); })); // 書名升回原來的高度
    return dock({ y: to, z: depth, w: tiles.w * scale, h: tiles.h * scale * (tall ? 1.2 : 2) }, 1.8);
  } };
}
