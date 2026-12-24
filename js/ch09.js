// 歷代志上第九章：回到耶路撒冷的人，每日早晨開殿的門
import { Actor, Beast, P2, bg, enter, fade, glint, glow, later, people, play, setMood, tally, tweenEnv, until, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { reachEach } from './deeds.js';
import { openGround } from './kingdom.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { templeCourt } from './temple.js';
import { lineage, nameWall, roll } from './names.js';
import { singers } from './choir.js';

async function backHome() {
  openGround({ ...SKY.night, place: 'salem', stars: 0.6 }, { mood: 'hold', width: 150, path: 0.9, town: 26, trees: [[-7, -5.6, 'olive'], [18, -5.8, 'olive'], [40, -5.6, 'olive']] }); const folk = people((P2() ? [6, 7.3, 8.6, 9.9, 11.2] : [3, 4.4, 5.8, 7.2, 8.6, 10, 11.4]).map((x, index) => [['father', 'mother', 'judge', 'boy', 'priest', 'youth', 'widow'][index], x, -0.9 - index % 2 * 0.4, ['clay', 'teal', 'wool', 'sky', 'linen', 'moss', 'dim'][index], index === 3 ? 0.7 : 1]), { sp: 0.5 }), donkey = new Beast('donkey', P2() ? 12.8 : 13.4, -1, { sp: 0.5 }), list = lineage(4, 8).filter(({ name }) => !['猶大', '便雅憫'].includes(name)); bg(donkey.go(donkey.p.x + 6)); folk.forEach(person => bg(walkTo(person, person.p.x + 6, person.p.z))); await arrive(10.4, '跟上回家的隊伍');
  await tell(1, 3, { '被擄到巴比倫': 'low', '先從巴比倫回來': () => { bg(tweenEnv({ ...SKY.dawn }, 7)); play('harp'); setMood('light'); }, '住在耶路撒冷的有': 'chime' }, { endHold: 0.6 }); const wall = nameWall(10.4, list, { tone: 'wood', bottom: P2() ? 5.2 : 4.3 });
  await tell(4, 9, { ...roll(4, 8, (name, index) => wall.light(index), list), '六百九十人': () => { bg(tally('', 0, 690, '人', 1.4)); }, '九百五十六名': () => { bg(tally('', 0, 956, '名', 1.4)); play('horn'); } }, { endHold: 2.4 }); await close();
}

async function priestsReturn() {
  templeCourt(SKY.morning, { stage: 3, centre: 15, pillars: false, mood: 'city' }); const priests = people([['priest', 8, -1, 'linen'], ['priestb', 9.4, -1.2, 'linen'], ['mason', 13, -1.4, 'clay']]), list = lineage(10, 16).filter(({ name }) => !['利未'].includes(name)), wall = nameWall(10.4, list, { tone: 'gold', bottom: P2() ? 5.8 : 4.6 }); priests[2].face('smith'); new Actor('hallstone', 11.6, -1, { scale: 0.42 }); await arrive(10.4, '走到正在修的殿前');
  await tell(10, 16, { ...roll(10, 16, (name, index) => wall.light(index), list), '一千七百六十人': () => { bg(tally('', 0, 1760, '人', 1.4)); }, '神殿使用之工': 'dig', '住在尼陀法人的村莊': 'step' }, { endHold: 2.2 }); await close();
}

async function openTheGates() {
  // 天還沒亮，拿鑰匙把四個門一個一個打開
  openGround({ ...SKY.night, place: 'salem', stars: 0.7 }, { mood: 'still', trees: [], width: 150, town: null }); const gates = [6, 13.4, 20.8, 28.2].map((x, index) => { const gate = new Actor('templegate', x, -3.4, { scale: 0.62 }); gate.side = ['東', '西', '北', '南'][index]; return gate; }); for (let i = -2; i < 6; i++) new Actor('courtwall', i * 11.9, -4, { sink: 0, y: 0.72, shadow: false }); const keeper = cast('守門的', 9.6, { z: -1 }), list = lineage(17, 21).filter(({ name }) => !['利未'].includes(name)); await arrive(10.4, '走到守門的人身邊');
  const wall = nameWall(10.4, list, { tone: 'wood', top: P2() ? 9.4 : 6.5, bottom: P2() ? 6 : 5 }); holding(keeper, 'keyring', { dx: 0.4, dy: 0.4, scale: 0.4 });
  await tell(17, 21, { ...roll(17, 21, (name, index) => wall.light(index), list), '守門的是沙龍': () => { keeper.named(2.4); play('chime'); }, '也與他同在': () => { const light = heaven(9.6, { rest: 0.3 }); light.pulse(2.4); } });
  await tell(22, 26, { '二百一十二名': () => { bg(tally('', 0, 212, '名', 1.4)); }, '東西南北': () => { gates.forEach((gate, index) => later(index * 0.4, () => { glint(gate.p.x, 5, -3, '#ffe2a0', 16); play('pop'); })); }, '每七日來': 'step' }, { endHold: 0.4 }); wall.clear(0.8);
  let told = false, opened = 0; const keys = gates.map((gate, index) => { const key = new Actor('keyring', gate.p.x + 0.4, index % 2 ? 0.7 : 0.2, { scale: 0.5, y: 1.1, sink: 0, edge: '#ffe2a0' }); key.gate = gate; return key; }); await fade(1, 0.5); bg(fade(0, 0.9)); enter(-1.6, 1.9, -5.6, 34, 3.9, 1.4); bg(tell(27, 27, { '要每日早晨開門': 'chime' }, { endHold: 1.2 }).then(() => { told = true; }));
  await reachEach(keys, '用鑰匙把四個門打開', key => { play('creak'); key.remove(); const gate = key.gate; opened += 1; gate.remove(); new Actor('templegate:open', gate.p.x, -3.4, { scale: 0.62 }); glow(gate.p.x, 2.6, -1.6, () => 1, { c: '#ffe0a0', dist: 13, k: 20 }); glint(gate.p.x, 2.4, -2.6, '#fff0c0', 40); bg(tweenEnv(opened < 4 ? { ...SKY.dawn, stars: 0.5 - opened * 0.12, hemiI: 0.76 + opened * 0.08 } : { ...SKY.morning }, 2)); if (opened === 4) { play('light'); play('harp'); setMood('light'); } }, 1.6); await until(() => told && opened >= 4); await wait(1.4); await close();
}

async function dayAndNight() {
  cedarHall({ mood: 'city', throne: null }); [5.4, 15.4].forEach(x => new Actor('storeshelf', x, -2.6, { scale: 0.64 })); new Actor('goldtable', 10.6, -2.2, { scale: 0.8 }); new Actor('showbread', 10.6, -2, { y: 2, scale: 0.7, sink: 0, shadow: false }); const men = people([['levite', 8, -1, 'linen'], ['leviteb', 12.8, -1.2, 'linen']]); await arrive(10.4, '走進殿旁邊的倉庫');
  await tell(28, 32, { '按著數目拿出拿入': () => { play('clang'); men.forEach(person => person.face('up')); }, '細麵、酒、油': () => { const row = pictureRow(['meal', 'oilcruse', 'spicejars'], 10.4, pictureHeight() + 0.2, { size: 1.6 }); row.show(); later(5, () => row.hide()); play('chime'); }, '管理陳設餅的': () => { glint(10.6, 2.6, -1.8, '#ffe2a0', 24); play('harp'); } }, { endHold: 0.6 }); await close(0.9);
  const night = await changeScene(() => { palaceRoof({ ...SKY.night, stars: 0.7 }, { mood: 'night', lamps: 40 }); return singers(10.6, { count: P2() ? 5 : 8, z: -1.2 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(33, 34, { '歌唱的有利未人的族長': () => { night.sing(1); }, '晝夜供職': () => { play('harp'); bg(tweenEnv({ ...SKY.dawn }, 5)); }, '住在耶路撒冷': 'chime' }, { endHold: 3 }); await close();
}

async function kishAndSaul() {
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'hold', trees: [[-7, -5.6, 'veg:cedar:2'], [26, -5.8, 'veg:cedar:2']], hill: 1.8 }); const king = cast('掃羅王', P2() ? 8 : 6.8, { z: -0.9 }), prince = cast('約拿單', P2() ? 13.2 : 14.6, { z: -0.9, flip: true }), list = lineage(35, 44), sky = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 5 : 4.2 }); await arrive(10.4, '走到掃羅和約拿單身邊');
  await tell(35, 44, { ...roll(35, 44, (name, index) => sky.light(index), list), '基士生掃羅': () => { king.named(2.6); play('horn'); }, '約拿單的兒子是': () => { prince.named(2.4); play('harp'); }, '這都是亞悉的兒子': () => { bg(tweenEnv({ ...SKY.storm }, 5)); play('low'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [backHome, priestsReturn, openTheGates, dayAndNight, kishAndSaul];
