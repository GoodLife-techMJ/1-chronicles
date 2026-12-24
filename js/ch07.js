// 歷代志上第七章：各支派大能的勇士，和以法蓮家裡的哀傷
import { Actor, P2, bg, dustUp, glint, later, people, play, setMood, tally } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { home } from './town.js';
import { openGround } from './kingdom.js';
import { lineage, nameWall, roll, standard, standards } from './names.js';
import { army, troopSize } from './battle.js';

async function issachar() {
  openGround({ ...SKY.noon, place: 'jezreel' }, { mood: 'land', trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']], grass: 800 }); const flag = standard('以薩迦', 15.6, -1.8), men = army('israel', troopSize(3, 5), P2() ? 7.4 : 6.6, { spacing: 1.1, z: -1 }), list = lineage(1, 5).filter(({ name }) => !['以薩迦', '大衛'].includes(name)), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 5 : 4.2 }); void men; await arrive(10.4, '走到以薩迦的旗子前面');
  await tell(1, 5, { ...roll(1, 5, (name, index) => wall.light(index), list), '以薩迦的兒子是': () => flag.shine(), '二萬二千六百名': () => { bg(tally('', 0, 22600, '名', 1.6)); play('drum'); }, '三萬六千人': () => { bg(tally('', 0, 36000, '人', 1.6)); }, '八萬七千人': () => { bg(tally('', 0, 87000, '人', 1.8)); play('horn'); } }, { endHold: 2.4 }); await close();
}

async function benjamin() {
  openGround({ ...SKY.dust, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']] }); const flag = standard('便雅憫', 15.4, -1.8), archers = people([['soldier', 7.6, -1, 'moss'], ['soldier', 9, -1.2, 'clay'], ['soldier', 10.4, -1, 'plum']]), list = lineage(6, 12).filter(({ name }) => name !== '便雅憫'), wall = nameWall(10.4, list, { tone: 'wood', bottom: P2() ? 5 : 4.2 }); archers.forEach(person => holding(person, 'bow', { dx: 0.42, dy: 0.2, scale: 0.56 })); await arrive(10.4, '走到便雅憫的弓箭手旁邊');
  await tell(6, 12, { ...roll(6, 12, (name, index) => wall.light(index), list), '便雅憫的兒子是': () => flag.shine(), '二萬二千零三十四人': () => { bg(tally('', 0, 22034, '人', 1.6)); play('drum'); }, '二萬零二百人': () => { bg(tally('', 0, 20200, '人', 1.6)); }, '一萬七千二百人': () => { bg(tally('', 0, 17200, '人', 1.6)); play('horn'); archers.forEach(person => person.face('up')); } }, { endHold: 2.4 }); await close();
}

async function manasseh() {
  openGround({ ...SKY.gold, place: 'gilead' }, { mood: 'land', trees: [[-7, -5.6, 'oak'], [26, -5.8, 'oak']] }); const flags = standards(['拿弗他利', '瑪拿西'], 14.8, { rows: 1, spacing: 1.6, z: -2 }), sisters = people(Array.from({ length: P2() ? 4 : 5 }, (_, index) => [['maid', 'mother', 'girl', 'maid', 'mother'][index], 7.4 + index * 1.05, -0.9 - index % 2 * 0.35, ['rose', 'teal', 'sun', 'plum', 'sky'][index], 0.94])), list = lineage(13, 19).filter(({ name }) => !['拿弗他利', '瑪拿西', '但'].includes(name)), wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 5.2 : 4.3 }); await arrive(10.4, '走到基列的山坡');
  await tell(13, 19, { ...roll(13, 19, (name, index) => wall.light(index), list), '拿弗他利的兒子是': () => flags.light('拿弗他利'), '瑪拿西的兒子亞斯列': () => flags.light('瑪拿西'), '但有幾個女兒': () => { sisters.forEach((person, index) => later(index * 0.2, () => { person.face('up'); sparkle(person, '#ffd8e8', 10); })); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function ephraimWept() {
  home({ ...SKY.dusk }, { centre: 26, family: false, table: false, day: true, door: 40, lamps: [6.4, 14.6] }); setMood('hold'); const father = cast('以法蓮', 11, { z: -1.1 }), list = lineage(20, 21), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 5.4 : 4.4 }); await arrive(8.4, '走進以法蓮的家');
  await tell(20, 21, { ...roll(20, 21, (name, index) => wall.light(index), list), '迦特人殺了': () => { father.face('glum'); play('low'); setMood('grief'); } }, { endHold: 0.6 }); wall.clear(1.4); const kin = people([['judge', 3, -0.9, 'wool'], ['father', 1.8, -1.2, 'clay'], ['mother', 0.6, -0.9, 'teal']], { sp: 1.4 });
  await tell(22, 23, { '悲哀了多日': () => { father.named(2.6); weep(father, 10); play('flute'); }, '都來安慰他': () => { kin.forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.1, person.p.z))); play('step'); }, '生了一子': () => { const baby = new Actor('basketwide', 12.4, -0.7, { scale: 0.5 }); glint(baby.p.x, 1.4, -0.5, '#ffe2a0', 20); play('chime'); setMood('hold'); }, '起名叫比利亞': 'heart' }, { endHold: 0.8 }); await close(0.9);
  const site = await changeScene(() => { openGround({ ...SKY.morning, place: 'ephraimhills' }, { mood: 'city', trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); const towers = [[8.4, -3.6, 1], [14.4, -4, 2]].map(([x, z, kind]) => new Actor('tower:' + kind, x, z, { scale: 0.8, birth: 0.001 })); return { towers, builder: cast('舍伊拉', 11.2, { z: -1 }), men: people([['mason', 7, -1.2, 'clay'], ['cutter', 13.4, -1.2, 'moss']]) }; }, { dark: 0.1 }); standBy(10.4); site.men.forEach(person => person.face('smith')); const kinWall = nameWall(10.4, lineage(24, 27).filter(({ name }) => name !== '舍伊拉'), { tone: 'wood', bottom: P2() ? 6 : 4.7, top: P2() ? 9 : 6.4 }), kinList = lineage(24, 27).filter(({ name }) => name !== '舍伊拉');
  await tell(24, 29, { ...roll(24, 27, (name, index) => kinWall.light(index), kinList), '他的女兒名叫舍伊拉': () => { site.builder.named(3); site.towers.forEach((tower, index) => later(index * 1.2, () => { bg(tower.birth(1.6)); play('thud'); dustUp(tower.p.x, 2, 20); })); }, '嫩的兒子是約書亞': () => { const light = heaven(11.2, { rest: 0.3 }); light.pulse(2.6); play('horn'); play('harp'); }, '以法蓮人的地業': 'chime', '住在這些地方': 'step' }, { endHold: 2.6 }); await close();
}

async function asher() {
  openGround({ ...SKY.dawn, place: 'coast' }, { mood: 'sea', trees: [[-7, -5.6, 'olive'], [4, -5.8, 'olive'], [19, -5.4, 'olive'], [27, -5.8, 'olive']] }); const flag = standard('亞設', 15.4, -1.8), sister = people([['maid', 8, -1, 'rose']])[0], men = army('israel', troopSize(3, 5), 9.8, { spacing: 1, z: -1.2 }), list = lineage(30, 40).filter(({ name }) => name !== '亞設'), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 5 : 4.1 }); await arrive(10.4, '走到靠海的亞設地');
  await tell(30, 40, { ...roll(30, 40, (name, index) => wall.light(index), list), '亞設的兒子是': () => flag.shine(), '他們的妹子西拉': () => { callOut(sister, '西拉', 2.6); play('chime'); }, '二萬六千人': () => { bg(tally('', 0, 26000, '人', 1.6)); men.forEach(person => person.face('up')); play('horn'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [issachar, benjamin, manasseh, ephraimWept, asher];
