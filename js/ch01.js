// 歷代志上第一章：從亞當起，念到誰，誰的名字就亮起來
import { Actor, Beast, P2, bg, fire, people, petals, play, vanish } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { lineage, nameStars, nameStones, nameTree, nameWall, roll } from './names.js';

async function adam() {
  openGround({ ...SKY.dawn, place: 'eden' }, { mood: 'eden', trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']] }); const tree = nameTree(11.6, lineage(1, 4)), first = cast('亞當', P2() ? 8.8 : 8, { z: -1 }), light = heaven(11.6, { rest: 0.3 }); await arrive(10.4, '走到掛著名字的大樹下');
  await tell(1, 4, { ...roll(1, 4, (name, index) => tree.light(index)), '亞當': () => { first.named(2.4); first.face('up'); light.pulse(2.2); play('harp'); }, '挪亞生閃': () => { play('chime'); petals(11.6, 30); } }, { hold: 1, endHold: 3 }); await close();
}

async function nations() {
  openGround({ ...SKY.morning, place: 'shinar' }, { mood: 'land', width: 210, path: 0.8, grass: 700, trees: [[-7, -5.6, 'palm'], [22, -5.8, 'palm'], [50, -5.8, 'cypress'], [78, -5.6, 'palm']] }); const sons = nameStones(lineage(5, 7), 6.6), ham = nameStones(lineage(8, 12), 33), canaan = nameStones(lineage(13, 16), 63), hunter = cast('寧錄', 38.4, { z: -0.7, garb: 'iron' }); holding(hunter, 'bow', { dx: 0.4, dy: 0.3, scale: 0.6 }); await setOut(-3.6);
  await walkAndListen([
    [9.4, '走到雅弗的子孫那裡', 5, 7, roll(5, 7, (name, index) => sons.light(index))],
    [35.6, '走到含的子孫那裡', 8, 12, { ...roll(8, 12, (name, index) => ham.light(index)), '世上英雄之首': () => { hunter.named(2.6); play('horn'); } }],
    [65.4, '走到迦南的子孫那裡', 13, 16, roll(13, 16, (name, index) => canaan.light(index))],
  ]); await close();
}

async function abram() {
  openGround({ ...SKY.night, place: 'haran', stars: 0.7 }, { mood: 'night', trees: [[-7, -5.6, 'oak'], [25, -5.8, 'oak']], town: null }); new Actor('tent:2', 15.6, -3, { scale: 0.8 }); fire(13.6, -1.4, 0.8, 0.4, 1); const old = cast('亞伯拉罕', 11, { z: -1, face: 'up' }), list = lineage(17, 28), sky = nameStars(10.4, list); await arrive(10.4, '走到亞伯蘭的帳棚旁邊');
  await tell(17, 28, { ...roll(17, 28, (name, index) => sky.light(index), list), '那時人就分地居住': () => { play('wind'); }, '就是亞伯拉罕': () => { old.named(2.8); const light = heaven(11, { rest: 0.4 }); light.pulse(3); play('harp'); }, '亞伯拉罕的': 'chime' }, { endHold: 3.4 }); await close();
}

async function tents() {
  openGround({ ...SKY.gold, place: 'paran' }, { mood: 'land', trees: [[-7, -5.6, 'palm'], [26, -5.8, 'palm']] }); [[3, -4.6], [8.6, -5], [14, -4.6], [19.4, -5]].forEach(([x, z], index) => new Actor('tent:' + (1 + index % 4), x, z, { scale: 0.9 })); const camels = [15.6, 17.8].map(x => new Beast('camel', x, -1.6, { flip: true })), folk = people([['father', 8.6, -1, 'ochre'], ['mother', 9.8, -1.2, 'teal'], ['boy', 10.8, -0.9, 'sky', 0.7], ['stranger', 13, -1.1, 'plum']]), list = lineage(29, 42), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 4.4 : 3.8 }); void camels; void folk; await arrive(10.4, '走到以實瑪利的帳棚中間');
  await tell(29, 42, { ...roll(29, 42, (name, index) => wall.light(index), list), '以撒的兒子是以掃和以色列': 'harp' }, { endHold: 2.6 }); await close();
}

async function edom() {
  openGround({ ...SKY.ember, place: 'seir' }, { mood: 'hold', trees: [], hill: 1.4 }); new Actor('throne', 12, -2.4, { scale: 0.92 }); const kings = [[43, '比拉'], [44, '約巴'], [45, '戶珊'], [46, '哈達'], [47, '桑拉'], [48, '掃羅'], [49, '巴勒‧哈南'], [50, '哈達']].map(([verse, name]) => ({ verse, name })), garbs = ['clay', 'plum', 'ochre', 'iron', 'moss', 'azure', 'purple', 'crimson'], guards = people([['soldier', 9, -1.2, 'clay'], ['soldier', 15, -1.2, 'clay']]); void guards; let king = null; const sit = (name, index) => { const before = king; king = people([['edomite', 12, -1.5, garbs[index]]])[0]; king.face('sit'); king.a.u.uBirth.value = 0.001; if (before) bg(vanish(before, 0.5)); bg(king.a.birth(0.8)); callOut(king, name, 2.6); play('horn'); }; await arrive(10.4, '走到西珥的山中');
  await tell(43, 50, { ...roll(43, 50, sit, kings), '殺敗米甸人': 'drum' }, { endHold: 1 });
  const list = lineage(51, 54), wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 4.6 : 4.2 });
  await tell(51, 54, roll(51, 54, (name, index) => wall.light(index), list), { endHold: 3 }); await close(1.6);
}

export const SCENES = [adam, nations, abram, tents, edom];
