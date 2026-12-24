// 歷代志上第五章：約旦河東的支派，在陣上呼求上帝
import { Beast, P2, bg, later, people, play, setMood, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { lineage, nameWall, roll, standard, standards } from './names.js';
import { army, troopSize } from './battle.js';

async function birthright() {
  openGround({ ...SKY.morning, place: 'moabhighland' }, { mood: 'land', trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']] }); const flags = standards(['流便', '約瑟', '猶大'], 10.8, { rows: 1, spacing: P2() ? 2.6 : 3.4, z: -2.4 }), list = lineage(3, 10).filter(({ name }) => !['以色列', '流便', '亞述'].includes(name)), light = heaven(10.8, { rest: 0.2 }); await arrive(10.4, '走到流便的旗子前面');
  await tell(1, 2, { '長子原是流便': () => { flags.light('流便'); play('horn'); }, '歸了約瑟': () => { flags.light('約瑟'); play('chime'); }, '君王也是從他而出': () => { flags.light('猶大'); light.pulse(2.4); play('harp'); } }, { endHold: 0.8 });
  const wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 5.4 : 4.6 });
  await tell(3, 10, { ...roll(3, 10, (name, index) => wall.light(index), list), '牲畜增多': () => { const herd = [18, 20, 22].map((x, index) => new Beast('ox', x, -0.9 - index % 2 * 0.4, { flip: true, sp: 1.8 })); herd.forEach((beast, index) => bg(beast.go(12 + index * 1.8))); play('rumble'); } }, { endHold: 2.4 }); await close();
}

async function bashan() {
  openGround({ ...SKY.noon, place: 'bashan' }, { mood: 'land', trees: [[-7, -5.6, 'oak'], [4, -5.8, 'oak'], [18.6, -5.4, 'oak'], [27, -5.8, 'oak']], grass: 800 }); const flag = standard('迦得', 15.4, -1.8), list = lineage(11, 17).filter(({ name }) => !['迦得', '流便', '以色列', '猶大'].includes(name)), wall = nameWall(10.4, list, { tone: 'wood', bottom: P2() ? 5 : 4.2 }), oxen = [7.6, 10, 12.6].map((x, index) => new Beast('ox', x, -1.4 + index % 2 * 0.5, { flip: index === 1 })); void oxen; await arrive(10.4, '走到巴珊的牧場');
  await tell(11, 17, { ...roll(11, 17, (name, index) => wall.light(index), list), '迦得的子孫': () => flag.shine(), '都載入家譜': 'scribble' }, { endHold: 2.4 }); await close();
}

async function criedOutInBattle() {
  openGround({ ...SKY.dust, place: 'gilead' }, { mood: 'war', width: 130, trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']] }); const flags = ['流便', '迦得', '瑪拿西'].map((name, index) => standard(name, (P2() ? 7 : 4.6) + index * (P2() ? 1.4 : 2), -2.6)), men = army('israel', troopSize(5, 9), P2() ? 6.4 : 4.4, { spacing: P2() ? 0.95 : 1.05, z: -1 }), light = heaven(10.4, { rest: 0.2, width: 1 }); await arrive(10.4, '走到三個支派的軍隊旁邊');
  await tell(18, 19, { '流便人、': () => flags.forEach((flag, index) => later(index * 0.5, () => flag.shine())), '四萬四千七百六十名': () => { bg(tally('勇士', 0, 44760, '名', 2)); play('drum'); }, '與夏甲人': 'horn' });
  await tell(20, 20, { '在陣上呼求': () => { men.forEach(person => person.face('pray')); setMood('still'); play('breath'); }, '倚賴': () => { play('heart'); light.pulse(2.6); }, '就應允他們': () => { light.pulse(3.4); play('light'); play('harp'); men.forEach(person => person.face('up')); bg(tweenEnv({ ...SKY.gold }, 4)); } });
  const beasts = ['camel', 'sheep', 'donkey', 'camel', 'sheep'].map((kind, index) => new Beast(kind, 22 + index * 2, -0.3 + index % 2 * 0.4, { flip: true, sp: 1.6 }));
  await tell(21, 22, { '駱駝五萬': () => { beasts.forEach(beast => bg(beast.go(beast.p.x - 36))); play('step'); }, '出乎': 'chime', '直到被擄的時候': 'low' }, { endHold: 2.4 }); await close();
}

async function carriedEast() {
  openGround({ ...SKY.gold, place: 'snowland' }, { mood: 'hold', trees: [[-7, -5.6, 'cypress'], [26, -5.8, 'cypress']] }); const list = lineage(23, 24).filter(({ name }) => name !== '瑪拿西'), wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 5.2 : 4.4 }), flag = standard('瑪拿西', 14.8, -1.8), chiefs = people([['soldier', 8, -1, 'moss'], ['officer', 9.4, -1.2, 'clay'], ['soldier', 10.8, -1, 'ochre']]); void chiefs; await arrive(10.4, '走到黑門山下');
  await tell(23, 24, { ...roll(23, 24, (name, index) => wall.light(index), list), '瑪拿西半支派': () => flag.shine(), '是有名的人': 'horn' }, { endHold: 0.8 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.ash, place: 'aramdry' }, { mood: 'grief', width: 150, path: 0.9, trees: [] }); const folk = people((P2() ? [5.6, 6.9, 8.2, 9.5, 10.8] : [3, 4.4, 5.8, 7.2, 8.6, 10, 11.4]).map((x, index) => [['father', 'mother', 'judge', 'boy', 'youth', 'widow', 'father'][index], x, -0.9 - index % 2 * 0.4, ['dim', 'ash', 'wool', 'sack', 'clay', 'dim', 'ash'][index], index === 3 ? 0.7 : 1]), { sp: 0.42 }), guards = people([['assyrian', 13, -1, 'iron'], ['assyrianb', P2() ? 4.2 : 1.4, -1.2, 'crimson']], { sp: 0.42 }); guards.forEach(person => holding(person, 'spear', { dx: 0.42, dy: 0.12, scale: 0.84 })); return [...folk, ...guards]; }, { dark: 0.1 }); standBy(10.4); road.forEach(person => bg(walkTo(person, person.p.x + 11, person.p.z)));
  await tell(25, 26, { '他們得罪了': 'low', '激動亞述王': 'drum', '擄到哈臘': () => { play('flute'); play('step'); }, '直到今日還在那裡': 'wind' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [birthright, bashan, criedOutInBattle, carriedEast];
