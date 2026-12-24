// 歷代志上第四章：雅比斯求告上帝，和做工的人、牧羊的人
import { Actor, Beast, P2, bg, glint, later, look, people, petals, play, setMood, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { lineage, nameTree, nameWall, roll, standard } from './names.js';

async function hillsOfJudah() {
  openGround({ ...SKY.morning, place: 'judea' }, { mood: 'land', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']] }); const list = lineage(1, 8), tree = nameTree(11.4, list, { tree: 'tree:olive:4' }), pair = people([['mother', 7.8, -1, 'teal'], ['maid', 6.6, -1.2, 'plum']]); await arrive(10.4, '走到猶大山地的橄欖樹下');
  await tell(1, 8, { ...roll(1, 8, (name, index) => tree.light(index), list), '一名希拉': () => { callOut(pair[0], '希拉', 2); }, '一名拿拉': () => { callOut(pair[1], '拿拉', 2); } }, { endHold: 2.4 }); await close();
}

async function jabez() {
  // 求告的時候，兩塊界石往兩邊移開，田就寬闊了
  openGround({ ...SKY.dusk, place: 'bethlehem' }, { mood: 'still', trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); const mother = cast('雅比斯的母親', 8.4, { z: -1 }), child = cast('雅比斯', 9.8, { z: -0.9, scale: 0.6 }), stones = [8, 13].map(x => new Actor('landmark', x, -2.6, { scale: 0.7 })), grass = { k: 0 }; void grass; await arrive(10.4, '走到雅比斯的家');
  await tell(9, 9, { '更尊貴': () => { child.named(2.4); play('chime'); }, '我生他甚是痛苦': () => { mother.named(2.2); mother.face('glum'); play('flute'); } }, { endHold: 0.6 }); await close(0.9);
  const field = await changeScene(() => { openGround({ ...SKY.night, place: 'bethlehem', stars: 0.7 }, { mood: 'still', trees: [[-9, -5.8, 'olive'], [30, -5.8, 'olive']] }); const man = cast('雅比斯', 10.4, { z: -1, face: 'pray' }), posts = [8.6, 12.2].map(x => new Actor('landmark', x, -2.2, { scale: 0.8 })), ears = Array.from({ length: P2() ? 14 : 26 }, (_, index) => { const side = index % 2 ? 1 : -1, far = 0.7 + Math.floor(index / 2) * (P2() ? 0.6 : 0.62); return new Actor('crop', 10.4 + side * far, -2.6 - index % 3 * 0.5, { scale: 1 }); }); return { man, posts, ears, light: heaven(10.4, { rest: 0.5 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 10, { '求告以色列的': () => { field.man.named(2.4); play('harp'); }, '甚願你賜福與我': () => { field.light.pulse(2.6); play('light'); }, '擴張我的境界': () => { play('rumble'); const reach = P2() ? 4 : 7.4; bg(tween(5, t => { field.posts[0].p.x = 8.6 - (reach - 1.8) * t; field.posts[1].p.x = 12.2 + (reach - 1.8) * t; })); field.ears.forEach((ear, index) => later(index * 0.16, () => { bg(tween(3, t => { ear.u.uFrame.value = Math.min(3, Math.floor(t * 4)); })); })); bg(tweenEnv({ ...SKY.dawn }, 7)); }, '常與我同在': () => { field.light.pulse(3); play('heart'); }, '就應允他所求的': () => { field.man.face('up'); setMood('light'); petals(10.4, 50); play('harp'); play('horn'); } }, { endHold: 4 }); await close(1.2);
}

async function craftsmen() {
  village({ ...SKY.noon, place: 'judea' }, { mood: 'city', centre: 10 }); [34, 40, 62, 69].forEach((x, index) => new Actor('roofhouse', x, -5, { scale: 0.7 + index % 2 * 0.08 })); const rows = P2() ? 3 : 2, one = nameWall(9.4, lineage(11, 16), { tone: 'wood', top: P2() ? 8 : 6, bottom: P2() ? 4.6 : 3.8 }), two = nameWall(36.4, lineage(17, 20), { tone: 'wood', top: P2() ? 8 : 6, bottom: P2() ? 4.6 : 3.8, ahead: false }), three = nameWall(64.4, lineage(21, 23).filter(({ name }) => name !== '猶大'), { tone: 'clay', top: P2() ? 7.4 : 5.8, bottom: P2() ? 4.6 : 3.8, ahead: false }); void rows;
  const smiths = people([['cutter', 8, -1.2, 'moss'], ['mason', 12, -1.4, 'clay']]), princess = people([['maid', 37.6, -1, 'coloured']])[0], weaver = people([['mother', 61.8, -1, 'teal']])[0], potter = cast('窯匠', 67.4, { z: -1.1 }); smiths.forEach(person => person.face('smith')); new Actor('logs', 10, -1, { scale: 0.6 }); new Actor('loom', 63.4, -1.6, { scale: 0.9 }); new Actor('potterswheel', 66, -0.9, { scale: 0.8 }); new Actor('jarrow', 69.4, -1.4, { scale: 0.8 }); potter.face('side', true); await setOut(-3.6);
  await walkAndListen([
    [9.4, '走到匠人的家門口', 11, 16, { ...roll(11, 16, (name, index) => one.light(index)), '他們都是匠人': () => { play('dig'); smiths.forEach(person => glint(person.p.x + 0.5, 1.7, -1, '#ffe0a0', 12)); } }],
    [36.4, '走到米列的家門口', 17, 20, { ...roll(17, 20, (name, index) => two.light(index)), '法老女兒比提雅': () => { callOut(princess, '比提雅', 2.8); play('harp'); } }],
    [64.4, '走到織布和做瓦器的地方', 21, 23, { ...roll(21, 23, (name, index) => three.light(index), lineage(21, 23).filter(({ name }) => name !== '猶大')), '織細麻布的各家': () => { callOut(weaver, '織布的人', 2.4); play('creak'); }, '這些人都是窯匠': () => { potter.named(2.8); play('thud'); glint(66, 1.8, -0.6, '#ffc890', 20); }, '為王做工': 'chime' }],
  ]); await close();
}

async function townsOfSimeon() {
  openGround({ ...SKY.dust, place: 'negev' }, { mood: 'land', trees: [[-7, -5.6, 'palm'], [25, -5.8, 'palm']], town: 18 }); const list = lineage(24, 33).filter(({ name }) => !['猶大', '大衛'].includes(name)), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 4.8 : 4 }), flag = standard('西緬', 14.6, -1.8), folk = people([['father', 8.4, -1, 'moss'], ['mother', 9.6, -1.2, 'rose'], ['boy', 10.6, -0.9, 'sky', 0.7], ['girl', 11.5, -1, 'teal', 0.66]]); void folk; await arrive(10.4, '走到南地西緬人的城邑');
  await tell(24, 33, { ...roll(24, 33, (name, index) => wall.light(index), list), '西緬的兒子是': () => flag.shine(), '十六個兒子': 'pop', '他們都有家譜': () => { glimpse('bookroll', 10.4, pictureHeight(), { size: 1.7, seconds: 4 }); play('scribble'); } }, { endHold: 2.4 }); await close();
}

async function wideAndQuiet() {
  openGround({ ...SKY.gold, place: 'negev' }, { mood: 'land', width: 150, path: 0.8, trees: [[-7, -5.6, 'palm'], [14, -5.8, 'oak'], [52, -5.6, 'oak'], [64, -5.8, 'oak']], grass: 900 }); const list = lineage(34, 37), wall = nameWall(9.4, list, { tone: 'wood', bottom: P2() ? 4.8 : 4 }), flock = Array.from({ length: P2() ? 7 : 11 }, (_, index) => new Beast(index % 4 === 3 ? 'goat' : 'sheep', 36 + index * 1.4, -1.6 + index % 3 * 0.9, { flip: index % 2 > 0, sp: 0.6 })), keepers = people([['father', 38, -0.6, 'moss'], ['youth', 44.6, -1, 'clay']]); void keepers; flock.forEach((beast, index) => bg(beast.go(beast.p.x + (index % 2 ? -1.4 : 1.4)))); await setOut(-3.6);
  await walkAndListen([
    [9.4, '走到西緬族長那裡', 34, 38, roll(34, 37, (name, index) => wall.light(index), list)],
    [41, '走到平原東邊的草場', 39, 40, { '尋找牧放羊群的草場': 'step', '又寬闊又平靜': () => { play('harp'); play('sheep'); petals(41, 50); const light = heaven(41, { rest: 0.4 }); light.pulse(2.6); } }],
  ]); look(41, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(41, 43, { '希西家年間': 'horn', '就住在他們的地方': 'low', '上西珥山': () => { bg(tweenEnv({ ...SKY.dusk }, 4)); play('drum'); }, '直到今日': 'flute' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [hillsOfJudah, jabez, craftsmen, townsOfSimeon, wideAndQuiet];
