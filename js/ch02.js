// 歷代志上第二章：猶大支派的家譜，數到大衛
import { Actor, Beast, P2, bg, glint, onUpdate, people, petals, play, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { lineage, nameStones, nameWall, roll, standards } from './names.js';

async function twelveSons() {
  openGround({ ...SKY.gold, place: 'moabplain' }, { mood: 'land', trees: [[-8, -5.8, 'oak'], [27, -5.8, 'oak']] }); const flags = standards(['流便', '西緬', '利未', '猶大', '以薩迦', '西布倫', '但', '約瑟', '便雅憫', '拿弗他利', '迦得', '亞設'], 10.6, { spacing: P2() ? 1.42 : 1.6, scale: P2() ? 0.82 : 0.96 }), father = people([['judge', 10.6, -0.6, 'wool']])[0], light = heaven(10.6, { rest: 0.2 }); await arrive(10.4, '走到十二面旗子前面');
  await tell(1, 2, { ...roll(1, 2, name => flags.light(name), [...lineage(1, 2)].filter(({ name }) => name !== '以色列')), '以色列的兒子是': () => { callOut(father, '以色列', 2.6); father.face('up'); light.pulse(2.4); play('horn'); } }, { hold: 1, endHold: 3 }); flags.all(); await wait(1.4); await close();
}

async function downToDavid() {
  openGround({ ...SKY.harvest, place: 'bethlehem' }, { mood: 'land', width: 210, path: 0.8, grass: 700, trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive'], [51, -5.8, 'olive'], [82, -5.6, 'olive']] }); const one = nameStones(lineage(3, 9), 6.4), two = nameStones(lineage(10, 12), 37), boaz = people([['father', 41.4, -0.8, 'ochre']])[0]; new Actor('sheaf', 43, -1, { scale: 0.8 }); const sheep = [70, 72.4, 74.6].map((x, index) => new Beast('sheep', x, -0.6 + index % 2 * 0.4, { flip: index === 1 })), jesse = people([['judge', 66, -1, 'wool']])[0], brothers = [['以利押', 'prince', 'clay'], ['亞比拿達', 'princeb', 'moss'], ['示米亞', 'youth', 'sky'], ['拿坦業', 'son', 'plum'], ['拉代', 'prince', 'teal'], ['阿鮮', 'princeb', 'wool']].map(([name, kind, garb], index) => { const person = people([[kind, 67.2 + index * 0.98, -1.2 - index % 2 * 0.5, garb]])[0]; person.label = name; return person; }), david = cast('牧童大衛', 69, { z: -0.1, scale: 0.86 }); void sheep; await setOut(-3.6);
  await walkAndListen([
    [9, '走到猶大的兒子那裡', 3, 9, { ...roll(3, 9, (name, index) => one.light(index)), '耶和華就使他死了': 'low', '連累了以色列人': 'low' }],
    [39.4, '走到麥田旁邊', 10, 12, { ...roll(10, 12, (name, index) => two.light(index)), '撒門生波阿斯': () => { callOut(boaz, '波阿斯', 2.6); play('harp'); } }],
    [69.4, '走到伯利恆的耶西家', 13, 17, { ...Object.fromEntries(brothers.map(person => [person.label, () => { callOut(person, person.label, 2); play('pop'); }])), '耶西生長子': () => { callOut(jesse, '耶西', 2.4); }, '七子大衛': () => { david.named(3.2); const light = heaven(69, { rest: 0.4 }); light.pulse(3); play('horn'); play('harp'); }, '洗魯雅的兒子是': 'drum' }],
  ]); await close();
}

async function bezalel() {
  cedarHall({ mood: 'city', throne: null }); [['lampstand', 14.6, -2.2, 0.8], ['goldcherub', 16.4, -2.6, 0.5], ['goldtable', 6.4, -2, 0.7], ['tools', 12.4, -1.2, 0.8]].forEach(([name, x, z, scale]) => new Actor(name, x, z, { scale })); const maker = people([['mason', 11, -1.2, 'ochre']])[0], list = lineage(18, 24), wall = nameWall(10.4, list, { tone: 'wood', bottom: P2() ? 4.2 : 3.6 }), beat = { t: 0 }; maker.face('smith'); onUpdate(dt => { beat.t += dt; if (beat.t > 1.3) { beat.t = 0; play('clang'); glint(11.8, 1.7, -1, '#ffe08a', 8); } }); await arrive(10.4, '走進比撒列做工的屋子');
  await tell(18, 24, { ...roll(18, 24, (name, index) => wall.light(index), list), '烏利生比撒列': () => { callOut(maker, '比撒列', 3); play('light'); glint(14.6, 3, -2, '#ffe08a', 40); }, '二十三個城邑': 'chime' }, { endHold: 2.6 }); await close();
}

async function servantBecameSon() {
  village({ ...SKY.dusk, place: 'judea' }, { mood: 'rest', centre: 14 }); const list = lineage(25, 41), wall = nameWall(10.4, list, { tone: 'clay', bottom: P2() ? 5 : 4.1 }), owner = people([['judge', 9, -1, 'plum']])[0], servant = people([['cushite', 13.4, -0.9, 'linen']], { sp: 1.2 })[0], daughter = people([['maid', 8, -1.1, 'rose']], { sp: 1.2 })[0]; await arrive(10.4, '走到示珊的家門前');
  await tell(25, 33, roll(25, 33, (name, index) => wall.light(index), list.filter(({ verse }) => verse < 34)), { endHold: 0.6 });
  const more = list.filter(({ verse }) => verse > 33), base = list.length - more.length;
  await tell(34, 41, { ...roll(34, 41, (name, index) => wall.light(base + index), more), '示珊沒有兒子': () => { callOut(owner, '示珊', 2.6); play('flute'); }, '是埃及人': () => { callOut(servant, '耶哈', 2.6); servant.face('side', true); }, '為妻': () => { bg(walkTo(daughter, 11.2, -0.9)); bg(walkTo(servant, 12.2, -0.9, true)); petals(11.6, 40); play('harp'); } }, { endHold: 2.6 }); await close();
}

async function bethlehemHills() {
  openGround({ ...SKY.dawn, place: 'bethlehem' }, { mood: 'land', town: 12, trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']] }); const list = lineage(42, 55), wall = nameWall(10.4, list, { tone: 'stone', bottom: P2() ? 4.8 : 4.3 }), scribes = people([['scribe', 8.4, -1, 'sky'], ['judge', 9.6, -1.2, 'wool'], ['scribe', 13.4, -1, 'moss']]); scribes.forEach(person => person.face('down')); await arrive(10.4, '走到看得見伯利恆的山坡');
  await tell(42, 55, { ...roll(42, 55, (name, index) => wall.light(index), list), '伯利恆之祖薩瑪': () => { play('harp'); glint(12, 3, -7, '#ffe8b0', 40); }, '眾文士家': 'scribble' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [twelveSons, downToDavid, bezalel, servantBecameSon, bethlehemHills];
