// 歷代志上第二十八章：大衛把殿的樣式交給所羅門
import { Actor, P2, bg, fly, glint, later, people, play, setMood } from './kit.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { cheer, crowdOf, openGround } from './kingdom.js';
import { davidsGate, palaceRoof } from './citadel.js';
import { pattern } from './choir.js';

async function assemble() {
  davidsGate({ ...SKY.gold }, { centre: P2() ? 15 : 19 }); setMood('hold'); const king = cast('年老的大衛', 11.4, { z: -1, face: 'sit', garb: 'azure' }), son = cast('所羅門', 13, { z: -1.2, face: 'down', garb: 'wool' }), folk = crowdOf(P2() ? 4 : 8, P2() ? 6 : 1.4, { spacing: P2() ? 1.2 : 1.16, z: -1.6, spread: 0.7 }); folk.forEach(person => person.face('side')); await arrive(10.4, '走進招聚來的首領中間');
  await tell(1, 3, { '招聚以色列各支派': 'horn', '就站起來': () => { king.face('down'); king.named(2.6); play('drum'); folk.forEach(person => person.face('up')); }, '安放耶和華的約櫃': () => { glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }); play('chime'); }, '流了人的血': () => { king.face('glum'); play('low'); } });
  await tell(4, 5, { '在我父的全家揀選我': () => { king.face('down'); glimpse('human:davidboy:down', 10.4, pictureHeight(), { size: 1.6, seconds: 4 }); play('flute'); }, '揀選所羅門': () => { son.named(2.6); son.face('bow'); const light = heaven(13, { rest: 0.4 }); light.pulse(2.4); play('harp'); } });
  await tell(6, 8, { '必建造我的殿': 'chime', '堅定他的國位': () => { play('horn'); }, '也聽見了': () => { folk.forEach(person => person.face('bow')); const light = heaven(8, { rest: 0.4, width: 0.8 }); light.pulse(2.2); play('light'); }, '承受這美地': 'harp' }, { endHold: 2.6 }); await close();
}

async function mySonSolomon() {
  palaceRoof({ ...SKY.dusk }, { mood: 'rest', lamps: 80 }); const king = cast('年老的大衛', 11.6, { z: -1, flip: true, garb: 'azure' }), son = cast('所羅門', 10, { z: -1 }), light = heaven(10.8, { rest: 0.35 }); await arrive(9.4, '走上平頂，走到父親和兒子旁邊');
  await tell(9, 10, { '我兒所羅門哪': () => { king.named(2.4); later(2, () => son.named(2.2)); play('heart'); }, '誠心樂意地事奉': 'harp', '鑒察眾人的心': () => { light.pulse(2.8); play('light'); son.face('up'); glimpse('heart', 10.4, pictureHeight() + 0.4, { size: 1.6, seconds: 4 }); }, '必使你尋見': 'chime', '丟棄你': 'low', '建造殿宇作為聖所': () => { son.face('bow'); king.face('side', true); }, '剛強去行': () => { son.face('side'); sparkle(son, '#ffe2a0', 30, 1.6); play('horn'); } }, { endHold: 3 }); await close();
}

async function thePattern() {
  // 殿的樣式：一筆一筆，用金色的線畫在夜空裡
  openGround({ ...SKY.night, place: 'moriah', stars: 0.6 }, { mood: 'still', trees: [[-8, -5.8, 'olive'], [28, -5.8, 'olive']], town: null, hill: 0.8 }); const king = cast('年老的大衛', P2() ? 8.2 : 6.6, { z: -0.7, garb: 'azure' }), son = cast('所羅門', P2() ? 9.6 : 8.2, { z: -0.9, face: 'up' }), plan = pattern(P2() ? 10.4 : 11.4, { base: P2() ? 3.6 : 2.5, scale: P2() ? 0.8 : 0.86 }); new Actor('scroll:open', P2() ? 8.9 : 7.4, -0.4, { scale: 0.5 }); await arrive(10.4, '走到摩利亞山上，抬頭看');
  await tell(11, 12, { '殿的遊廊': () => { king.named(2.4); bg(plan.draw(0.34, 6)); }, '內殿': 'chime', '施恩所的樣式': () => { son.named(2.2); play('harp'); }, '被靈感動所得的樣式': () => { bg(plan.draw(0.62, 6)); const light = heaven(king.p.x, { rest: 0.4 }); light.pulse(2.4); play('light'); }, '殿的府庫': 'chime' }); const show = names => { const row = pictureRow(names, P2() ? 10.4 : 11.4, P2() ? 9.2 : 7.4, { size: P2() ? 1.2 : 1.1 }); row.show(); later(4.4, () => row.hide()); play('chime'); };
  await tell(13, 19, { '祭司和利未人的班次': () => { bg(plan.draw(0.78, 6)); play('harp'); }, '各樣應用金器': 'clang', '金燈臺和金燈': () => show(['lampstand', 'lampstand']), '陳設餅金桌子': () => show(['goldtable']), '精金的肉叉子': () => show(['goldvessel', 'silverbowl', 'goldvessel']), '精金香壇': () => { show(['goldaltar']); bg(plan.draw(0.92, 5)); }, '基路伯張開翅膀': () => { show(['covenantark']); play('light'); }, '用手劃出來': () => { bg(plan.draw(1, 3).then(() => { play('harp'); glint(plan.mesh.position.x, 5, -4.6, '#fff0b0', 50); })); king.face('up'); } }, { endHold: 3.2 }); await close();
}

async function goAndDo() {
  openGround({ ...SKY.dawn, place: 'moriah' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [27, -5.8, 'olive']], town: null, hill: 0.8 }); const king = cast('年老的大衛', 11.8, { z: -0.9, flip: true, garb: 'azure' }), son = cast('所羅門', 9.6, { z: -0.9, garb: 'wool' }), scroll = new Actor('bookroll', 11.4, -0.5, { y: 1.5, scale: 0.6, sink: 0, shadow: false }), helpers = people((P2() ? [['priest', 6.6, -1.6, 'linen'], ['mason', 14, -1.6, 'clay']] : [['priest', 3, -1.4, 'linen'], ['levite', 4.4, -1.8, 'linen'], ['officer', 5.8, -1.4, 'armour'], ['mason', 14.4, -1.4, 'clay'], ['cutter', 15.8, -1.8, 'moss'], ['woman', 17.2, -1.4, 'rose']])); helpers.forEach(person => person.face('side', person.p.x > 10)); await arrive(10.4, '走到大衛和所羅門中間');
  await tell(20, 21, { '你當剛強壯膽去行': () => { king.named(2.4); bg(fly(scroll, () => [10, 1.5, -0.5], 1.4, 0.8).then(() => { play('chime'); sparkle({ x: 10, y: 0, z: -0.5 }, '#ffe2a0', 30, 1.6); })); play('horn'); }, '與你同在': () => { const light = heaven(9.6, { rest: 0.5 }); light.pulse(2.8); play('light'); son.face('bow'); }, '他必不撇下你': () => { play('harp'); king.face('side', true); }, '靈巧的人': () => { helpers.forEach((person, index) => later(index * 0.2, () => { person.face('up'); sparkle(person, '#ffe2a0', 12, 1.4); play('pop'); })); }, '一心聽從你的命令': () => { son.face('up'); play('horn'); cheer(helpers, 10.4, { flowers: 50 }); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [assemble, mySonSolomon, thePattern, goAndDo];
