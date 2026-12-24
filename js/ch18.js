// 歷代志上第十八章：耶和華都使他得勝，大衛把金銀都分別為聖
import { Actor, Beast, P2, bg, later, people, play, setMood, tween } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { davidsGate } from './citadel.js';
import { standard } from './names.js';
import { tossTo, treasureHeap } from './choir.js';

async function onEverySide() {
  // 四圍的旗子一面一面走到大衛面前，低下來
  davidsGate({ ...SKY.gold }, { centre: 10.4 }); setMood('war'); const king = cast('大衛王', 10.4, { z: -1, garb: 'armour', face: 'down' }), guard = people([['soldier', 9, -1.4, 'iron'], ['soldier', 11.8, -1.4, 'iron']]), flags = [['迦特', -6, '#8c3c34', P2() ? 6.6 : 5.4], ['摩押', 28, '#7c5c34', P2() ? 14.4 : 15.4], ['瑣巴', -9, '#5c3c7c', P2() ? 5.4 : 3.4], ['大馬士革', 31, '#34647c', P2() ? 15.6 : 17.4]].map(([name, from, colour, to]) => ({ to, flag: standard(name, from, -1.6, { colour }) })); guard.forEach(person => person.face('down')); await arrive(8.2, '走到大衛的城門前');
  const come = index => () => { const { flag, to } = flags[index]; bg(flag.move(to, 2.6).then(() => { flag.shine(); play('thud'); bg(tween(1.2, t => flag.raise(-(flag.text.length > 3 ? 0.2 : 0.8) * t))); })); play('drum'); play('step'); };
  await tell(1, 4, { '攻打非利士人': come(0), '摩押人就歸服': come(1), '瑣巴王哈大利謝': come(2), '戰車一千': 'rumble' });
  await tell(5, 6, { '大馬士革的亞蘭人來': come(3), '給他進貢': () => { king.named(2.4); play('chime'); }, '都使他得勝': () => { const light = heaven(10.4, { rest: 0.5 }); light.pulse(2.8); play('light'); king.face('up'); setMood('light'); } }, { endHold: 0.6 });
  await tell(7, 8, { '金盾牌': () => { pictureRow(['goldshield', 'goldshield', 'goldshield'], 10.4, pictureHeight() + 0.8, { size: 1.4 }).show(); play('clang'); }, '許多的銅': 'clang', '製造銅海': () => { glimpse('bronzesea', 10.4, pictureHeight() - 0.6, { size: 2, seconds: 5 }); play('chime'); } }, { endHold: 2.4 }); await close();
}

async function setApart() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 4 }); new Actor('tent:1', 14.4, -4.4, { scale: 1.6 }); const king = cast('大衛王', 12.2, { z: -1, flip: true }), prince = cast('約蘭', 1, { z: -0.9, speed: 2, label: '哈多蘭' }), train = people([['stranger', -0.4, -1.4, 'plum'], ['stranger', -1.6, -1, 'teal']], { sp: 2 }), camel = new Beast('camel', -3.6, -1.6, { sp: 2 }), heap = treasureHeap(15.4, { z: -1.6 }); await arrive(10.4, '走到約櫃的帳幕前'); [prince, ...train].forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.3, person.p.z))); bg(camel.go(5.2));
  await tell(9, 10, { '哈馬王陀烏': 'breath', '打發他兒子哈多蘭': () => { prince.named(2.6); play('step'); }, '為他祝福': () => { prince.face('bow'); play('chime'); }, '金銀銅的各樣器皿': () => { ['goldvessel', 'silverbowl', 'bronzeurn'].forEach((item, index) => later(index * 0.5, () => { bg(tossTo(item, [prince.p.x + 0.4, 1.5], [15.2, 1, -1.5], { high: 2.4, scale: 0.5 })); play('clang'); later(0.9, () => heap.grow()); })); } });
  await tell(11, 13, { '將這些器皿': () => { king.named(2.2); king.face('side'); }, '從以東、摩押、亞捫、非利士': () => { ['goldshield', 'goldvessel'].forEach((item, index) => later(index * 0.6, () => { bg(tossTo(item, [king.p.x + 0.4, 1.5], [15.4, 1.6, -1.5], { high: 2, scale: 0.46 })); play('clang'); later(0.9, () => heap.grow()); })); }, '都分別為聖': () => { king.face('pray'); const light = heaven(15.4, { rest: 0.5 }); light.pulse(2.8); play('light'); play('harp'); }, '在鹽谷': 'low', '都使他得勝': 'horn' }, { endHold: 2.8 }); await close();
}

async function justiceForAll() {
  village({ ...SKY.morning, place: 'salem' }, { mood: 'city', centre: 12, well: 24 }); const seat = new Actor('elderbench', 12.4, -1.8, { scale: 0.9 }), king = cast('大衛王', 12.4, { z: -1.5, face: 'sit' }), poor = people([['widow', 9.8, -0.9, 'ash'], ['boy', 9, -0.7, 'sack', 0.72]]), rich = people([['stranger', 8, -1.3, 'plum']])[0], officers = [['約押', 14.4, -1.5, '約押'], ['書記', 15.5, -1.2, '約沙法'], ['撒督', 16.6, -1.5, '撒督'], ['祭司', 17.7, -1.2, '亞希米勒'], ['書記', 18.8, -1.5, '沙威沙'], ['比拿雅', 19.9, -1.2, '比拿雅']].map(([role, x, z, label], index) => cast(role, P2() ? 13.8 + index % 3 * 1.1 : x, { z: P2() ? z - Math.floor(index / 3) * 1.1 : z, label, flip: true })); void seat; await arrive(10.4, '走到大衛審案的地方');
  await tell(14, 14, { '以色列眾人的王': () => { king.named(2.2); play('horn'); }, '秉公行義': () => { king.face('down'); glimpse('scales', 10.4, pictureHeight(), { size: 1.8, seconds: 4 }); poor.forEach(person => person.face('up')); rich.face('bow'); const light = heaven(9.4, { rest: 0.4 }); light.pulse(2.2); play('harp'); } });
  const call = index => () => { officers[index].named(1.9); officers[index].face('down'); play('chime'); };
  await tell(15, 17, { '約押作元帥': call(0), '約沙法作史官': call(1), '撒督和': call(2), '亞希米勒作': call(3), '沙威沙': call(4), '比拿雅': call(5), '大衛的眾子': 'harp' }, { endHold: 2.8 }); await close(1.6);
}

export const SCENES = [onEverySide, setApart, justiceForAll];
