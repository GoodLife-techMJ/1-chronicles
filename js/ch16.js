// 歷代志上第十六章：安放約櫃，稱謝耶和華
import { Actor, Beast, P, P2, R, bg, fire, later, people, petals, play, splash, tally, tween, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { callOut, cast, heaven } from './actors.js';
import { home } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { arkTent, riverside } from './citadel.js';
import { roll } from './names.js';
import { singers, tossTo } from './choir.js';
import { quake, smokeColumn } from './battle.js';

async function insideTheTent() {
  arkTent({ ark: 14, mood: 'light', light: 1.1 }); const king = cast('大衛王', 11.6, { z: -1, garb: 'linen', face: 'pray' }), folk = people((P2() ? [9.4, 8, 6.8] : [9.4, 8, 6.6, 5.2, 3.8]).map((x, index) => [['mother', 'father', 'girl', 'elder', 'boy'][index], x, -1 - index % 2 * 0.4, ['rose', 'moss', 'sun', 'wool', 'sky'][index], index === 2 || index === 4 ? 0.78 : 1])); await arrive(10.4, '走進大衛所搭的帳幕');
  await tell(1, 3, { '請進去': () => { play('horn'); const light = heaven(14, { rest: 0.4 }); light.pulse(2.4); }, '給民祝福': () => { king.face('side', true); king.named(2.4); play('harp'); }, '無論男女': () => { ['bread', 'figcake', 'raisincakes'].forEach((food, round) => folk.forEach((person, index) => later(round * 1.1 + index * 0.22, () => { bg(tossTo(food, [king.p.x - 0.3, 1.5], [person.p.x + 0.3, 1.3, person.p.z + 0.2], { seconds: 0.8, high: 1.6, scale: 0.42 })); play('pop'); }))); later(3.4, () => folk.forEach(person => person.face('up'))); } }, { endHold: 2.2 }); await close(0.9);
  const names = ['亞薩', '撒迦利雅', '雅薛', '示米拉末', '耶歇', '瑪他提雅', '以利押', '比拿雅', '俄別‧以東', '耶利'], choir = await changeScene(() => { openGround({ ...SKY.noon, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']] }); new Actor('tent:1', 10.4, -4.6, { scale: 1.6 }); return singers(10.4, { z: -1.8 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 6, { '頌揚，稱謝，讚美': () => { choir.sing(0.5); }, ...roll(5, 5, (name, index) => { callOut(choir.group[index % choir.group.length], name, 1.7); play('pop'); }, names), '亞薩敲鈸': () => { choir.crash(); choir.sing(1, 0.6); }, '吹號': () => { play('horn'); later(0.9, () => play('horn')); } }, { endHold: 2.4 }); await close();
}

async function hisCovenant() {
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'rest', hill: 1.4, trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 7 }); const choir = singers(10.8, { count: P2() ? 5 : 9, z: -1.9 }), leader = cast('亞薩', 7.4, { z: -0.7, face: 'down' }); await arrive(10.4, '走到歌唱的人面前');
  await tell(7, 14, { '藉亞薩': () => { leader.named(2.8); choir.sing(0.7); }, '在萬民中傳揚': () => { choir.sing(1, 0.6); petals(10.4, 30); }, '一切奇妙的作為': 'harp', '心中應當歡喜': 'chime', '時常尋求他的面': () => { choir.group.forEach(person => person.face('up')); leader.face('up'); const light = heaven(10.4, { rest: 0.4, width: 0.8 }); light.pulse(2.6); play('light'); }, '記念他奇妙的作為': () => { glimpse('partedsea', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }); play('horn'); }, '全地都有他的判斷': 'low' }, { endHold: 1 }); await close(0.9);
  // 地上沒有城的時候，亞伯拉罕、以撒、雅各住在帳棚裡，從這邦走到那邦
  const camp = await changeScene(() => { openGround({ ...SKY.night, place: 'mamre', stars: 1 }, { mood: 'night', width: 130, trees: [[-7, -5.6, 'oak'], [25, -5.8, 'oak']] }); const fathers = [cast('亞伯拉罕', 12.4, { z: -1, face: 'up' }), ...people([['elder', 10.8, -1.2, 'moss'], ['father', 9.2, -1, 'clay']], { sp: 1.2 })], tents = [4.4, 15.8].map((x, index) => new Actor('tent:' + (2 + index), x, -3.6, { scale: 0.8 })), camels = [new Beast('camel', 6.4, -1.6, { sp: 1.2 }), new Beast('donkey', 4.6, -1.2, { sp: 1.2 })]; fathers[0].sp = 1.2; fathers.slice(1).forEach(person => person.face('up')); void tents; return { fathers, camels, light: heaven(11.4, { rest: 0.3 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(15, 18, { '直到千代': () => { play('star'); camp.light.pulse(2); }, '與亞伯拉罕所立的約': () => { camp.fathers[0].named(2.8); play('light'); }, '以撒': () => callOut(camp.fathers[1], '以撒', 2.6), '雅各': () => callOut(camp.fathers[2], '雅各', 2.6), '迦南地賜給你': () => { camp.light.pulse(2.6); play('harp'); } });
  await tell(19, 22, { '數目稀少': 'flute', '從這邦游到那邦': () => { camp.fathers.forEach(person => bg(walkTo(person, person.p.x + 3.4, person.p.z))); camp.camels.forEach(beast => bg(beast.go(beast.p.x + 3.4))); play('step'); }, '不容甚麼人欺負': () => { camp.light.pulse(3); play('horn'); }, '不可難為我受膏的人': 'chime' }, { endHold: 2.6 }); await close();
}

async function allTheEarthSings() {
  // 列邦的人拿著禮物，從兩邊走上來
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'light', width: 130, trees: [[-7, -5.6, 'veg:cedar:2'], [27, -5.8, 'veg:cedar:2']] }); const nations = people((P2() ? [6.4, 7.7, 9, 12.2, 13.5] : [2.6, 4.2, 5.8, 7.4, 13.4, 15, 16.6, 18.2]).map((x, index) => [['stranger', 'cushite', 'woman', 'man', 'reaper', 'father', 'mother', 'stranger'][index], x, -1.1 - index % 3 * 0.45, ['plum', 'sun', 'rose', 'teal', 'clay', 'moss', 'sky', 'ochre'][index]])), light = heaven(10.4, { rest: 0.35, width: 0.8 }); await arrive(10.4, '走到萬民中間');
  await tell(23, 27, { '全地都要向': () => { nations.forEach(person => person.face('up')); play('horn'); play('harp'); }, '述說他的榮耀': 'chime', '當受極大的讚美': () => light.pulse(2.4), '創造諸天': () => { bg(tweenEnv({ ...SKY.glory }, 3)); play('star'); light.pulse(3); }, '能力和喜樂': 'harp' });
  await tell(28, 30, { '民中的萬族啊': () => { nations.forEach(person => person.face('side', person.p.x > 10.4)); play('horn'); }, '拿供物來': () => { nations.forEach((person, index) => later(index * 0.18, () => { bg(tossTo(['goldvessel', 'silverbowl', 'grapes', 'bread', 'sheaf'][index % 5], [person.p.x, 1.5], [10.4, 0.9, -2.4], { high: 2, scale: 0.44 })); play('pop'); })); }, '全地要在他面前戰抖': () => { nations.forEach(person => person.face('bow')); quake(0.1, 1.6); }, '堅定不得動搖': () => light.pulse(2.6) }, { endHold: 0.8 }); await close(0.9);
  // 海、田、樹，一樣一樣開口
  const shore = await changeScene(() => { riverside({ ...SKY.gold }, { mood: 'light', wide: 400, near: 3.4, place: 'opensea', reeds: 0 }); const trees = (P2() ? [6, 15] : [-0.6, 3.4, 17.4, 21]).map((x, index) => new Actor(['tree:olive:2', 'veg:cedar:1', 'tree:palm:3', 'tree:olive:4'][index], x, -2.7, { scale: 0.62, sway: 0.03 })), sheaves = Array.from({ length: P2() ? 5 : 8 }, (_, index) => new Actor('wheat:' + (1 + index % 2), (P2() ? 7.8 : 5.6) + index * 1.3, -2.3 - index % 2 * 0.3, { scale: 0.7, sway: 0.05 })), choir = singers(10.8, { count: P2() ? 4 : 7, z: -1 }); return { trees, sheaves, choir }; }, { dark: 0.1 }); standBy(10.4); const sway = (things, power) => things.forEach((thing, index) => bg(tween(3.6, t => { thing.mesh.rotation.z = Math.sin(t * 22 + index) * power * Math.sin(t * Math.PI); }, t => t)));
  await tell(31, 33, { '願天歡喜': () => { play('star'); bg(tweenEnv({ ...SKY.glory }, 2)); petals(10.4, 40); }, '耶和華作王了': 'horn', '澎湃': () => { play('bigsplash'); for (let i = 0; i < 14; i++) later(i * 0.12, () => splash(1 + i * 1.5, -4.4 - i % 3 * 0.8, 22, 2.6)); }, '願田和其中所有的': () => { sway(shore.sheaves, 0.22); play('wind'); play('harp'); }, '林中的樹木': () => { sway(shore.trees, 0.1); play('wind'); shore.trees.forEach(tree => { for (let i = 0; i < 16; i++) P().emit({ x: tree.p.x + (R() - 0.5) * 3, y: 4 + R() * 2, z: tree.p.z + 0.3, vx: (R() - 0.5) * 0.8, vy: -0.3, life: 3, size: 0.09, color: '#d8f090', bright: 1.3, sw: 1 }); }); } });
  await tell(34, 36, { '他的慈愛永遠長存': () => { shore.choir.sing(1); play('harp'); }, '聚集我們': 'chime', '阿們': () => { cheer(shore.choir.group, 10.6, { flowers: 80 }); play('horn'); } }, { endHold: 3.2 }); await close();
}

async function everyoneHome() {
  openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'rest', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); new Actor('tent:1', 12.4, -4.2, { scale: 1.6 }); const leader = cast('亞薩', 10.4, { z: -1, face: 'down' }), keepers = [cast('俄別以東', 14.6, { z: -1.4, face: 'down' }), ...people([['leviteb', 15.8, -1.1, 'moss']])]; keepers[1].face('down'); await arrive(9, '走到約櫃的帳幕前');
  await tell(37, 38, { '一日盡一日的職分': () => { leader.named(2.4); play('harp'); bg(tweenEnv({ ...SKY.dawn }, 4)); }, '六十八人': () => { keepers[0].named(2.6); bg(tally('守門的', 0, 68, '人', 1.4)); } }, { endHold: 0.6 }); await close(0.9);
  const height = await changeScene(() => { openGround({ ...SKY.dawn, place: 'bethel' }, { mood: 'rest', hill: 1.8, trees: [[-7, -5.6, 'oak'], [27, -5.8, 'oak']] }); new Actor('tabernacle', P2() ? 14.2 : 15.4, -5, { scale: P2() ? 0.7 : 1 }); new Actor('bronzealtar', 10.6, -2.4, { scale: 0.62 }); fire(10.6, -2.3, 1.6, 0.8, 1); smokeColumn(10.6, -2.6, { y: 2.4, strength: 0.8, colour: '#d8d0c8' }); return { priest: cast('撒督', 8.6, { z: -1.2, face: 'pray' }), choir: singers(P2() ? 13 : 14.6, { count: P2() ? 3 : 6, z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(39, 42, { '基遍的邱壇': () => { height.priest.named(2.4); play('chime'); }, '每日早晚': () => { play('fire'); bg(tweenEnv({ ...SKY.gold }, 2.4)); }, '稱謝耶和華': () => { height.choir.sing(1); play('harp'); }, '吹號、敲鈸': () => { play('horn'); later(0.7, () => height.choir.crash()); } }, { endHold: 0.8 }); await close(0.9);
  const house = await changeScene(() => { home({}, { centre: 11, family: false, lamps: [4.6, 15.6] }); return { king: cast('大衛王', 9.4, { z: -1, garb: 'wool' }), kin: people([['mother', 11.4, -1.3, 'rose'], ['boy', 12.6, -1, 'sky', 0.74], ['girl', 13.6, -1.2, 'sun', 0.7]]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(43, 43, { '各歸各家': 'step', '為家眷祝福': () => { house.king.named(2.4); house.kin.forEach(person => person.face('bow')); const light = heaven(12, { rest: 0.5 }); light.pulse(2.4); play('harp'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [insideTheTent, hisCovenant, allTheEarthSings, everyoneHome];
