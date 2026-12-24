// 歷代志上第十三章：約櫃放在新車上
import { Actor, P2, S, bg, dustUp, fade, later, people, petals, play, setMood, tally, title, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { arkCart } from './philistia.js';
import { cheer, openGround } from './kingdom.js';
import { dance, musicians } from './choir.js';
import { quake } from './battle.js';
import { covenantArk } from './gathering.js';

async function takeCounsel() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'light', trees: [[-7, -5.6, 'olive'], [26, -5.8, 'olive']], town: 6 }); const king = cast('大衛王', 11.4, { z: -1.4, face: 'down' }), chiefs = people((P2() ? [6.6, 7.9, 9.2] : [4.4, 5.8, 7.2, 8.6, 14.4, 15.8]).map((x, index) => [['officer', 'judge', 'priest', 'soldier', 'levite', 'elder'][index], x, -1 - index % 2 * 0.4, ['armour', 'wool', 'linen', 'iron', 'sky', 'plum'][index]])); await arrive(10.4, '走進大衛和首領中間');
  await tell(1, 4, { '一切首領商議': () => { king.named(2.4); chiefs.forEach(person => person.face('side', person.p.x > 11)); play('horn'); }, '差遣人走遍': 'step', '約櫃運到我們這裡來': () => { glimpse('covenantark', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 5 }); play('chime'); }, '在眾民眼中都看為好': () => { cheer(chiefs, 10.6, { flowers: 30 }); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function theNewCart() {
  const map = mapOfCanaan([[35.1, 31.8]], { names: { 西曷河: [34.0, 31.05], 哈馬口: [36.0, 33.9], '基列‧耶琳': [35.1, 31.8] }, reach: P2() ? 15 : 27, sky: { ...SKY.morning }, mood: 'land', lift: 0.6 }); await title(S.part);
  await tell(5, 5, { '西曷河直到哈馬口': () => { map.shine([[34.0, 31.05], [36.0, 33.9]], '#ffd070'); play('horn'); }, '從基列耶琳': () => { map.shine([[35.1, 31.8]], '#ffe8b0'); play('chime'); } }, { endHold: 0.8 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.gold, place: 'shephelah' }, { mood: 'light', width: 150, path: 0.7, town: -10, trees: [[-8, -5.6, 'olive'], [7, -5.8, 'olive'], [22, -5.6, 'olive'], [37, -5.8, 'olive']] }); const cart = arkCart(10.6, -1.7, { speed: 0.8 }), driver = cast('亞希約', 14.4, { z: -1, speed: 0.8 }), guard = cast('烏撒', 7.8, { z: -0.9, speed: 0.8 }), king = cast('大衛王', 5.6, { z: -0.8, speed: 0.8 }), band = musicians(P2() ? 3 : 7, P2() ? 2.6 : -1.4, { speed: 0.8 }); dance([king], 0.24); king.joy = 0.4; dance(band, 0.14); return { cart, all: [driver, guard, king, ...band], king, band, driver, guard }; }, { dark: 0.1 }); standBy(10.4);
  await tell(6, 8, { '坐在二基路伯上': () => { const light = heaven(11, { rest: 0.4 }); light.pulse(2.2); }, '放在新車上': () => { road.guard.named(2.2); road.driver.named(2.2); bg(road.cart.go(17)); road.all.forEach(person => bg(walkTo(person, person.p.x + 6.4, person.p.z))); play('rumble'); play('step'); }, '極力跳舞歌唱': () => { road.king.joy = 1.8; road.king.named(2.2); road.band.forEach(person => { person.joy = 1.8; }); play('harp'); later(0.7, () => play('cymbal')); later(1.4, () => play('horn')); petals(11, 60); } }, { endHold: 2.8 }); await close();
}

async function atTheThreshingFloor() {
  openGround({ ...SKY.harvest, place: 'shephelah' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']] }); [[5, -3], [16.6, -3.2], [18.2, -2.6]].forEach(([x, z]) => new Actor('sheaf', x, z, { scale: 0.9 })); const cart = arkCart(11.8, -1.8), king = cast('大衛王', 7, { z: -0.8 }), guard = cast('烏撒', 9.6, { z: -0.9 }), folk = musicians(P2() ? 2 : 5, P2() ? 5.8 : 1.8, { z: -2 }); void cart; await arrive(10.4, '走到基頓的禾場');
  await tell(9, 12, { '牛失前蹄': () => { quake(0.12, 0.8); play('thud'); dustUp(14, 2, 18); }, '伸手扶住約櫃': () => { guard.face('up'); play('breath'); }, '向他發怒': () => { bg(fade(0.9, 0.8)); play('thunder'); }, '他就死在': () => { guard.a.mesh.visible = false; folk.forEach(person => person.face('bow')); setMood('silent'); later(1.4, () => bg(fade(0, 2))); bg(tweenEnv({ ...SKY.storm }, 1)); }, '心裡愁煩': () => { king.face('glum'); play('wind'); }, '大衛懼怕': () => { king.named(2.2); play('low'); } }, { endHold: 1.4 }); await close(1);
  const house = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { mood: 'hold', centre: 13 }); const ark = covenantArk(11.6, -1.6); return { ark, owner: cast('俄別以東', 13.8, { z: -1, flip: true }), family: people([['mother', 15, -1.2, 'teal'], ['boy', 16, -0.9, 'sky', 0.7]]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(13, 14, { '運到迦特人': () => { house.owner.named(2.6); house.owner.face('bow'); play('step'); }, '家中三個月': () => { bg(tally('停了', 0, 3, '個月', 1.8)); bg(tweenEnv({ ...SKY.dawn }, 6)); }, '賜福給': () => { const light = heaven(11.6, { rest: 0.5 }); light.pulse(3); play('light'); play('harp'); house.owner.face('up'); house.family.forEach(person => person.face('up')); petals(12.4, 50); setMood('light'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [takeCounsel, theNewCart, atTheThreshingFloor];
