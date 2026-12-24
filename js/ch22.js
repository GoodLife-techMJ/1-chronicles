// 歷代志上第二十二章：為建殿預備材料，囑咐所羅門
import { Actor, Beast, P2, R, bg, cart, dustUp, glint, later, onUpdate, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { pattern } from './choir.js';

async function ironAndCedar() {
  openGround({ ...SKY.morning, place: 'salem' }, { mood: 'city', width: 130, trees: [[-7, -5.6, 'olive'], [30, -5.8, 'olive']], town: P2() ? 5 : 2 }); const king = cast('年老的大衛', 9.4, { z: -1, garb: 'azure' }), masons = people((P2() ? [['mason', 12, -1.4, 'clay'], ['cutter', 14.4, -1.2, 'moss']] : [['mason', 12, -1.4, 'clay'], ['cutter', 14.6, -1.2, 'moss'], ['mason', 17.2, -1.5, 'ash']])); masons.forEach(person => person.face('smith')); [13, 15.6, 18.2].forEach((x, index) => new Actor('hallstone', x, -2.5 - index % 2 * 0.4, { scale: 0.6 })); new Actor('altar:1', 5.4, -3.2, { scale: 0.7 }); await arrive(10.4, '走到堆滿材料的地方'); let next = 0; onUpdate(dt => { next -= dt; if (next < 0) { next = 1.3 + R(); const one = masons[Math.floor(R() * masons.length)]; glint(one.p.x + 0.5, 1.5, one.p.z + 0.2, '#fff0c0', 5); play('dig'); } });
  const heap = (name, x, z, scale) => { const item = new Actor(name, x, z, { scale, birth: 0.001, edge: '#ffe2a0' }); bg(item.birth(0.8)); play('thud'); dustUp(x, 1.2, 10); };
  await tell(1, 3, { '這就是耶和華': () => { king.named(2.6); king.face('up'); const light = heaven(9.4, { rest: 0.4 }); light.pulse(2.2); play('light'); }, '派石匠鑿石頭': 'dig', '許多鐵': () => { heap('nails', 10.8, -0.6, 0.9); heap('nails', 11.6, -0.4, 0.7); }, '許多銅': () => { heap('ingots', 13.4, -0.5, 0.8); heap('ingots', 14.4, -0.3, 0.7); } }, { endHold: 0.6 });
  const carts = [30, 36].map((x, index) => ({ log: new Actor('logs', x, -0.6 - index * 0.3, { scale: 0.76 }), ox: new Beast('ox', x - 3.2, -0.5 - index * 0.3, { flip: true, sp: 2 }) }));
  await tell(4, 5, { '無數的香柏木': () => { carts.forEach((cart, index) => { const to = 9 + index * (P2() ? 4.2 : 6.4); bg(cart.ox.go(to - 3.2)); const from = cart.log.p.x; bg(tween((from - to) / 2, t => { cart.log.p.x = from + (to - from) * t; }, t => t)); }); play('rumble'); }, '還年幼嬌嫩': () => { play('flute'); king.face('side'); }, '高大輝煌': () => { const plan = pattern(10.4, { base: P2() ? 5 : 3.4, scale: 0.6 }); bg(plan.draw(1, 5)); }, '預備的材料甚多': 'harp' }, { endHold: 3 }); await close();
}

async function mySon() {
  cedarHall({ mood: 'rest', throne: 14.4 }); const king = cast('年老的大衛', 12.2, { z: -1.2, face: 'sit', garb: 'azure' }), boy = cast('王子', 9.8, { z: -1, label: '所羅門', scale: 0.86 }), light = heaven(11, { rest: 0.3 }); king.face('sit'); await arrive(8.6, '走進大衛和所羅門的屋裡');
  await tell(6, 8, { '召了他兒子所羅門': () => { boy.named(2.6); play('step'); }, '我心裡本想': () => { king.named(2.4); play('breath'); }, '流了多人的血': () => { bg(tweenEnv({ hemiI: 0.5, keyI: 0.5 }, 1.6)); setMood('grief'); play('low'); }, '不可為我的名': 'low' });
  await tell(9, 10, { '太平的人': () => { bg(tweenEnv({ hemiI: 0.9, keyI: 1 }, 2)); setMood('light'); light.pulse(2.6); play('light'); boy.face('up'); glimpse('tree:olive:2', 10.4, pictureHeight() + 0.2, { size: 2, seconds: 4.4 }); }, '平安康泰': 'harp', '他必為我的名建造': () => { bg(pattern(10.4, { base: P2() ? 6 : 3.9, scale: P2() ? 0.62 : 0.56, z: -2.9 }).draw(1, 5)); }, '我要作他的父': 'heart' });
  await tell(11, 13, { '願耶和華與你同在': () => { king.face('side', true); boy.face('bow'); light.pulse(2); play('harp'); }, '聰明智慧': 'chime', '剛強壯膽': () => { boy.face('side'); sparkle(boy, '#ffe2a0', 24, 1.2); play('horn'); } });
  await tell(14, 16, { '金子十萬他連得': () => { bg(tally('金子', 0, 100000, '他連得', 1.6)); play('clang'); }, '銀子一百萬': () => { bg(tally('銀子', 0, 1000000, '他連得', 1.6)); play('clang'); }, '石匠、木匠': () => { const row = pictureRow(['axehead', 'marble', 'nails'], 10.4, pictureHeight() + 0.4, { size: 1.6 }); row.show(); later(4, () => row.hide()); play('dig'); }, '你當起來辦事': () => { boy.face('up'); light.pulse(2.8); play('horn'); } }, { endHold: 3 }); await close();
}

async function ariseAndBuild() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: 5 }); const king = cast('年老的大衛', 11.6, { z: -1.4, face: 'down', garb: 'azure' }), boy = cast('王子', 13, { z: -1.2, face: 'down', label: '所羅門', scale: 0.86 }), chiefs = people((P2() ? [6.4, 7.7, 9] : [3, 4.4, 5.8, 7.2, 8.6, 15.4, 16.8, 18.2]).map((x, index) => [['officer', 'judge', 'elder', 'soldier', 'priest', 'levite', 'elder', 'officer'][index], x, -1 - index % 2 * 0.5, ['armour', 'plum', 'wool', 'iron', 'linen', 'sky', 'clay', 'moss'][index]])); chiefs.forEach(person => person.face('sit')); await arrive(10.4, '走到以色列的首領中間');
  await tell(17, 19, { '幫助他兒子所羅門': () => { king.named(2.2); later(1.4, () => boy.named(2)); play('chime'); }, '四圍都平安': 'harp', '立定心意': () => { chiefs.forEach(person => person.face('side', person.p.x > 12)); play('heart'); }, '起來建造': () => { chiefs.forEach((person, index) => later(index * 0.14, () => { person.face('up'); play('step'); })); play('horn'); const light = heaven(12, { rest: 0.5 }); light.pulse(2.8); }, '約櫃和供奉': () => glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }) }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [ironAndCedar, mySon, ariseAndBuild];
